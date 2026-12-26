import type { LegalText } from "../../documents";

// The terms of service in English, translated from the Norwegian source (src/legal/documents.ts).
const terms: LegalText = {
  title: "VeriQall terms of service",
  description:
    "Terms for call centres that use VeriQall: the service, the customer's responsibility, AI, data, prices and payment, limitation of liability and termination.",
  body: `
These terms apply to the use of VeriQall, a service from {{company}} (“Hi4”), by businesses that use VeriQall in the course of business (the “Customer”). VeriQall is not a service for consumers. The Customer's own customers, who confirm an offer through VeriQall, do not enter into any agreement with Hi4: the agreement on the purchase is between them and the Customer.

## 1. The agreement {#avtalen}

1.1 The agreement between Hi4 and the Customer consists of:

1. the offer, the order or another written agreement on price and scope (the “Order”),
2. these terms,
3. the [data processing agreement](/databehandleravtale),
4. the invoices, with the packages and modules that have been agreed.

1.2 In the event of conflict, the documents take precedence in the order listed above. The data processing agreement nevertheless always prevails in matters concerning personal data.

1.3 The agreement is entered into when the Customer accepts the terms in writing or electronically, or starts using VeriQall after receiving them. The person who accepts on behalf of the Customer confirms that they are authorised to do so. The agreement runs until it is terminated under clause 15.

## 2. The service {#tjenesten}

2.1 VeriQall is a cloud service for call centres that sell by phone. The service includes, among other things, recording of calls in the browser, transcription, checking of the call against the Customer's product templates with AI, notes, the customer's confirmation of purchases, documentation, complaint handling, a dashboard and follow-up of sellers. Which modules the Customer has follows from the Order and the invoices.

2.2 Hi4 may further develop and change the service. Notice of changes that materially impair features the Customer pays for is given at least 30 days in advance, and the Customer may then terminate the agreement with effect from the change.

2.3 Features marked as test or beta are provided as is and may be changed or removed without notice.

2.4 The service requires an up-to-date browser, a microphone or access to tab audio, and a stable internet connection. Equipment, network and telephone system are the Customer's responsibility.

## 3. Users and access {#brukere}

3.1 The Customer gets an administrator who invites the users, gives them roles and removes access when it is no longer needed. The users log in with BankID, Vipps or a passkey. The login is personal and must not be shared.

3.2 The Customer is responsible for the users' use of the service as for its own, and for ensuring that only those who are to have access have it.

3.3 The Customer must notify Hi4 immediately in the event of suspected unauthorised access or misuse.

3.4 Hi4's administrators only use their access to the Customer's data when this is needed to deliver the service, provide user support, correct errors or safeguard security. All such access is logged.

## 4. The Customer's responsibility and acceptable use {#kundens-ansvar}

4.1 The Customer is responsible for ensuring that the use of VeriQall is lawful, and in particular for ensuring:

- that there is a legal basis for recording, transcribing and assessing the calls, and that the customers are informed about the recording,
- that the recording and assessment of employees' calls have been discussed with and communicated to the employees in accordance with Chapter 9 of the Norwegian Working Environment Act (arbeidsmiljøloven),
- that the telephone sales comply with the Norwegian Marketing Control Act (markedsføringsloven), the Norwegian Right of Withdrawal Act (angrerettloven) and other rules, including the rules on the Norwegian Central Marketing Exclusion Register (Reservasjonsregisteret) and on written confirmation of agreements entered into by telephone,
- that product templates, prices and terms entered into VeriQall are correct and lawful,
- that the content the Customer enters does not infringe the rights of others.

4.2 Everything that is said in a call is transcribed and stored. The Customer must therefore instruct the sellers not to ask for or repeat national identity numbers, payment card numbers, or health data and other special categories of personal data in the call.

4.3 The Customer must not:

- attempt to gain access to the data of others or circumvent security measures,
- test for vulnerabilities or place an abnormal load on the service without a written agreement with Hi4,
- copy, decompile or imitate the service, or resell it without an agreement,
- use the service for unlawful purposes.

4.4 Hi4 may suspend access in whole or in part if the use constitutes a security risk, is unlawful or is a material breach of the agreement. Hi4 must notify the Customer as soon as possible and restore access when the reason no longer applies.

## 5. AI in the service {#ki}

5.1 VeriQall uses AI models for transcription, checking against the product template, notes and assessment of complaints. The results are aids and may contain errors, for example words that have been misheard, or points that have been assessed incorrectly.

5.2 The Customer must have a person assess the results before they are used as the basis for decisions that have consequences for employees or customers, for example in a complaint case or in an employment relationship. The results are not legal advice.

5.3 The Customer is responsible for how the results are used in relation to its own employees and customers, and for the obligations that the rules on artificial intelligence impose on anyone who deploys an AI system.

5.4 Hi4 does not use the Customer's data to train AI models, and must ensure that its suppliers do not do so either (clause 5 of the data processing agreement).

## 6. The Customer's data {#data}

6.1 The Customer owns the data that the Customer and the users enter or record in VeriQall (“Customer Data”). Hi4 may process Customer Data to the extent needed to deliver the service, in accordance with the data processing agreement.

6.2 Hi4 may use information about usage and operations, such as the number of calls, audio minutes and logins, to invoice for, secure and improve the service, and in anonymised and aggregated form for statistics. The content of calls, transcripts and customer records is not used for this.

6.3 Recordings, transcripts, AI controls and notes are deleted automatically when the retention period chosen for the Customer (3, 6, 9 or 12 months) has expired. Hi4 takes backups of the database, but the service is not an archive. The Customer is itself responsible for keeping whatever the Customer must retain for longer.

## 7. Privacy and security {#personvern}

7.1 When Hi4 processes personal data on behalf of the Customer, Hi4 is the processor and the Customer is the controller. The [data processing agreement](/databehandleravtale) forms part of the agreement.

7.2 For data that Hi4 processes as controller, for example about contact persons, invoicing and security, the [privacy policy](/personvern) applies.

7.3 Hi4 secures the service with the measures described in Appendix C to the data processing agreement.

## 8. Operation and user support {#drift}

8.1 Hi4 must deliver the service in accordance with good industry practice and work to keep it available around the clock. The service is provided without guaranteed uptime, unless otherwise agreed in the Order.

8.2 Planned maintenance is carried out outside normal working hours as far as possible, and is announced in VeriQall when users may notice it.

8.3 User support is provided on working days (Monday to Friday), through messages in VeriQall or by email.

8.4 Errors for which Hi4 is responsible are corrected without undue delay. Errors that prevent recording or login are prioritised.

## 9. Prices and payment {#betaling}

9.1 The prices follow from the Order and are stated excluding value added tax.

9.2 Fixed prices are invoiced in advance for each period, monthly unless otherwise agreed. Usage-based prices, for example per confirmation with BankID or Vipps, are invoiced in arrears. An invoice fee is only charged when this has been agreed in the Order.

9.3 The invoice gives access to the service for the period it covers. The payment deadline is stated on the invoice. In the event of late payment, late payment interest accrues under the Norwegian Late Payment Interest Act (forsinkelsesrenteloven). Objections to an invoice must be raised by the due date.

9.4 If an invoice has not been paid five days after the due date, Hi4 may close access to the service until the payment has been registered. Customer Data is not deleted as a result of access being closed, but the retention period runs as usual. When the payment has been registered, access is reopened.

9.5 Hi4 may change the prices with at least 60 days' written notice. The Customer may then terminate the agreement with effect from the change.

## 10. Trial period {#provetid}

Hi4 may give the Customer a free trial period. It lasts until the agreed date, and access is closed when it is over, unless an agreement on paid use has been entered into. During the trial period, the service is provided as is. If no paid agreement is entered into, Customer Data is handled as when the agreement ends (clause 15.3).

## 11. Intellectual property rights {#rettigheter}

11.1 Hi4 holds all rights to VeriQall, including the software, the design, the documentation and the templates Hi4 creates. The Customer receives a non-exclusive right to use the service during the term of the agreement, for its own purposes and with the modules that have been agreed.

11.2 The Customer holds the rights to Customer Data and to the product templates and note templates the Customer creates itself.

11.3 Hi4 may freely use suggestions and feedback about the service.

## 12. Confidentiality {#konfidensialitet}

12.1 The parties must treat information they receive about each other's business, and which is not publicly known, as confidential, and only use it to perform the agreement. The obligation does not apply to information that a party must disclose by law or by order of the authorities.

12.2 The duty of confidentiality also applies after the agreement has ended. For personal data, the data processing agreement applies.

## 13. Liability and limitation of liability {#ansvar}

13.1 A party that breaches the agreement is liable for the direct loss the other party suffers as a result of the breach, within the limitations in this clause.

13.2 Neither party is liable for indirect loss, such as loss of profit, loss of revenue, loss of data that could have been restored with reasonable measures, or claims from third parties.

13.3 Hi4's total liability under the agreement is limited to the amount the Customer has paid for the service in the last 12 months before the loss arose.

13.4 The limitations do not apply in the event of wilful misconduct or gross negligence, and they do not limit liability towards data subjects under GDPR Article 82.

13.5 The Customer is liable for claims that arise because the Customer's use of the service, or the content the Customer enters, is unlawful.

13.6 Claims must be made in writing within a reasonable time after the party discovered or ought to have discovered the matter, and no later than 12 months after that.

## 14. Force majeure {#force-majeure}

Neither party is liable for delays or defects caused by circumstances beyond the party's control, which the party could not foresee and could not reasonably avoid or overcome, for example war, natural disasters, extensive power cuts or failures in public networks. The party must notify the other party without undue delay. If the circumstance lasts for more than 30 days, either party may terminate the agreement with immediate effect.

## 15. Duration, termination and end of the agreement {#oppsigelse}

15.1 Either party may terminate the agreement in writing with at least 30 days' notice, with effect from the end of an invoiced period, unless the Order states otherwise. What has been paid for the period is not refunded, unless the Customer terminates under clause 2.2 or 9.5, or under clause 11.2 of the data processing agreement. In that case, a refund is given for the time after the termination takes effect.

15.2 Either party may terminate the agreement with immediate effect in the event of a material breach that has not been remedied within 30 days after written notice, or if the other party goes bankrupt or is otherwise unable to meet its payment obligations.

15.3 When the agreement ends, access is closed. For 30 days after the agreement ends, the Customer may request that Customer Data be handed over in a common, machine-readable format. Customer Data is then deleted in accordance with clause 13 of the data processing agreement, no later than 90 days after the agreement ends, unless the law requires the data to be retained.

15.4 The clauses on confidentiality, liability, deletion and governing law also apply after the agreement has ended.

## 16. Changes to the terms {#endringer}

Hi4 may change the terms. The Customer is notified of changes in writing, in VeriQall or by email, at least 30 days before they take effect. If a change is to the Customer's disadvantage, the Customer may terminate the agreement with effect from the change. Changes required by law or by the authorities may take effect earlier.

## 17. Subcontractors and assignment {#overdragelse}

17.1 Hi4 may use subcontractors to deliver the service and is responsible for them as for itself. Subcontractors that process personal data are listed in Appendix B to the data processing agreement.

17.2 Neither party may assign the agreement without the other party's consent. Hi4 may nevertheless assign it to a company in the same group or in connection with a sale of the business, with written notice to the Customer.

## 18. Governing law and disputes {#tvister}

The agreement is governed by Norwegian law. An attempt must first be made to resolve disputes through negotiation. If this fails, the dispute is decided by the ordinary courts, and the agreed venue is the court of Hi4's ordinary place of jurisdiction, that is, where Hi4 has its registered office.

## 19. Contact {#kontakt}

- {{company}}, organisation number {{orgNumber}}
- Address: {{address}}
- Email: {{email}}
`,
};

export default terms;
