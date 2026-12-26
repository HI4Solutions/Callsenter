import type { LegalText } from "../../documents";

// The data processing agreement in English, translated from the Norwegian source (src/legal/documents.ts).
const dpa: LegalText = {
  title: "Data processing agreement",
  description:
    "The GDPR Article 28 data processing agreement between the call centre and Hi4 Solutions AS for VeriQall: the processing, sub-processors and security measures.",
  body: `
This data processing agreement (the “Agreement”) applies between the business that uses VeriQall (the “Call Centre”), as controller, and {{company}}, organisation number {{orgNumber}} (“Hi4”), as processor. The Agreement forms part of the [VeriQall terms of service](/vilkar) (the “Main Agreement”) and is entered into together with them. It meets the requirements of GDPR Article 28(3).

## 1. Background and purpose {#bakgrunn}

1.1 Through the Main Agreement, Hi4 processes personal data on behalf of the Call Centre.

1.2 The Agreement regulates this processing and must ensure that it takes place in accordance with the Norwegian Personal Data Act (personopplysningsloven) and Regulation (EU) 2016/679 (the “GDPR”).

1.3 In the event of conflict, the Agreement takes precedence over the Main Agreement in matters concerning the processing of personal data.

## 2. Definitions {#definisjoner}

The terms “personal data”, “processing”, “controller”, “processor”, “data subject”, “personal data breach” and “supervisory authority” have the same meaning as in GDPR Article 4. “Sub-processor” means a processor that Hi4 uses to process personal data on behalf of the Call Centre.

## 3. Subject matter, duration, nature and purpose of the processing {#gjenstand}

3.1 The subject matter, nature and purpose of the processing, the categories of data subjects and the categories of personal data are set out in Appendix A.

3.2 The processing lasts for as long as the Main Agreement runs, and thereafter until the personal data has been deleted or returned under clause 13.

## 4. The Call Centre's responsibility and instructions {#instrukser}

4.1 The Call Centre is the controller and determines the purpose of the processing and the means to be used. The Call Centre is responsible for ensuring that there is a legal basis for the processing, including for the recording of calls with customers and employees, and that the data subjects receive information under GDPR Articles 13 and 14. Information to the customer that the call is recorded, and any consent, are the Call Centre's responsibility and take place outside VeriQall.

4.2 The Call Centre is responsible for ensuring that the recording and AI assessment of employees' calls have been assessed and implemented in accordance with the rules on control measures in the Norwegian Working Environment Act (arbeidsmiljøloven), including discussion with and information to the employees.

4.3 The Call Centre's instructions are set out in the Agreement, in the Main Agreement and in Appendix A, and are otherwise given through the use of the features in VeriQall, for example the choice of retention period, modules, roles and who is given access. Other instructions are given in writing to {{email}}.

4.4 Hi4 must immediately inform the Call Centre if Hi4 considers that an instruction infringes the GDPR or other data protection legislation. Hi4 may then wait to follow the instruction until it has been confirmed or changed.

## 5. Hi4's obligations {#plikter}

5.1 Hi4 must only process the personal data on documented instructions from the Call Centre, including with regard to transfers to a third country or an international organisation, unless Hi4 is required to do so by law. In such a case, Hi4 must inform the Call Centre before the processing, unless the law prohibits this on important grounds of public interest.

5.2 Hi4 must not process the personal data for its own purposes. Hi4 may nevertheless use information about usage, such as the number of calls, audio minutes, AI calls, logins and cost per call centre, for invoicing, and operational data to secure and improve the platform. Hi4 does this as an independent controller, in accordance with the [privacy policy](/personvern), and it does not cover the content of calls, transcripts, AI controls or customer records.

5.3 Hi4 must not use personal data from the Call Centre to train AI models, and must ensure that the sub-processors do not do so either.

5.4 Hi4 must ensure that those who have access to the personal data are subject to a duty of confidentiality, and that they are only given access to the extent needed to perform the Main Agreement. Hi4's administrators only have access by logging in with BankID or a passkey, and everything they do across call centres is logged.

5.5 Hi4 must maintain records of processing activities under GDPR Article 30(2).

5.6 Hi4 must assist the Call Centre in fulfilling the obligations under GDPR Articles 32 to 36, as far as possible given the nature of the processing and the information available to Hi4 (clauses 7, 9 and 10).

## 6. Confidentiality {#konfidensialitet}

6.1 Hi4 must treat the personal data as confidential and not make it available to anyone other than those who need access to perform the Main Agreement, or whom the Call Centre has approved in writing.

6.2 The duty of confidentiality also applies after the Agreement has ended.

## 7. Security {#sikkerhet}

7.1 Hi4 must implement technical and organisational measures that provide a level of security appropriate to the risk, under GDPR Article 32. This includes, among other things, encryption, the ability to ensure ongoing confidentiality, integrity, availability and resilience, the ability to restore availability after an incident, and regular testing and evaluation of the measures.

7.2 The measures are set out in Appendix C. Hi4 may update them in step with technology and the threat landscape, but not in a way that lowers the level of security.

7.3 Hi4 must ensure that its own employees and contractors only have the access they need, in accordance with the principle of least privilege.

## 8. Assistance with data subjects' rights {#rettigheter}

8.1 Hi4 must, as far as possible and through appropriate technical and organisational measures, assist the Call Centre in responding to requests from data subjects exercising their rights under GDPR Chapter III: access, rectification, erasure, restriction, data portability and objection.

8.2 The Call Centre can itself find, view, export and correct most of the data in VeriQall. Hi4 assists with what the Call Centre cannot do itself, for example deleting a single call before the retention period has expired, within ten working days after a written request.

8.3 If Hi4 receives a request directly from a data subject about the Call Centre's processing, Hi4 must immediately forward it to the Call Centre and not respond itself, beyond saying that the request has been forwarded.

8.4 Assistance beyond what the Main Agreement covers may be invoiced at Hi4's current hourly rate.

## 9. Assistance with the data protection impact assessment {#dpia}

9.1 Hi4 must give the Call Centre the information needed to carry out a data protection impact assessment (GDPR Article 35) and for any prior consultation with the supervisory authority (Article 36), including descriptions of the processing, the data flow, the sub-processors and the security measures.

9.2 The parties agree that the processing in VeriQall, with the recording and transcription of calls and AI assessment of employees' calls, is of a nature that indicates that the Call Centre should carry out a data protection impact assessment before the platform is put into use. Hi4 gives the Call Centre its own assessment of the platform as a basis.

## 10. Personal data breaches {#brudd}

10.1 Hi4 must notify the Call Centre without undue delay, and at the latest within 48 hours after Hi4 became aware of it, of a personal data breach concerning personal data that Hi4 processes on behalf of the Call Centre.

10.2 As far as is known, the notification must describe the breach, the categories and approximate number of data subjects and personal data records concerned, the likely consequences, the measures Hi4 has taken or proposes, and whom the Call Centre can contact. What is not known at the time of the first notification is provided on an ongoing basis.

10.3 Hi4 must assist the Call Centre in notifying the Norwegian Data Protection Authority (Datatilsynet) of the breach (Article 33) and the data subjects (Article 34). The Call Centre is responsible for sending the notifications.

10.4 Hi4 must document all breaches, with the facts, the effects and the measures, and make the documentation available to the Call Centre.

10.5 Hi4 must not make public statements about a breach that affects the Call Centre without the Call Centre's prior approval, unless the law requires it.

## 11. Sub-processors {#underdatabehandlere}

11.1 The Call Centre gives Hi4 a general prior authorisation to use sub-processors. The sub-processors currently used are listed in Appendix B.

11.2 Hi4 must notify the Call Centre in writing of planned changes, such as a new or a different sub-processor, at least 30 days before the change takes effect. The Call Centre may object on objective grounds within that time limit. If the parties do not agree, the Call Centre may terminate the Main Agreement with effect from the change and be refunded what has been paid for the time after the change.

11.3 Hi4 must, through a written agreement, impose on each sub-processor the same data protection obligations as those set out in the Agreement, and in particular ensure that the sub-processor implements appropriate technical and organisational measures.

11.4 Hi4 is fully liable to the Call Centre for the sub-processors' fulfilment of their obligations.

11.5 On request, Hi4 must give the Call Centre a copy of the data protection provisions in the agreements with the sub-processors. Commercial terms may be redacted.

## 12. Transfers to third countries {#tredjeland}

12.1 The personal data is stored and processed in the EU/EEA. Hi4 must not transfer personal data to countries outside the EU/EEA, or give access from such countries, without documented instructions from the Call Centre, and only with a valid transfer mechanism under GDPR Chapter V.

12.2 If a sub-processor is established outside the EU/EEA or gives access from a third country, this must be stated in Appendix B together with the transfer mechanism.

## 13. Deletion and return {#sletting}

13.1 Call recordings, transcripts, AI controls and notes are deleted automatically when the retention period chosen by the Call Centre (3, 6, 9 or 12 months) has expired. Data that has expired is hidden immediately and deleted by the platform. The storage of audio files also has a rule that deletes everything after 400 days.

13.2 When the Main Agreement ends, Hi4 must, at the Call Centre's choice, delete or return all the personal data processed on behalf of the Call Centre, and delete existing copies, unless the law requires the data to be stored. The data is returned in a common, machine-readable format, for example CSV or JSON, and the audio files as they are stored.

13.3 The deletion must be completed within 90 days after the end of the Main Agreement. Backups are deleted automatically when their retention period expires, after 35 days at the latest, and the data in them is not used in the meantime.

13.4 The audit log and the access log cannot be altered or deleted while the platform is in operation. When the Main Agreement ends, they are deleted together with the Call Centre's other data, unless the Call Centre first asks for them to be returned.

13.5 On request, Hi4 must confirm in writing that the deletion has been completed.

## 14. Audits and documentation {#revisjon}

14.1 Hi4 must give the Call Centre all information needed to demonstrate that the obligations in GDPR Article 28 have been fulfilled.

14.2 The Call Centre, or an independent auditor bound by a duty of confidentiality whom the Call Centre has appointed, may audit Hi4's processing, including by inspection, at most once a year, with at least 30 days' written notice, during normal working hours and without undue disruption to Hi4's operations. If a breach is suspected, an audit may be required at shorter notice.

14.3 Hi4 may fulfil the audit obligation by presenting up-to-date documentation, such as descriptions of the architecture and the security measures, logs and relevant reports and certifications from the sub-processors, for example the AWS audit reports, to the extent this is sufficient to demonstrate that the obligations have been fulfilled.

14.4 Each party bears its own costs of an audit. If the audit reveals material breaches on Hi4's part, Hi4 covers the Call Centre's reasonable costs.

## 15. Liability {#ansvar}

15.1 The parties' liability follows from GDPR Article 82 and clause 13 of the Main Agreement.

15.2 Each party is liable for administrative fines that the supervisory authority imposes on that party for its own infringements.

## 16. Duration and end of the Agreement {#varighet}

16.1 The Agreement applies for as long as Hi4 processes personal data on behalf of the Call Centre.

16.2 In the event of a material breach of the Agreement, the other party may terminate the Main Agreement with immediate effect if the breach has not been remedied within 30 days after written notice.

16.3 Clauses 6 (confidentiality), 13 (deletion and return) and 15 (liability) also apply after the Agreement has ended.

## 17. Changes {#endringer}

Hi4 may change the Agreement with notice under clause 16 of the Main Agreement. Appendix B is changed under clause 11, and Appendix C under clause 7.2.

## 18. Governing law and venue {#lovvalg}

The Agreement is governed by Norwegian law. An attempt must first be made to resolve disputes through negotiation. If this fails, the dispute is decided by the ordinary courts, and the agreed venue is the court of Hi4's ordinary place of jurisdiction, that is, where Hi4 has its registered office.

---

## Appendix A: The processing {#vedlegg-a}

### A.1 Subject matter

Hi4 provides and operates VeriQall, a cloud service in which the Call Centre records, transcribes and checks sales calls, registers customers and sales, lets the customers confirm purchases, handles complaints and follows up on the sellers.

### A.2 Nature of the processing

Collection (recording in the browser and registration in forms), storage, structuring, transcription (speech to text), automatic analysis with AI against the Call Centre's product template, notes, assessment of complaints against the call and draft replies, viewing and playback for users with access, compilation of figures (dashboard), sending of confirmation links and email, logging and deletion.

### A.3 Purposes

The processing only takes place for the purposes the Call Centre determines through its use of the platform:

1. to document what was said, offered and accepted in each sales call,
2. to check that the call follows the product template (price, terms, required points, approved and forbidden phrases),
3. to obtain and document the customer's written confirmation of the offer (add-on module),
4. to handle complaints from customers with collected documentation,
5. to follow up and guide the sellers (dashboard and feedback),
6. to manage users, roles and access in the Call Centre.

### A.4 Categories of data subjects

| Category | Description |
|---|---|
| The Call Centre's customers and prospective customers | Individuals and contact persons in businesses that the Call Centre calls or sells to, and any representatives of theirs who take part in the call |
| The Call Centre's employees and contractors | Sellers, managers, compliance and complaint handlers, and administrators with a user account |
| Others mentioned in a call | Third parties who are mentioned in or take part in a call that is recorded |
| Persons who try to accept an offer | Anyone who identifies themselves with BankID or Vipps on a confirmation link, including when they are not the buyer. In that case, the name is not stored, only that the attempt took place |

### A.5 Categories of personal data

| Data subjects | Data |
|---|---|
| Customers | Name and date of birth (individuals), company name, organisation number and contact person (businesses), phone number, email address, address and notes. Sales with product, price, binding period, withdrawal period, terms, status and history. Audio recording of the call (voice), transcript with speaker separation and timestamps, AI control with findings, quotes and flags, and notes. On confirmation: the document the customer saw, method, name from BankID or Vipps, verified mobile number (Vipps), a hash of the login ID, security level, time, IP address and browser. Complaints with the complaint text, status, outcome, the AI assessment of the complaint against the call, and draft replies. National identity numbers are not registered |
| Employees | Name, mobile number, email address, status, team, role and permissions. Login methods (provider and identifier), passkeys (public key), logins and sessions (time, IP address, browser and security level). Audio recordings of their own calls (voice), transcript, AI control, notes and additional information. Figures about their work: calls, sales, confirmations, flags and development. Feedback from their manager. Audit log and access log of their own actions. Choice of language |

A call may contain everything the customer and the seller say. The Call Centre must instruct the sellers not to ask for or repeat national identity numbers, payment card numbers or special categories of personal data (GDPR Article 9) in the call, because this is transcribed and stored. The platform is not designed to process special categories of personal data.

### A.6 Retention period

The retention period is determined by the Call Centre. The recording, transcript, AI control, notes and AI assessments of complaints against the call are deleted automatically after 3, 6, 9 or 12 months (chosen per call centre, default 12). A call that the seller discards is deleted immediately, without analysis. Customer, sale, confirmation and complaint data and feedback are kept until the Call Centre deletes them or the Main Agreement ends. The link from a piece of feedback to a call is removed when the call is deleted.

## Appendix B: Sub-processors {#vedlegg-b}

Hi4 gives notice of changes at least 30 days in advance (clause 11).

| Sub-processor | Processing | Location | Transfer mechanism |
|---|---|---|---|
| Amazon Web Services EMEA SARL, Luxembourg | Operation of the platform: database (Amazon RDS for PostgreSQL), audio files (Amazon S3), the application (AWS Lambda and API Gateway), the website (AWS Amplify Hosting), keys (KMS), secrets, logs and alarms (CloudWatch and CloudTrail), AI control, notes and assessment of complaints (Amazon Bedrock with Claude models) and email (Amazon SES) | The AWS region in Stockholm. Bedrock may process in other AWS regions in the EU through the EU inference profiles | Not needed for the processing in the EU. The AWS data processing terms with the EU standard contractual clauses apply to any access from countries outside the EU/EEA |
| Soniox | Speech to text. The audio files (whole recordings or 15-second pieces) are sent to Soniox's service in the EU. The text is retrieved, and audio and text are deleted at Soniox immediately | EU | The EU standard contractual clauses if Soniox gives access from a country outside the EU/EEA |
| Idura | Login and identification with BankID. Hi4 receives the name and an identifier, not the national identity number | EU/EEA | Not needed |
| Vipps MobilePay AS | Login and identification with Vipps Login. Hi4 receives the name, the verified mobile number and an identifier | Norway | Not needed |

Soniox and Amazon Bedrock only receive what is needed for the task: Soniox receives the audio and language hints, and Bedrock receives the transcript, the product template, the note templates and, in complaint handling, the complaint text. Neither of them receives the customer register.

## Appendix C: Technical and organisational measures {#vedlegg-c}

### C.1 Encryption and network

- All storage is encrypted with a customer managed key (KMS) per environment: the database, the audio files, the logs and the secrets.
- All traffic is encrypted with TLS. The database rejects unencrypted connections, and the storage of audio files rejects traffic without TLS and unencrypted uploads.
- The database and the application run in a private network without direct access from the internet. Outbound traffic to the providers goes through a NAT.
- The test environment and production are separate, with their own keys and secrets. Secrets are kept in AWS Secrets Manager, never in the source code.
- The website and the API send security headers (HSTS, CSP with frame-ancestors 'none', Referrer-Policy: no-referrer, nosniff and Permissions-Policy), and the pages behind login are kept out of search engines.

### C.2 Separation between call centres

- All call centre data has an organisation ID, and access is enforced with row-level security in PostgreSQL, as an extra barrier behind the application. The application connects to the database with a role that is subject to row-level security, and sets the active call centre and user in each transaction. A user only gets access to a call centre where the user is an active member.
- The login uses a separate, narrower database role that only reaches the login tables, and the background jobs a separate role with access only to what they need.
- Access across call centres is reserved for Hi4's administrators, requires BankID or a passkey and is logged.

### C.3 Access control

- No passwords. Login with Vipps Login or BankID via Idura (OpenID Connect with PKCE, one-time state and nonce), or with a passkey that has been added in a BankID session. Users are only created by invitation from an administrator, and there is no self-registration.
- The permissions are a fixed catalogue in the code, and roles are data per call centre. No one can grant a permission they do not hold themselves, or change a user or role with stronger permissions than their own. Sellers only see their own calls and sales, managers their team, and compliance and administrators the whole call centre.
- Administrative permissions (users, roles, all calls, audit and access log, invoices) only apply in a session started with BankID or a passkey. The requirement is enforced in the database.
- Sessions expire after 60 minutes without activity and after 14 hours at the latest. Only a hash of the session ID is stored, and administrators can log a user out of all sessions.
- The login is bound to the browser that started it, and the customer's confirmation to the browser that opened the offer.
- Audio files can only be reached through short-lived, signed links, and uploads have size limits that are signed into the link.
- Failed logins are monitored per IP address and user, and IP addresses can be blocked. The login and the contact form have limits on the number of attempts.
- National identity numbers are not retrieved and are never stored in plain text. Login IDs in the evidence of the customer's acceptance are only stored as a hash, and the same applies to one-time codes (invitations, confirmation links and login attempts).

### C.4 Integrity and traceability

- All changes are written by the database to an audit log that can only be appended to. What is said in the calls is not written to the audit log, so that it does not outlive the retention period.
- Every viewing, playback and search of recordings and transcripts is written to an access log that can only be appended to. The Call Centre can see who has opened a call.
- Product templates are versioned. A version that has been put into use cannot be changed, and calls and sales point to the version that applied.
- The transcript is created on the server and cannot be changed in the browser. Evidence of the customer's acceptance is stored with a SHA-256 checksum of the document the customer saw, and a decided confirmation can never be changed. Both are enforced by the database.
- Each call has a fixed reference that never changes, and that can be looked up in the event of a complaint or an inspection.
- Three layers of audit logging: CloudTrail for the entire cloud account (separate encrypted storage, locked for 365 days and with log file validation), pgAudit in the database (365 days) and the audit and access logs in the application.

### C.5 Availability and recovery

- The database has automatic backups with the option of restoring to any point in time. In production, the database runs in two data centres (Multi-AZ).
- Recordings are uploaded in pieces while the call is in progress, so little is lost if the browser stops.
- Alarms for the application, the API, the background jobs, the network and the database go to Hi4's operations staff.
- The infrastructure is defined as code and is deployed automatically, without manual changes in production. Database changes are only made as versioned migrations.

### C.6 Data minimisation and deletion

- The recording, transcript, AI control and notes are deleted automatically after the retention period the Call Centre has chosen (3 to 12 months). Expired calls are hidden immediately and deleted by a background job. The storage of audio files also has a rule that deletes everything after 400 days.
- At Soniox, audio and text are deleted as soon as the text has been retrieved, and the audio in the 15-second pieces is deleted once the piece has been transcribed.
- When tab audio is shared, the video is stopped immediately, so no screen images are recorded.
- The sub-processors only receive what they need for the task (Appendix B).
- Temporary login data is deleted after one hour.

### C.7 Organisational measures

- Hi4's administrators only have access with BankID or a passkey, and everything they do across call centres is logged.
- Changes in production require approval, and the automation has no stored cloud keys, only short-lived access.
- The source code is reviewed before it is put into use, with automated tests, including of the access rules and the row-level security.
- The Call Centre is notified of personal data breaches within 48 hours (clause 10).
- Everyone with access to the personal data is bound by a duty of confidentiality (clause 6).
`,
};

export default dpa;
