-- Personal data past its retention (docs/gdpr, the privacy policy at /personvern, December 2026).
--
-- The privacy policy promises that the IP address and browser of a contact request are deleted
-- after 30 days, a correspondence 12 months after its last message, and the IP address and
-- browser in the login log after 12 months. Nothing deleted them. The worker now does, every
-- morning, with app.purge_personal_data().
--
-- The audit log kept the contact requests and e-mails in full: every update and delete wrote the
-- whole row (name, e-mail address, phone, the message, IP address) to the append-only log, so
-- deleting a correspondence would only have copied it there. A superadmin who had stepped into a
-- call centre also filed the row under that call centre, where its audit readers could see it.
-- Now only what happened is logged (created, handled, read, sent, deleted, by whom), never what
-- was written, and always as a platform-level row.
--
-- The leader's note on a reviewed AI control was logged in full as well, so it outlived the call,
-- against the rule that what concerns a call is deleted with it (0028). Now only whether there is
-- a note, and that it changed.

-- --- Contact requests and e-mails in the audit log ----------------------------------------------

create function app.contact_audit_view(tbl text, r jsonb) returns jsonb
  language sql immutable
  as $$
    select case tbl
      when 'contact_requests' then jsonb_strip_nulls(jsonb_build_object(
        'id', r -> 'id', 'locale', r -> 'locale', 'created_at', r -> 'created_at',
        'handled_at', r -> 'handled_at', 'handled_by', r -> 'handled_by'
      ))
      else jsonb_strip_nulls(jsonb_build_object(
        'id', r -> 'id', 'direction', r -> 'direction', 'created_at', r -> 'created_at',
        'sent_by', r -> 'sent_by', 'read_at', r -> 'read_at',
        'sent', case when r ? 'message_id' then r ->> 'message_id' is not null end
      ))
    end
  $$;

create function app.audit_contact_change() returns trigger
  language plpgsql security definer set search_path = pg_catalog, public
  as $$
  declare
    old_row jsonb := case when tg_op in ('UPDATE', 'DELETE') then app.contact_audit_view(tg_table_name, to_jsonb(old)) end;
    new_row jsonb := case when tg_op in ('INSERT', 'UPDATE') then app.contact_audit_view(tg_table_name, to_jsonb(new)) end;
    actor uuid := app.current_user_id();
  begin
    -- Only the IP address and browser removed (app.purge_personal_data): not logged.
    if tg_op = 'UPDATE' and old_row = new_row then
      return null;
    end if;
    insert into audit_log (
      organization_id, actor_user_id, as_platform_admin, action, table_name, record_id, old_data, new_data
    ) values (
      null,
      actor,
      actor is not null and app.is_platform_admin(),
      lower(tg_op),
      tg_table_name,
      coalesce(new_row, old_row) ->> 'id',
      old_row,
      new_row
    );
    return null;
  end
  $$;
revoke all on function app.audit_contact_change() from public;

drop trigger contact_requests_audit on contact_requests;
create trigger contact_requests_audit after update or delete on contact_requests
  for each row execute function app.audit_contact_change();
drop trigger contact_messages_audit on contact_messages;
create trigger contact_messages_audit after insert or update or delete on contact_messages
  for each row execute function app.audit_contact_change();

-- --- The leader's note on an AI control --------------------------------------------------------

create or replace function app.audit_analysis_review() returns trigger
  language plpgsql security definer set search_path = pg_catalog, public
  as $$
  begin
    insert into audit_log (organization_id, actor_user_id, action, table_name, record_id, old_data, new_data)
    values (
      new.organization_id, app.current_user_id(), lower(tg_op), tg_table_name, new.id::text,
      case when tg_op = 'UPDATE' then jsonb_build_object('reviewed_at', old.reviewed_at) end,
      jsonb_build_object('call_id', new.call_id, 'flag', new.flag, 'reviewed_at', new.reviewed_at,
        'has_review_note', coalesce(new.review_note, '') <> '')
        || case when tg_op = 'UPDATE' and old.review_note is distinct from new.review_note
             then '{"review_note_changed": true}'::jsonb else '{}'::jsonb end
    );
    return null;
  end
  $$;

-- --- The rows already written ------------------------------------------------------------------
-- Reduced the same way, once, as in 0028. The audit log is otherwise never changed; this removes
-- personal data that should not have been kept.

alter table audit_log disable trigger audit_log_append_only;
update audit_log
set organization_id = null,
    old_data = case when old_data is not null then app.contact_audit_view(table_name, old_data) end,
    new_data = case when new_data is not null then app.contact_audit_view(table_name, new_data) end
where table_name in ('contact_requests', 'contact_messages');
update audit_log
set new_data = (new_data - 'review_note') || jsonb_build_object('has_review_note', coalesce(new_data ->> 'review_note', '') <> '')
where table_name = 'call_analyses' and new_data ? 'review_note';
alter table audit_log enable trigger audit_log_append_only;

-- --- Deleting what is past its retention -------------------------------------------------------
-- Run by the worker every morning (src/worker.ts). Returns how much it removed, for the log.
--
-- - Contact requests: the IP address and browser after 30 days (they only stop automated
--   submissions, 0037). A correspondence, one per e-mail address (the form requests and the
--   e-mails both ways), 12 months after its last message.
-- - The login log: the IP address and browser after 12 months. A session is deleted 12 months
--   after it ended; only active ones are ever shown (0004).

create index login_events_ip_idx on login_events (occurred_at) where ip is not null or user_agent is not null;
create index sessions_expires_idx on sessions (expires_at);

create function app.purge_personal_data() returns jsonb
  language plpgsql security definer set search_path = pg_catalog, public
  as $$
  declare
    contact_addresses int;
    contact_requests_deleted int;
    contact_messages_deleted int;
    login_addresses int;
    sessions_deleted int;
  begin
    update contact_requests set ip = null, user_agent = null
    where created_at < now() - interval '30 days' and (ip is not null or user_agent is not null);
    get diagnostics contact_addresses = row_count;

    with activity as (
      select lower(email) as email, created_at from contact_requests
      union all
      select email, created_at from contact_messages
    ),
    expired as (
      select email from activity group by email having max(created_at) < now() - interval '12 months'
    ),
    requests as (
      delete from contact_requests r using expired e where lower(r.email) = e.email returning r.id
    ),
    messages as (
      delete from contact_messages m using expired e where m.email = e.email returning m.id
    )
    select (select count(*) from requests), (select count(*) from messages)
    into contact_requests_deleted, contact_messages_deleted;

    update login_events set ip = null, user_agent = null
    where occurred_at < now() - interval '12 months' and (ip is not null or user_agent is not null);
    get diagnostics login_addresses = row_count;

    delete from sessions where expires_at < now() - interval '12 months';
    get diagnostics sessions_deleted = row_count;

    return jsonb_build_object(
      'contactAddresses', contact_addresses,
      'contactRequests', contact_requests_deleted,
      'contactMessages', contact_messages_deleted,
      'loginAddresses', login_addresses,
      'sessions', sessions_deleted
    );
  end
  $$;
revoke all on function app.purge_personal_data() from public;
grant execute on function app.purge_personal_data() to app_worker;
