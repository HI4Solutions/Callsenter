-- Electronic acceptance of the terms and the data processing agreement (docs/gdpr/README.md).
--
-- The terms are entered into when the call centre accepts them in writing or electronically, and
-- whoever accepts on its behalf confirms that they are authorised to (terms, point 1.3). VeriQall
-- had no way to do that, and kept no record of who had accepted which version. Now a call centre
-- admin with the new permission agreements.manage accepts both documents for the call centre, and
-- the acceptance is kept as Hi4's documentation of the agreement: which versions, in whose name,
-- by whom, when and how they were signed in.
--
-- The data processing agreement also leaves the retention of recordings to the call centre (points
-- 4.3 and 13.1, annex A.6), but only the superadmin could change it. The same admins now choose it
-- themselves.

-- ---------------------------------------------------------------------------
-- The permission (mirrors packages/shared/src/permissions.ts)
-- ---------------------------------------------------------------------------

-- Needs BankID or a passkey, like the other administrative permissions. Every call centre's admin
-- role gets it: existing ones here, new ones through default_role_permissions.
insert into permissions (key, description) values ('agreements.manage', 'Avtaler med Hi4 Solutions og lagringstid');
insert into strong_auth_permissions (permission) values ('agreements.manage');
insert into default_role_permissions (role_key, role_name, permission) values ('admin', 'Admin', 'agreements.manage');

insert into role_permissions (role_id, organization_id, permission)
select id, organization_id, 'agreements.manage' from roles where key = 'admin' and is_default
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- Acceptances
-- ---------------------------------------------------------------------------

-- A version is the date the text last changed in substance (AGREEMENT_VERSIONS in
-- packages/shared/src/agreements.ts); the text of each version is in the git history. The names
-- are copied as they were when accepting, since the agreement was entered into by that call centre
-- and signed by that person whatever changes later. Kept for as long as Hi4 needs to document the
-- agreement, so it can be neither changed nor deleted.
create table agreement_acceptances (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations (id),
  terms_version text not null check (terms_version ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'),
  dpa_version text not null check (dpa_version ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'),
  accepted_by uuid not null references users (id),
  signer_name text not null,
  organization_name text not null,
  org_number text,
  -- How the signer was signed in, and the language the texts were shown in (the Norwegian text
  -- prevails).
  method text not null check (method in ('bankid', 'passkey')),
  locale text not null references locales (code),
  accepted_at timestamptz not null default now(),
  unique (organization_id, terms_version, dpa_version)
);

create trigger agreement_acceptances_append_only before update or delete on agreement_acceptances
  for each row execute function app.refuse_change();
create trigger agreement_acceptances_no_truncate before truncate on agreement_acceptances
  for each statement execute function app.refuse_change();
create trigger agreement_acceptances_audit after insert on agreement_acceptances
  for each row execute function app.audit_row_change();

-- The call centre's admins see its acceptances, and the superadmin sees all of them. Nobody
-- writes to the table directly: app.accept_agreements() does.
alter table agreement_acceptances enable row level security;
create policy agreement_acceptances_select on agreement_acceptances for select to app_user
  using (
    (select app.is_platform_admin())
    or (organization_id = (select app.current_org_id()) and (select app.has_permission('agreements.manage')))
  );
grant select on agreement_acceptances to app_user;

-- True when the current user may accept on the call centre's behalf: an active member whose own
-- role has agreements.manage, signed in with BankID or a passkey. A superadmin who has stepped
-- into the call centre holds every permission there, but Hi4 is the other party to the agreement.
create function app.can_accept_agreements() returns boolean
  language sql stable security definer set search_path = pg_catalog, public
  as $$
    select app.session_is_strong() and exists (
      select 1
      from memberships m
      join users u on u.id = m.user_id
      join roles r on r.id = m.role_id
      join role_permissions rp on rp.role_id = m.role_id
      where m.organization_id = app.current_org_id()
        and m.user_id = app.current_user_id()
        and m.status = 'active'
        and u.status = 'active'
        and r.archived_at is null
        and rp.permission = 'agreements.manage'
    )
  $$;

-- Records that the current user accepts these versions on behalf of the current call centre, and
-- returns the acceptance. Accepting versions the call centre has already accepted returns the
-- acceptance already recorded.
create function app.accept_agreements(terms text, dpa text, accepted_locale text, signed_in_with text) returns uuid
  language plpgsql security definer set search_path = pg_catalog, public
  as $$
  declare
    accepted uuid;
  begin
    if not app.can_accept_agreements() then
      raise exception 'only the call centre''s own administrators can accept its agreements'
        using errcode = 'insufficient_privilege';
    end if;
    insert into agreement_acceptances (
      organization_id, terms_version, dpa_version, accepted_by, signer_name, organization_name,
      org_number, method, locale
    )
    select o.id, terms, dpa, u.id, u.full_name, o.name, o.org_number, signed_in_with, accepted_locale
    from organizations o, users u
    where o.id = app.current_org_id() and u.id = app.current_user_id()
    on conflict (organization_id, terms_version, dpa_version) do nothing
    returning id into accepted;
    if accepted is null then
      select id into accepted from agreement_acceptances
      where organization_id = app.current_org_id() and terms_version = terms and dpa_version = dpa;
    end if;
    return accepted;
  end
  $$;

-- True when the current user can accept the agreements for the call centre, and it has not
-- accepted these versions: the admin portal then asks them to.
create function app.agreements_pending(terms text, dpa text) returns boolean
  language sql stable security definer set search_path = pg_catalog, public
  as $$
    select app.can_accept_agreements() and not exists (
      select 1 from agreement_acceptances
      where organization_id = app.current_org_id() and terms_version = terms and dpa_version = dpa
    )
  $$;

-- ---------------------------------------------------------------------------
-- Retention, chosen by the call centre
-- ---------------------------------------------------------------------------

-- 3, 6, 9 or 12 months (the check on organizations). It applies to calls recorded afterwards:
-- each call keeps the expiry it got when it was recorded (app.prepare_call), so a shorter
-- retention never deletes a call sooner than the call centre was told when it was recorded.
create function app.set_recording_retention(months int) returns int
  language plpgsql security definer set search_path = pg_catalog, public
  as $$
  begin
    if not app.has_permission('agreements.manage') then
      raise exception 'agreements.manage is needed to choose the retention' using errcode = 'insufficient_privilege';
    end if;
    update organizations set recording_retention_months = months where id = app.current_org_id();
    return months;
  end
  $$;

revoke all on function app.can_accept_agreements(), app.accept_agreements(text, text, text, text),
  app.agreements_pending(text, text), app.set_recording_retention(int) from public;
grant execute on function app.can_accept_agreements(), app.accept_agreements(text, text, text, text),
  app.agreements_pending(text, text), app.set_recording_retention(int) to app_user;
