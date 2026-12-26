import type { LegalText } from "../../documents";

// The privacy policy in German, translated from the Norwegian source (src/legal/documents.ts).
const privacy: LegalText = {
  title: "Datenschutzerklärung",
  description:
    "So werden personenbezogene Daten auf veriqall.no und in VeriQall verarbeitet: wer verantwortlich ist, was wie lange gespeichert wird, Anbieter und Ihre Rechte.",
  body: `
Diese Erklärung erläutert, wie personenbezogene Daten auf der Website veriqall.no und in VeriQall verarbeitet werden. VeriQall ist eine Plattform für Callcenter, die am Telefon verkaufen: Die Gespräche werden aufgenommen und in Text umgewandelt, ein KI-Modell prüft das Gespräch anhand der Produktvorlage des Callcenters, der Kunde kann den Kauf digital bestätigen, und alles wird als Dokumentation für Nachverfolgung, Beschwerden und Schulung gesammelt. VeriQall wird von {{company}} bereitgestellt.

## 1. Wer verantwortlich ist {#ansvar}

Wer verantwortlich ist, hängt davon ab, um welche Daten es geht.

### Hi4 Solutions AS ist Verantwortlicher für {#hi4}

- die Website veriqall.no und das dortige Kontaktformular,
- die Kundenbeziehung zu den Callcentern: Kontaktpersonen, Verträge, Rechnungen und Zahlung,
- die Benutzerkonten unserer eigenen Administratoren,
- das, was nötig ist, um die Plattform sicher zu halten, etwa das Anmeldeprotokoll, Sicherheitsprotokolle und die Sperrung von IP-Adressen,
- die Angaben zum Verbrauch, nach dem wir abrechnen.

{{company}}, Organisationsnummer {{orgNumber}}, {{address}}. Fragen zum Datenschutz richten Sie bitte an {{email}}.

### Das Callcenter ist Verantwortlicher für seine Daten {#callsenteret}

Jedes Callcenter, das VeriQall nutzt, ist Verantwortlicher für die Daten über seine Kunden und Beschäftigten in der Plattform: Gesprächsaufnahmen, Transkriptionen, KI-Prüfungen und Notizen, Kunden, Verkäufe, die Bestätigung des Kunden, Beschwerdefälle, Feedback an Verkäufer und die Zahlen im Dashboard. {{company}} verarbeitet diese Daten nur im Auftrag des Callcenters und nach den Weisungen des Callcenters, als Auftragsverarbeiter nach dem [Auftragsverarbeitungsvertrag](/databehandleravtale).

Sind Sie Kunde eines Callcenters oder dort beschäftigt, wenden Sie sich wegen Ihrer Rechte an das Callcenter. Das Callcenter ist dafür verantwortlich, Sie darüber zu informieren, dass das Gespräch aufgenommen wird, sowie für die Rechtsgrundlage der Aufnahme. Wir helfen dem Callcenter, Ihre Daten zu finden und bereitzustellen, wenn es darum bittet.

## 2. Was wir verarbeiten und warum {#opplysninger}

### 2.1 Besucher von veriqall.no {#besokende}

Die Website verwendet keine Analyse- oder Marketingwerkzeuge und keine Tracking-Cookies. Wenn Sie die Seite besuchen, verarbeitet unser Hosting-Anbieter Ihre IP-Adresse und Informationen über den Browser, um die Seite auszuliefern und sie vor Angriffen zu schützen. Ansonsten verarbeiten wir nur das, was Sie selbst in das Kontaktformular schreiben.

**Das Kontaktformular** speichert Name, E-Mail-Adresse, Telefonnummer und Firma (beide optional), die Nachricht, die Sprache, in der Sie geschrieben haben, die IP-Adresse und Informationen über den Browser. Die IP-Adresse wird verwendet, um automatische Einsendungen zu stoppen (höchstens 10 pro Stunde von derselben Adresse). Unsere Administratoren werden per E-Mail über die Anfrage benachrichtigt, und sie wird ihnen in VeriQall angezeigt. Antworten wir Ihnen und antworten Sie darauf, werden die E-Mails im selben Verlauf gesammelt.

- Zweck: die Anfrage zu beantworten und eine Demo oder eine Kundenbeziehung zu vereinbaren.
- Rechtsgrundlage: unser berechtigtes Interesse, Anfragen zu beantworten (Art. 6 Abs. 1 lit. f DSGVO). Führt die Anfrage zu einem Vertrag, ist der Vertrag die Grundlage (lit. b).
- Speicherdauer: Die IP-Adresse und die Browserinformationen werden nach 30 Tagen gelöscht. Die Anfrage und die Antworten werden 12 Monate nach der letzten Nachricht im Verlauf gelöscht. E-Mails, die Sie uns senden, liegen zusätzlich bis zu 30 Tage in ihrer ursprünglichen Form im E-Mail-Empfang.

### 2.2 Benutzer in einem Callcenter {#brukere}

Das Callcenter legt Sie als Benutzer an und ist Verantwortlicher für die Daten über Sie. Folgendes wird verarbeitet:

| Daten | Warum |
|---|---|
| Name, Mobilnummer, E-Mail-Adresse, Callcenter, Team, Rolle und Status | Ihnen Zugang geben und steuern, was Sie tun können. Die Mobilnummer wird auch verwendet, um die erste Anmeldung mit Vipps mit der Einladung zu verknüpfen |
| Anmeldemethoden: Vipps oder BankID mit der Kennung des Anbieters sowie Passkeys (nur der öffentliche Schlüssel) | Sie ohne Passwort anmelden. Ihre Personennummer wird nicht von BankID abgerufen und nicht gespeichert |
| Anmeldungen und Sitzungen: Zeitpunkt, Anmeldemethode, Ergebnis, Sicherheitsniveau, IP-Adresse und Browser | Sie angemeldet halten, das Konto sichern und Missbrauch erkennen. Eine Sitzung läuft nach 60 Minuten ohne Aktivität und spätestens nach 14 Stunden ab |
| Aufnahmen der Gespräche, die Sie führen, die Transkription, die KI-Prüfung, Notizen und Zusatzinformationen | Den Verkauf dokumentieren. Die Aufnahme enthält Ihre Stimme und das, was Sie sagen |
| Zahlen zu Ihrer Arbeit: Gespräche, Verkäufe, Bestätigungen, Markierungen der KI-Prüfung und Entwicklung im Zeitverlauf | Dashboard für Sie und Ihre Führungskräfte sowie Betreuung und Schulung |
| Feedback von Ihrer Führungskraft und ob Sie es gelesen haben | Betreuung und Schulung |
| Was Sie in VeriQall tun (Revisionsprotokoll) und jedes Mal, wenn Sie eine Aufnahme oder eine Transkription öffnen, abspielen oder darin suchen (Zugriffsprotokoll) | Nachvollziehbarkeit: Das Callcenter kann zeigen, wer was getan hat und wer ein Gespräch gehört hat |
| Ihre Sprachwahl | VeriQall in Ihrer Sprache anzeigen |

- Zweck und Rechtsgrundlage werden vom Callcenter festgelegt. Grundlage sind in der Regel der Arbeitsvertrag und das berechtigte Interesse des Callcenters, Verkäufe zu dokumentieren, Beschwerden zu bearbeiten und die Qualität zu sichern (Art. 6 Abs. 1 lit. b und f DSGVO). Aufnahme und Bewertung der Gespräche sind Kontrollmaßnahmen, die das Callcenter nach Kapitel 9 des norwegischen Arbeitsumweltgesetzes (arbeidsmiljøloven) mit den Beschäftigten erörtern und über die es sie informieren muss.
- Speicherdauer: die Benutzerdaten, solange Sie Zugang haben, und danach so lange, wie das Callcenter sie als Dokumentation benötigt. Gesprächsaufnahmen, Transkriptionen, KI-Prüfungen und Notizen werden automatisch nach 3, 6, 9 oder 12 Monaten gelöscht, je nach Wahl des Callcenters. IP-Adresse und Browser im Anmeldeprotokoll werden nach 12 Monaten gelöscht. Das Revisionsprotokoll und das Zugriffsprotokoll werden als Dokumentation aufbewahrt, enthalten aber nicht das, was in den Gesprächen gesagt wurde.

### 2.3 Kunden eines Callcenters {#kunder}

Das Callcenter erfasst seine Kunden in VeriQall und ist Verantwortlicher. Folgendes kann über Sie als Kunde verarbeitet werden:

| Daten | Warum |
|---|---|
| Name und Geburtsdatum (Privatperson) oder Firmenname, Organisationsnummer und Kontaktperson (Unternehmen), Telefonnummer, E-Mail-Adresse, Anschrift und Notizen | Die Kundenbeziehung und der Verkauf. Die Personennummer wird nicht erfasst |
| Der Verkauf: Produkt, Preis, Vertragslaufzeit, Widerrufsfrist und die Bedingungen, wie sie zum Zeitpunkt des Verkaufs waren, Status und Verlauf | Dokumentieren, was Ihnen angeboten wurde und was Sie angenommen haben |
| Aufnahme des Gesprächs, die Transkription, die KI-Prüfung und Notizen | Dokumentieren, was tatsächlich gesagt wurde. Die Aufnahme enthält Ihre Stimme |
| Ihre Bestätigung, falls das Callcenter sie nutzt: das Dokument, das Sie gesehen haben, Methode (BankID oder Vipps), der Name aus BankID oder Vipps, die Mobilnummer bei Vipps, ein Hash der Anmelde-ID, Sicherheitsniveau, Zeitpunkt, IP-Adresse und Browser | Nachweis, dass Sie das Angebot schriftlich angenommen haben. Eine abgeschlossene Bestätigung kann nicht geändert werden |
| Beschwerden: Ihre Beschwerde, Kanal, Datum, Sachbearbeiter, Status und Ergebnis, die KI-Bewertung der Beschwerde anhand des Gesprächs und ein Antwortentwurf | Ihre Beschwerde bearbeiten |

- Zweck und Rechtsgrundlage werden vom Callcenter festgelegt. In der Regel sind dies der Vertrag mit Ihnen (Art. 6 Abs. 1 lit. b DSGVO), das berechtigte Interesse des Callcenters, den Verkauf zu dokumentieren und verteidigen zu können (lit. f), und Pflichten beim Telefonverkauf und bei Beschwerden (lit. c). Das Callcenter ist dafür verantwortlich, Sie darüber zu informieren, dass das Gespräch aufgenommen wird.
- Speicherdauer: Aufnahme, Transkription, KI-Prüfung und Notizen werden automatisch nach 3, 6, 9 oder 12 Monaten gelöscht, nach Wahl des Callcenters. Kunden-, Verkaufs-, Bestätigungs- und Beschwerdedaten werden so lange aufbewahrt, wie das Callcenter sie als Dokumentation benötigt. Das bestimmt das Callcenter.

Nehmen Sie ein Angebot über einen Link an, identifizieren Sie sich mit BankID oder Vipps. Die BankID-Anmeldung wird von Idura vermittelt. BankID und Vipps verarbeiten Daten über Sie in ihren eigenen Diensten und nach ihren eigenen Bedingungen. Die Identifizierung gibt Ihnen kein Benutzerkonto in VeriQall.

### 2.4 Kundenbeziehung und Abrechnung {#fakturering}

Über das Callcenter als Kunden speichern wir Firmenname, Organisationsnummer, Kundennummer, Kontaktperson, Rechnungsadresse und Rechnungs-E-Mail-Adresse, Verträge, Pakete und Module, Verbrauch, Rechnungen, Zahlungen und Gutschriften. Rechnungen werden per E-Mail versandt, und jeder Versand wird protokolliert. Stimmt ein Administrator den AGB und dem Auftragsverarbeitungsvertrag im Namen des Callcenters zu, speichern wir den Namen, den Zeitpunkt, die Versionen, die Sprache und ob die Person mit BankID oder Passkey angemeldet war, als Nachweis des Vertrags.

- Rechtsgrundlage: der Vertrag mit dem Callcenter (Art. 6 Abs. 1 lit. b DSGVO) und das norwegische Buchführungsgesetz (bokføringsloven, lit. c).
- Speicherdauer: Buchhaltungsunterlagen werden für fünf Jahre nach Ende des Geschäftsjahres aufbewahrt, wie es das Buchführungsgesetz verlangt. Übrige Daten über die Kundenbeziehung werden aufbewahrt, solange sie besteht, und danach so lange, wie es nötig ist, um sie abzuwickeln und etwaige Ansprüche zu bearbeiten.

### 2.5 Unsere eigenen Administratoren {#administratorer}

Unsere Administratoren haben ein Benutzerkonto auf dieselbe Weise wie die Benutzer in den Callcentern (Ziffer 2.2, ohne Gespräche und Dashboard-Zahlen). Administrativer Zugriff erfordert eine Anmeldung mit BankID oder Passkey, und alles, was sie callcenterübergreifend tun, wird protokolliert. Rechtsgrundlage: der Arbeits- oder Dienstvertrag (Art. 6 Abs. 1 lit. b DSGVO) und unser berechtigtes Interesse, die Plattform sicher zu betreiben (lit. f).

### 2.6 Sicherheit und Betrieb {#sikkerhet-og-drift}

Um die Plattform zu schützen, verarbeiten wir IP-Adressen und Browserinformationen im Anmeldeprotokoll, in den Protokollen der API und in den Sicherheitsprotokollen beim Hosting-Anbieter. Wiederholte fehlgeschlagene Anmeldungen können dazu führen, dass eine IP-Adresse gesperrt wird. Wir erfassen auch den Verbrauch pro Callcenter, etwa die Anzahl der Gespräche, Audiominuten, KI-Aufrufe und Anmeldungen, um richtig abzurechnen.

- Rechtsgrundlage: unser berechtigtes Interesse an Sicherheit und an einer richtigen Abrechnung (Art. 6 Abs. 1 lit. f DSGVO).
- Speicherdauer: Die Betriebsprotokolle werden automatisch nach 365 Tagen gelöscht. Daten aus begonnenen Anmeldungen werden nach einer Stunde gelöscht.

## 3. Wo die Daten gespeichert werden und wer sie erhält {#leverandorer}

Wir verkaufen keine personenbezogenen Daten und teilen sie nur mit den Anbietern, die wir für die Erbringung des Dienstes benötigen. Die Anbieter verarbeiten die Daten in unserem Auftrag und auf vertraglicher Grundlage.

| Anbieter | Was sie tun | Wo |
|---|---|---|
| Amazon Web Services EMEA SARL (AWS) | Betrieb der gesamten Plattform: Datenbank, Speicherung der Audiodateien, die Anwendung, die Website, E-Mail, Protokolle und Alarme | Die AWS-Region in Stockholm. Alles ist bei der Speicherung und bei der Übertragung verschlüsselt. Die Website wird auch über das Content-Delivery-Netzwerk von AWS ausgeliefert, das vom Standort antwortet, der Ihnen am nächsten ist |
| AWS, Amazon Bedrock | KI-Prüfung, Notizen und Bewertung von Beschwerden mit Claude-Modellen. Die Transkription und die Vorlagen werden an das Modell gesendet, und die Antwort wird bei uns gespeichert. Das Modell wird nicht mit den Daten trainiert | Von Stockholm aus mit den EU-Inferenzprofilen, sodass die Verarbeitung nur in AWS-Regionen in der EU erfolgt |
| Soniox | Sprache zu Text. Das Audio wird an den Dienst von Soniox in der EU gesendet, und Audio und Text werden bei Soniox gelöscht, sobald der Text abgerufen ist | EU |
| Idura | Vermittelt Anmeldung und Identifizierung mit BankID. Wir erhalten den Namen und eine Kennung, nicht die Personennummer | EU/EWR |
| Vipps MobilePay AS | Anmeldung und Identifizierung mit Vipps. Wir erhalten den Namen, die bestätigte Mobilnummer und eine Kennung | Norwegen |

Die Daten werden in der EU/im EWR gespeichert. Sollte ein Anbieter personenbezogene Daten in ein Land außerhalb der EU/des EWR übermitteln, geschieht dies nur auf einer gültigen Übermittlungsgrundlage nach Kapitel V DSGVO, zum Beispiel den Standardvertragsklauseln der EU, und wir aktualisieren diese Erklärung.

Wir geben Daten an Behörden nur heraus, wenn das Gesetz es verlangt.

## 4. Cookies und lokale Speicherung {#informasjonskapsler}

VeriQall verwendet nur Cookies und lokale Speicherung, die nötig sind, damit der Dienst funktioniert, oder die eine Auswahl speichern, die Sie selbst getroffen haben. Es gibt keine Analyse-, Tracking- oder Marketing-Cookies, und niemand sonst setzt Cookies auf unseren Seiten. Solche Cookies erfordern nach § 3-15 des norwegischen Gesetzes über elektronische Kommunikation (ekomloven) keine Einwilligung, wir informieren aber hier über sie.

| Cookie | Zweck | Lebensdauer |
|---|---|---|
| vq_session | Hält Sie angemeldet. Enthält eine zufällige Sitzungs-ID, und nur ein Hash davon wird bei uns gespeichert | Bis Sie sich abmelden, höchstens 14 Stunden |
| vq_login | Bindet die Anmeldung an den Browser, der sie gestartet hat, damit niemand Sie mit einem selbst erstellten Link anmelden kann | 15 Minuten |
| vq_confirm | Bindet die Bestätigung eines Angebots an den Browser, der es geöffnet hat | 15 Minuten |
| vq_locale | Speichert die Sprache, die Sie gewählt haben | 1 Jahr |

Die Cookies für Anmeldung und Bestätigung werden von der API auf api.veriqall.no gesetzt und können nicht von Skripten auf der Seite gelesen werden. Keines der Cookies enthält Ihren Namen oder andere Angaben, die Sie direkt identifizieren.

| Lokale Speicherung | Zweck |
|---|---|
| veriqall-theme | Das Farbschema, das Sie gewählt haben: System, hell oder dunkel |
| veriqall-dismissed-announcements | Ankündigungen, die Sie geschlossen haben |
| veriqall.periode | Der Zeitraum, den Sie zuletzt im Dashboard gewählt haben |
| veriqall.oversikt.niva | Der Reiter, den Sie zuletzt im Dashboard angesehen haben |
| veriqall.okonomi | Der Unterreiter, den Sie zuletzt unter Finanzen verwendet haben (nur für unsere Administratoren) |
| veriqall.studio.languages | Die Sprachen, die Sie zuletzt für ein Gespräch im Verkaufsstudio gewählt haben |
| veriqall.studio.microphone | Das Mikrofon, das Sie zuletzt im Verkaufsstudio gewählt haben |

Die lokale Speicherung liegt nur in Ihrem Browser und wird nicht an uns gesendet. Sie können sowohl sie als auch die Cookies in den Einstellungen des Browsers löschen, aber ohne vq_session können Sie sich nicht anmelden.

Wenn Sie sich anmelden oder ein Angebot bestätigen, werden Sie zu BankID (über Idura) oder Vipps auf deren eigene Seiten weitergeleitet, und diese können dort nach ihren Bedingungen eigene Cookies setzen. Die Schrift auf unseren Seiten wird von unseren eigenen Servern geladen, sodass kein Schriftanbieter erfährt, dass Sie hier sind.

## 5. KI und automatisierte Bewertungen {#ki}

Die KI-Prüfung vergleicht die Transkription eines Verkaufsgesprächs mit der Produktvorlage und setzt eine Markierung, grün, gelb oder rot, mit Feststellungen, Zitaten und Zeitpunkten. Die KI schreibt auch Notizen, und sie kann eine Beschwerde anhand des Gesprächs bewerten und eine Antwort vorschlagen. Die Ergebnisse sind Hilfsmittel: Die KI trifft keine Entscheidungen über den Kunden oder den Verkäufer, und eine Person im Callcenter bewertet Markierungen und Beschwerden, bevor sie Folgen haben. Es gibt daher keine automatisierten Entscheidungen nach Art. 22 DSGVO. Das Callcenter ist dafür verantwortlich, wie die Ergebnisse verwendet werden.

## 6. Ihre Rechte {#rettigheter}

Sie haben das Recht auf Auskunft über die Daten zu Ihrer Person, auf Berichtigung von Fehlern, auf Löschung, auf Einschränkung der Verarbeitung, auf Widerspruch gegen eine Verarbeitung, die auf berechtigtem Interesse beruht, und darauf, Daten, die Sie selbst bereitgestellt haben, in einem maschinenlesbaren Format zu erhalten. Für die Rechte gelten Ausnahmen, zum Beispiel wenn die Daten als Dokumentation eines Verkaufs oder nach dem Buchführungsgesetz aufbewahrt werden müssen.

- Betrifft es die Website, das Kontaktformular oder die Kundenbeziehung zu {{company}}, kontaktieren Sie uns unter {{email}}. Wir antworten innerhalb eines Monats.
- Betrifft es Daten, die ein Callcenter über Sie als Kunden oder Beschäftigten erfasst hat, wenden Sie sich an das Callcenter. Wir helfen dem Callcenter, die Daten zu finden.

Sie können sich bei der norwegischen Datenschutzbehörde (Datatilsynet, [datatilsynet.no](https://www.datatilsynet.no)) beschweren, wenn Sie der Ansicht sind, dass Ihre Daten rechtswidrig verarbeitet werden. Wir würden es begrüßen, wenn Sie sich zuerst an uns wenden, damit wir es richtigstellen können.

## 7. Sicherheit {#sikkerhet}

- Alles ist bei der Speicherung verschlüsselt, mit eigenen Schlüsseln pro Umgebung, und bei der Übertragung. Die Datenbank und der Speicher akzeptieren nur verschlüsselte Verbindungen.
- Jedes Callcenter sieht nur seine eigenen Daten. Die Trennung wird in der Datenbank durchgesetzt, nicht nur in der Anwendung.
- Keine Passwörter: Anmeldung mit Vipps, BankID oder Passkey. Administrativer Zugriff erfordert BankID oder Passkey.
- Audiodateien sind nur über kurzlebige, signierte Links erreichbar.
- Alle Änderungen werden in ein Revisionsprotokoll geschrieben, das nicht geändert werden kann, und jede Anzeige und Wiedergabe von Aufnahmen und Transkriptionen wird protokolliert.
- Die Bestätigung des Kunden wird mit einer kryptografischen Prüfsumme des Dokuments gespeichert und kann nicht geändert werden, sobald sie abgeschlossen ist.
- Die Datenbank wird fortlaufend gesichert, und alle Aktionen im Cloud-Konto werden in einem gesperrten Protokoll aufgezeichnet.
- Bei einer Verletzung des Schutzes personenbezogener Daten benachrichtigen wir betroffene Callcenter unverzüglich und spätestens innerhalb von 48 Stunden, und die Datenschutzbehörde innerhalb von 72 Stunden, wenn das Gesetz es verlangt.

## 8. Änderungen {#endringer}

Wir aktualisieren die Erklärung, wenn sich der Dienst oder die Anbieter ändern. Das Datum oben zeigt, wann sie zuletzt geändert wurde. Über wesentliche Änderungen informieren wir die Callcenter im Voraus.

## 9. Kontakt {#kontakt}

- {{company}}, Organisationsnummer {{orgNumber}}
- Anschrift: {{address}}
- E-Mail: {{email}}
- Oder nutzen Sie das [Kontaktformular](/#kontakt).
`,
};

export default privacy;
