import type { LegalText } from "../../documents";

// The privacy policy in English, translated from the Norwegian source (src/legal/documents.ts).
const privacy: LegalText = {
  title: "Privacy policy",
  description:
    "How personal data is processed on veriqall.no and in VeriQall: who is responsible, what is stored and for how long, the providers and your rights.",
  body: `
This policy explains how personal data is processed on the website veriqall.no and in VeriQall. VeriQall is a platform for call centres that sell by phone: the calls are recorded and converted to text, an AI model checks the call against the call centre's product template, the customer can confirm the purchase digitally, and everything is gathered as documentation for follow-up, complaints and training. VeriQall is provided by {{company}}.

## 1. Who is responsible {#ansvar}

Who is responsible depends on the data in question.

### Hi4 Solutions AS is the controller for {#hi4}

- the website veriqall.no and its contact form,
- the customer relationship with the call centres: contact persons, agreements, invoices and payment,
- the user accounts of our own administrators,
- what is needed to keep the platform secure, such as the login log, security logs and the blocking of IP addresses,
- the usage data on which our invoices are based.

{{company}}, organisation number {{orgNumber}}, {{address}}. Questions about privacy should be sent to {{email}}.

### The call centre is the controller for its data {#callsenteret}

Each call centre that uses VeriQall is the controller for the data about its customers and employees in the platform: call recordings, transcripts, AI controls and notes, customers, sales, the customer's confirmation, complaint cases, feedback to sellers and the figures on the dashboard. {{company}} processes this data only on behalf of the call centre and on the call centre's instructions, as processor under the [data processing agreement](/databehandleravtale).

If you are a customer of a call centre, or employed by one, you should contact the call centre about your rights. The call centre is responsible for informing you that the call is recorded, and for the basis for the recording. We help the call centre find and provide your data when it asks us to.

## 2. What we process, and why {#opplysninger}

### 2.1 Visitors to veriqall.no {#besokende}

The website uses no analytics or marketing tools and no tracking cookies. When you visit the site, our hosting provider processes your IP address and information about your browser in order to deliver the site and protect it against attacks. Otherwise, we only process what you write yourself in the contact form.

**The contact form** stores your name, email address, phone number and company (both optional), the message, the language you wrote in, the IP address and information about the browser. The IP address is used to stop automated submissions (at most 10 per hour from the same address). Our administrators are notified of the enquiry by email, and it is shown to them in VeriQall. If we reply to you and you reply back, the emails are gathered in the same thread.

- Purpose: to answer the enquiry and to arrange a demo or a customer relationship.
- Legal basis: our legitimate interest in answering enquiries (GDPR Article 6(1)(f)). If the enquiry leads to an agreement, the agreement is the basis (point (b)).
- Retention period: the IP address and the browser information are deleted after 30 days. The enquiry and the replies are deleted 12 months after the last message in the thread. Emails you send us are also kept for up to 30 days in their original form in the email inbox.

### 2.2 Users in a call centre {#brukere}

The call centre creates you as a user and is the controller for the data about you. The following is processed:

| Data | Why |
|---|---|
| Name, mobile number, email address, call centre, team, role and status | To give you access and control what you can do. The mobile number is also used to link the first login with Vipps to the invitation |
| Login methods: Vipps or BankID with the provider's identifier, and passkeys (only the public key) | To log you in without a password. Your national identity number is not retrieved from BankID and is not stored |
| Logins and sessions: time, login method, result, security level, IP address and browser | To keep you logged in, secure the account and detect misuse. A session expires after 60 minutes without activity and after 14 hours at the latest |
| Recordings of the calls you conduct, the transcript, the AI control, notes and additional information | To document the sale. The recording contains your voice and what you say |
| Figures about your work: calls, sales, confirmations, flags from the AI control and development over time | The dashboard for you and your managers, and follow-up and training |
| Feedback from your manager, and whether you have read it | Follow-up and training |
| What you do in VeriQall (audit log), and each time you open, play or search a recording or a transcript (access log) | Traceability: the call centre can show who has done what, and who has listened to a call |
| Your choice of language | To show VeriQall in your language |

- Purpose and legal basis are determined by the call centre. Normally, the basis is the employment contract and the call centre's legitimate interest in documenting sales, handling complaints and ensuring quality (Article 6(1)(b) and (f)). Recording and assessing the calls are control measures that the call centre must discuss with the employees and inform them about (Chapter 9 of the Norwegian Working Environment Act (arbeidsmiljøloven)).
- Retention period: the user data for as long as you have access, and thereafter for as long as the call centre needs it as documentation. Call recordings, transcripts, AI controls and notes are deleted automatically after 3, 6, 9 or 12 months, as chosen by the call centre. The IP address and browser in the login log are deleted after 12 months. The audit log and the access log are kept as documentation, but do not contain what was said in the calls.

### 2.3 Customers of a call centre {#kunder}

The call centre registers its customers in VeriQall and is the controller. The following may be processed about you as a customer:

| Data | Why |
|---|---|
| Name and date of birth (individual), or company name, organisation number and contact person (business), phone number, email address, address and notes | The customer relationship and the sale. National identity numbers are not registered |
| The sale: product, price, binding period, withdrawal period and the terms as they were when the sale was made, status and history | To document what you were offered, and what you accepted |
| Recording of the call, the transcript, the AI control and notes | To document what was actually said. The recording contains your voice |
| Your confirmation, if the call centre uses it: the document you saw, method (BankID or Vipps), the name from BankID or Vipps, the mobile number with Vipps, a hash of the login ID, security level, time, IP address and browser | Evidence that you accepted the offer in writing. A decided confirmation cannot be changed |
| Complaints: your complaint, channel, date, case handler, status and outcome, the AI assessment of the complaint against the call, and draft replies | To handle your complaint |

- Purpose and legal basis are determined by the call centre. Normally, the basis is the agreement with you (Article 6(1)(b)), the call centre's legitimate interest in documenting and being able to defend the sale (point (f)) and obligations relating to telephone sales and complaints (point (c)). The call centre is responsible for informing you that the call is recorded.
- Retention period: the recording, transcript, AI control and notes are deleted automatically after 3, 6, 9 or 12 months, as the call centre chooses. Customer, sale, confirmation and complaint data is kept for as long as the call centre needs it as documentation. The call centre decides this.

If you accept an offer via a link, you identify yourself with BankID or Vipps. The BankID login is brokered by Idura. BankID and Vipps process data about you in their own services and under their own terms. The identification does not give you a user account in VeriQall.

### 2.4 The customer relationship and invoicing {#fakturering}

About the call centre as a customer, we store the company name, organisation number, customer number, contact person, invoice address and invoice email, agreements, packages and modules, usage, invoices, payments and credit notes. Invoices are sent by email, and each dispatch is logged. When an administrator accepts the terms and the data processing agreement on the call centre's behalf, we store their name, the time, the versions, the language and whether they were signed in with BankID or a passkey, as documentation of the agreement.

- Legal basis: the agreement with the call centre (Article 6(1)(b)) and the Norwegian Bookkeeping Act (bokføringsloven) (point (c)).
- Retention period: accounting records are kept for five years after the end of the financial year, as the Bookkeeping Act requires. Other data about the customer relationship is kept for as long as the relationship lasts, and thereafter for as long as is needed to wind it up and handle any claims.

### 2.5 Our own administrators {#administratorer}

Our administrators have user accounts in the same way as the users in the call centres (section 2.2, without calls and dashboard figures). Administrative access requires logging in with BankID or a passkey, and everything they do across call centres is logged. Legal basis: the employment contract or contract for services (Article 6(1)(b)) and our legitimate interest in operating the platform securely (point (f)).

### 2.6 Security and operations {#sikkerhet-og-drift}

To protect the platform, we process IP addresses and browser information in the login log, in the logs for the API and in the security logs at the hosting provider. Repeated failed logins may lead to an IP address being blocked. We also record the usage per call centre, such as the number of calls, audio minutes, AI calls and logins, in order to invoice correctly.

- Legal basis: our legitimate interest in security and in invoicing correctly (Article 6(1)(f)).
- Retention period: the operational logs are deleted automatically after 365 days. Data from initiated logins is deleted after one hour.

## 3. Where the data is stored, and who receives it {#leverandorer}

We do not sell personal data and only share it with the providers we need to deliver the service. The providers process the data on our behalf and under contract.

| Provider | What they do | Where |
|---|---|---|
| Amazon Web Services EMEA SARL (AWS) | Operation of the entire platform: database, storage of audio files, the application, the website, email, logs and alarms | The AWS region in Stockholm. Everything is encrypted when it is stored and when it is sent. The website is also delivered from the AWS content delivery network, which responds from the location nearest to you |
| AWS, Amazon Bedrock | AI control, notes and assessment of complaints with Claude models. The transcript and the templates are sent to the model, and the response is stored by us. The model is not trained on the data | From Stockholm with the EU inference profiles, so that the processing only takes place in AWS regions in the EU |
| Soniox | Speech to text. The audio is sent to Soniox's service in the EU, and audio and text are deleted at Soniox as soon as the text has been retrieved | EU |
| Idura | Brokers login and identification with BankID. We receive the name and an identifier, not the national identity number | EU/EEA |
| Vipps MobilePay AS | Login and identification with Vipps. We receive the name, the verified mobile number and an identifier | Norway |

The data is stored in the EU/EEA. Should a provider transfer personal data to a country outside the EU/EEA, this will only happen with a valid transfer mechanism under GDPR Chapter V, for example the EU standard contractual clauses, and we will update this policy.

We only disclose data to the authorities when the law requires it.

## 4. Cookies and local storage {#informasjonskapsler}

VeriQall only uses cookies and local storage that are needed for the service to work, or to remember choices you have made yourself. There are no analytics, tracking or marketing cookies, and no one else sets cookies on our pages. Such cookies do not require consent (section 3-15 of the Norwegian Electronic Communications Act (ekomloven)), but we tell you about them here.

| Cookie | Purpose | Lifetime |
|---|---|---|
| vq_session | Keeps you logged in. Contains a random session ID, and only a hash of it is stored by us | Until you log out, and at most 14 hours |
| vq_login | Binds the login to the browser that started it, so that no one can log you in with a link they have created themselves | 15 minutes |
| vq_confirm | Binds the confirmation of an offer to the browser that opened it | 15 minutes |
| vq_locale | Remembers the language you have chosen | 1 year |

The cookies for login and confirmation are set by the API at api.veriqall.no and cannot be read by scripts on the page. None of the cookies contain your name or other data that identifies you directly.

| Local storage | Purpose |
|---|---|
| veriqall-theme | The colour theme you have chosen: system, light or dark |
| veriqall-dismissed-announcements | Announcements you have closed |
| veriqall.periode | The period you last chose on the dashboard |
| veriqall.oversikt.niva | The tab you last viewed on the dashboard |
| veriqall.okonomi | The sub-tab you last used under Finance (only for our administrators) |
| veriqall.studio.languages | The languages you last chose for a call in Sales studio |
| veriqall.studio.microphone | The microphone you last chose in Sales studio |

Local storage is kept only in your browser and is not sent to us. You can delete both it and the cookies in your browser's settings, but without vq_session you cannot log in.

When you log in or confirm an offer, you are sent to BankID (via Idura) or Vipps on their own pages, and they may set their own cookies there under their own terms. The fonts on our pages are loaded from our own servers, so no font provider learns that you are here.

## 5. AI and automated assessments {#ki}

The AI control compares the transcript of a sales call with the product template and sets a flag, green, yellow or red, with findings, quotes and timestamps. The AI also writes notes, and it can assess a complaint against the call and suggest a reply. The results are aids: the AI makes no decisions about the customer or the seller, and a person in the call centre assesses flags and complaints before they have consequences. There are therefore no automated decisions under GDPR Article 22. The call centre is responsible for how the results are used.

## 6. Your rights {#rettigheter}

You have the right to access the data about you, to have errors rectified, to erasure, to restriction of processing, to object to processing based on legitimate interest, and to receive data you have provided yourself, in a machine-readable format. The rights are subject to exceptions, for example when the data must be kept as documentation of a sale or under the Bookkeeping Act.

- If it concerns the website, the contact form or the customer relationship with {{company}}, contact us at {{email}}. We reply within one month.
- If it concerns data that a call centre has registered about you as a customer or employee, contact the call centre. We help the call centre find the data.

You can complain to the Norwegian Data Protection Authority (Datatilsynet, [datatilsynet.no](https://www.datatilsynet.no)) if you believe that your data is processed in breach of the law. We would appreciate it if you contacted us first, so that we can put things right.

## 7. Security {#sikkerhet}

- Everything is encrypted when it is stored, with separate keys per environment, and when it is sent. The database and the storage only accept encrypted connections.
- Each call centre only sees its own data. The separation is enforced in the database, not just in the application.
- No passwords: login with Vipps, BankID or a passkey. Administrative access requires BankID or a passkey.
- Audio files can only be reached through short-lived, signed links.
- All changes are written to an audit log that cannot be altered, and every viewing and playback of recordings and transcripts is logged.
- The customer's confirmation is stored with a cryptographic checksum of the document and cannot be changed once it has been decided.
- The database is backed up continuously, and all actions in the cloud account are logged in a locked log.
- In the event of a personal data breach, we notify the affected call centres without undue delay and within 48 hours at the latest, and Datatilsynet within 72 hours when the law requires it.

## 8. Changes {#endringer}

We update this policy when the service or the providers change. The date at the top shows when it was last changed. We notify the call centres of material changes in advance.

## 9. Contact {#kontakt}

- {{company}}, organisation number {{orgNumber}}
- Address: {{address}}
- Email: {{email}}
- Or use the [contact form](/#kontakt).
`,
};

export default privacy;
