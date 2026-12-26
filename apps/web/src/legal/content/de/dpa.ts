import type { LegalText } from "../../documents";

// The data processing agreement in German, translated from the Norwegian source (src/legal/documents.ts).
const dpa: LegalText = {
  title: "Auftragsverarbeitungsvertrag",
  description:
    "Der Vertrag nach Art. 28 DSGVO zwischen dem Callcenter und Hi4 Solutions AS für VeriQall, mit Verarbeitung, Unterauftragsverarbeitern und Sicherheitsmaßnahmen.",
  body: `
Dieser Auftragsverarbeitungsvertrag („Vertrag“) gilt zwischen dem Unternehmen, das VeriQall nutzt („Callcenter“), als Verantwortlichem und {{company}}, Organisationsnummer {{orgNumber}} („Hi4“), als Auftragsverarbeiter. Der Vertrag ist Teil der [Allgemeinen Geschäftsbedingungen für VeriQall](/vilkar) („Hauptvertrag“) und wird zusammen mit ihnen geschlossen. Er erfüllt die Anforderungen des Art. 28 Abs. 3 DSGVO.

## 1. Hintergrund und Zweck {#bakgrunn}

1.1 Im Rahmen des Hauptvertrags verarbeitet Hi4 personenbezogene Daten im Auftrag des Callcenters.

1.2 Der Vertrag regelt diese Verarbeitung und soll sicherstellen, dass sie im Einklang mit dem norwegischen Datenschutzgesetz (personopplysningsloven) und der Verordnung (EU) 2016/679 („DSGVO“) erfolgt.

1.3 Bei Widersprüchen geht der Vertrag in Fragen der Verarbeitung personenbezogener Daten dem Hauptvertrag vor.

## 2. Begriffsbestimmungen {#definisjoner}

Die Begriffe „personenbezogene Daten“, „Verarbeitung“, „Verantwortlicher“, „Auftragsverarbeiter“, „betroffene Person“, „Verletzung des Schutzes personenbezogener Daten“ und „Aufsichtsbehörde“ haben dieselbe Bedeutung wie in Art. 4 DSGVO. „Unterauftragsverarbeiter“ ist ein Auftragsverarbeiter, den Hi4 einsetzt, um personenbezogene Daten im Auftrag des Callcenters zu verarbeiten.

## 3. Gegenstand, Dauer, Art und Zweck der Verarbeitung {#gjenstand}

3.1 Gegenstand, Art und Zweck der Verarbeitung, die Kategorien betroffener Personen und die Kategorien personenbezogener Daten sind in Anlage A aufgeführt.

3.2 Die Verarbeitung dauert so lange, wie der Hauptvertrag läuft, und danach, bis die personenbezogenen Daten nach Ziffer 13 gelöscht oder herausgegeben sind.

## 4. Verantwortung und Weisungen des Callcenters {#instrukser}

4.1 Das Callcenter ist Verantwortlicher und entscheidet über den Zweck der Verarbeitung und die Mittel, die eingesetzt werden. Das Callcenter ist dafür verantwortlich, dass es eine Rechtsgrundlage für die Verarbeitung gibt, auch für die Aufnahme von Gesprächen mit Kunden und Beschäftigten, und dafür, dass die betroffenen Personen Informationen nach Art. 13 und 14 DSGVO erhalten. Die Information des Kunden darüber, dass das Gespräch aufgenommen wird, und eine etwaige Einwilligung liegen in der Verantwortung des Callcenters und erfolgen außerhalb von VeriQall.

4.2 Das Callcenter ist dafür verantwortlich, dass die Aufnahme und die KI-Bewertung der Gespräche der Beschäftigten nach den Vorschriften des norwegischen Arbeitsumweltgesetzes (arbeidsmiljøloven) über Kontrollmaßnahmen geprüft und durchgeführt werden, unter Erörterung mit den Beschäftigten und deren Unterrichtung.

4.3 Die Weisungen des Callcenters ergeben sich aus diesem Vertrag, dem Hauptvertrag und Anlage A und werden im Übrigen durch die Nutzung der Funktionen in VeriQall erteilt, zum Beispiel durch die Wahl der Speicherdauer, der Module, der Rollen und der Personen, die Zugriff erhalten. Andere Weisungen werden schriftlich an {{email}} erteilt.

4.4 Hi4 muss das Callcenter sofort informieren, wenn Hi4 der Auffassung ist, dass eine Weisung gegen die DSGVO oder andere Datenschutzvorschriften verstößt. Hi4 kann dann mit der Ausführung der Weisung warten, bis sie bestätigt oder geändert wurde.

## 5. Pflichten von Hi4 {#plikter}

5.1 Hi4 darf die personenbezogenen Daten nur nach dokumentierten Weisungen des Callcenters verarbeiten, auch in Bezug auf die Übermittlung in ein Drittland oder an eine internationale Organisation, sofern Hi4 nicht gesetzlich dazu verpflichtet ist. In einem solchen Fall muss Hi4 das Callcenter vor der Verarbeitung informieren, sofern das Gesetz dies nicht wegen wichtiger öffentlicher Interessen verbietet.

5.2 Hi4 darf die personenbezogenen Daten nicht für eigene Zwecke verarbeiten. Hi4 darf jedoch Angaben über den Verbrauch, etwa die Anzahl der Gespräche, Audiominuten, KI-Aufrufe, Anmeldungen und Kosten pro Callcenter, für die Abrechnung und Betriebsdaten zur Sicherung und Verbesserung der Plattform verwenden. Dies tut Hi4 als eigenständiger Verantwortlicher nach der [Datenschutzerklärung](/personvern), und es umfasst nicht den Inhalt von Gesprächen, Transkriptionen, KI-Prüfungen oder Kundenregistern.

5.3 Hi4 darf personenbezogene Daten des Callcenters nicht zum Trainieren von KI-Modellen verwenden und muss dafür sorgen, dass die Unterauftragsverarbeiter dies ebenfalls nicht tun.

5.4 Hi4 muss dafür sorgen, dass diejenigen, die Zugriff auf die personenbezogenen Daten haben, einer Verschwiegenheitspflicht unterliegen und dass sie nur insoweit Zugriff erhalten, wie es zur Erfüllung des Hauptvertrags nötig ist. Die Administratoren von Hi4 haben nur über eine Anmeldung mit BankID oder Passkey Zugriff, und alles, was sie callcenterübergreifend tun, wird protokolliert.

5.5 Hi4 muss ein Verzeichnis von Verarbeitungstätigkeiten nach Art. 30 Abs. 2 DSGVO führen.

5.6 Hi4 muss das Callcenter bei der Erfüllung der Pflichten nach Art. 32 bis 36 DSGVO unterstützen, soweit dies nach der Art der Verarbeitung und den Hi4 zur Verfügung stehenden Informationen möglich ist (Ziffern 7, 9 und 10).

## 6. Vertraulichkeit {#konfidensialitet}

6.1 Hi4 muss die personenbezogenen Daten vertraulich behandeln und darf sie nur denjenigen zugänglich machen, die Zugriff benötigen, um den Hauptvertrag zu erfüllen, oder die das Callcenter schriftlich genehmigt hat.

6.2 Die Verschwiegenheitspflicht gilt auch nach Beendigung dieses Vertrags.

## 7. Sicherheit {#sikkerhet}

7.1 Hi4 muss nach Art. 32 DSGVO technische und organisatorische Maßnahmen treffen, die ein dem Risiko angemessenes Schutzniveau gewährleisten. Dazu gehören unter anderem Verschlüsselung, die Fähigkeit, die Vertraulichkeit, Integrität, Verfügbarkeit und Belastbarkeit auf Dauer sicherzustellen, die Fähigkeit, die Verfügbarkeit nach einem Zwischenfall wiederherzustellen, und das regelmäßige Testen und Bewerten der Maßnahmen.

7.2 Die Maßnahmen sind in Anlage C beschrieben. Hi4 kann sie entsprechend der technischen Entwicklung und der Bedrohungslage aktualisieren, jedoch nicht so, dass das Schutzniveau sinkt.

7.3 Hi4 muss dafür sorgen, dass die eigenen Beschäftigten und Auftragnehmer nur den Zugriff haben, der nötig ist, nach dem Prinzip der geringsten Privilegien.

## 8. Unterstützung bei den Rechten der betroffenen Personen {#rettigheter}

8.1 Hi4 muss das Callcenter, soweit möglich und durch geeignete technische und organisatorische Maßnahmen, dabei unterstützen, Anträge betroffener Personen zu beantworten, die ihre Rechte nach Kapitel III DSGVO ausüben: Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch.

8.2 Das Callcenter kann die meisten Daten in VeriQall selbst finden, anzeigen, exportieren und berichtigen. Hi4 hilft bei dem, was das Callcenter nicht selbst tun kann, zum Beispiel ein einzelnes Gespräch vor Ablauf der Speicherdauer zu löschen, innerhalb von zehn Arbeitstagen nach einer schriftlichen Anfrage.

8.3 Erhält Hi4 direkt von einer betroffenen Person einen Antrag zur Verarbeitung durch das Callcenter, muss Hi4 ihn sofort an das Callcenter weiterleiten und darf nicht selbst antworten, außer um mitzuteilen, dass der Antrag weitergeleitet wurde.

8.4 Unterstützung, die über den Umfang des Hauptvertrags hinausgeht, kann nach dem jeweils geltenden Stundensatz von Hi4 in Rechnung gestellt werden.

## 9. Unterstützung bei der Datenschutz-Folgenabschätzung {#dpia}

9.1 Hi4 muss dem Callcenter die Informationen zur Verfügung stellen, die für die Datenschutz-Folgenabschätzung (Art. 35 DSGVO) und für etwaige vorherige Konsultationen der Aufsichtsbehörde (Art. 36 DSGVO) benötigt werden, unter anderem Beschreibungen der Verarbeitung, des Datenflusses, der Unterauftragsverarbeiter und der Sicherheitsmaßnahmen.

9.2 Die Parteien sind sich einig, dass die Verarbeitung in VeriQall mit der Aufnahme und Transkription von Gesprächen und der KI-Bewertung der Gespräche der Beschäftigten von einer Art ist, die nahelegt, dass das Callcenter vor der Inbetriebnahme der Plattform eine Datenschutz-Folgenabschätzung durchführen sollte. Hi4 stellt dem Callcenter seine eigene Bewertung der Plattform als Grundlage zur Verfügung.

## 10. Verletzung des Schutzes personenbezogener Daten {#brudd}

10.1 Hi4 muss dem Callcenter eine Verletzung des Schutzes personenbezogener Daten, die personenbezogene Daten betrifft, die Hi4 im Auftrag des Callcenters verarbeitet, unverzüglich und spätestens innerhalb von 48 Stunden melden, nachdem Hi4 davon Kenntnis erlangt hat.

10.2 Die Meldung muss, soweit bekannt, die Verletzung, die Kategorien und die ungefähre Zahl der betroffenen Personen und personenbezogenen Daten, die wahrscheinlichen Folgen und die Maßnahmen, die Hi4 ergriffen hat oder vorschlägt, beschreiben und angeben, wen das Callcenter kontaktieren kann. Was bei der ersten Meldung nicht bekannt ist, wird fortlaufend nachgereicht.

10.3 Hi4 muss das Callcenter dabei unterstützen, die Verletzung an die norwegische Datenschutzbehörde (Datatilsynet) nach Art. 33 DSGVO und an die betroffenen Personen nach Art. 34 DSGVO zu melden. Das Callcenter ist dafür verantwortlich, die Meldungen zu übermitteln.

10.4 Hi4 muss alle Verletzungen mit Fakten, Auswirkungen und Maßnahmen dokumentieren und die Dokumentation dem Callcenter zugänglich machen.

10.5 Hi4 darf sich ohne vorherige Zustimmung des Callcenters nicht öffentlich zu einer Verletzung äußern, die das Callcenter betrifft, sofern das Gesetz dies nicht verlangt.

## 11. Unterauftragsverarbeiter {#underdatabehandlere}

11.1 Das Callcenter erteilt Hi4 eine allgemeine vorherige Genehmigung, Unterauftragsverarbeiter einzusetzen. Die derzeit eingesetzten Unterauftragsverarbeiter sind in Anlage B aufgeführt.

11.2 Hi4 muss das Callcenter mindestens 30 Tage, bevor die Änderung wirksam wird, schriftlich über geplante Änderungen informieren, etwa einen neuen oder einen anderen Unterauftragsverarbeiter. Das Callcenter kann innerhalb der Frist aus sachlichen Gründen Einspruch erheben. Einigen sich die Parteien nicht, kann das Callcenter den Hauptvertrag mit Wirkung zum Zeitpunkt der Änderung kündigen und das zurückerhalten, was für die Zeit danach bezahlt wurde.

11.3 Hi4 muss jedem Unterauftragsverarbeiter durch eine schriftliche Vereinbarung dieselben Datenschutzpflichten auferlegen, die sich aus diesem Vertrag ergeben, und insbesondere sicherstellen, dass der Unterauftragsverarbeiter geeignete technische und organisatorische Maßnahmen trifft.

11.4 Hi4 haftet gegenüber dem Callcenter in vollem Umfang dafür, dass die Unterauftragsverarbeiter ihre Pflichten erfüllen.

11.5 Hi4 muss dem Callcenter auf Anfrage eine Kopie der Datenschutzbestimmungen in den Verträgen mit den Unterauftragsverarbeitern zur Verfügung stellen. Geschäftliche Bedingungen können geschwärzt werden.

## 12. Übermittlung in Drittländer {#tredjeland}

12.1 Die personenbezogenen Daten werden in der EU/im EWR gespeichert und verarbeitet. Hi4 darf personenbezogene Daten nur auf dokumentierte Weisung des Callcenters und nur auf einer gültigen Übermittlungsgrundlage nach Kapitel V DSGVO in Länder außerhalb der EU/des EWR übermitteln oder Zugriff aus solchen Ländern gewähren.

12.2 Ist ein Unterauftragsverarbeiter außerhalb der EU/des EWR niedergelassen oder gewährt er Zugriff aus einem Drittland, muss dies zusammen mit der Übermittlungsgrundlage in Anlage B angegeben sein.

## 13. Löschung und Herausgabe {#sletting}

13.1 Gesprächsaufnahmen, Transkriptionen, KI-Prüfungen und Notizen werden automatisch gelöscht, wenn die vom Callcenter gewählte Speicherdauer (3, 6, 9 oder 12 Monate) abgelaufen ist. Abgelaufene Daten werden sofort ausgeblendet und von der Plattform gelöscht. Der Speicher für Audiodateien hat zusätzlich eine Regel, die alles nach 400 Tagen löscht.

13.2 Bei Beendigung des Hauptvertrags muss Hi4 nach Wahl des Callcenters alle personenbezogenen Daten, die im Auftrag des Callcenters verarbeitet werden, löschen oder herausgeben und vorhandene Kopien löschen, sofern das Gesetz nicht verlangt, dass die Daten gespeichert werden. Die Herausgabe erfolgt in einem gängigen, maschinenlesbaren Format, zum Beispiel CSV oder JSON, und die Audiodateien so, wie sie gespeichert sind.

13.3 Die Löschung muss innerhalb von 90 Tagen nach der Beendigung abgeschlossen sein. Sicherungskopien werden automatisch gelöscht, wenn ihre Laufzeit abgelaufen ist, spätestens nach 35 Tagen, und die Daten darin werden in der Zwischenzeit nicht verwendet.

13.4 Das Revisionsprotokoll und das Zugriffsprotokoll können nicht geändert oder gelöscht werden, solange die Plattform in Betrieb ist. Bei Beendigung werden sie zusammen mit den übrigen Daten des Callcenters gelöscht, sofern das Callcenter nicht zuvor ihre Herausgabe anfordert.

13.5 Hi4 muss auf Anfrage schriftlich bestätigen, dass die Löschung durchgeführt wurde.

## 14. Überprüfung und Dokumentation {#revisjon}

14.1 Hi4 muss dem Callcenter alle Informationen zur Verfügung stellen, die erforderlich sind, um nachzuweisen, dass die Pflichten aus Art. 28 DSGVO erfüllt sind.

14.2 Das Callcenter oder ein vom Callcenter beauftragter unabhängiger Prüfer, der einer Verschwiegenheitspflicht unterliegt, kann die Verarbeitung durch Hi4 überprüfen, auch durch Inspektionen, höchstens einmal im Jahr, mit einer schriftlichen Ankündigung von mindestens 30 Tagen, während der üblichen Arbeitszeit und ohne unnötige Störung des Betriebs von Hi4. Bei Verdacht auf einen Verstoß kann eine Überprüfung mit kürzerer Ankündigung verlangt werden.

14.3 Hi4 kann die Überprüfungspflicht durch die Vorlage aktueller Dokumentation erfüllen, etwa Beschreibungen der Architektur und der Sicherheitsmaßnahmen, Protokolle sowie relevante Berichte und Zertifizierungen der Unterauftragsverarbeiter, zum Beispiel die Prüfberichte von AWS, soweit dies ausreicht, um nachzuweisen, dass die Pflichten erfüllt sind.

14.4 Jede Partei trägt ihre eigenen Kosten der Überprüfung. Deckt die Überprüfung wesentliche Verstöße seitens Hi4 auf, trägt Hi4 die angemessenen Kosten des Callcenters.

## 15. Haftung {#ansvar}

15.1 Die Haftung der Parteien ergibt sich aus Art. 82 DSGVO und Ziffer 13 des Hauptvertrags.

15.2 Jede Partei haftet für Geldbußen, die die Aufsichtsbehörde gegen sie wegen ihrer eigenen Verstöße verhängt.

## 16. Laufzeit und Beendigung {#varighet}

16.1 Der Vertrag gilt, solange Hi4 personenbezogene Daten im Auftrag des Callcenters verarbeitet.

16.2 Bei einem wesentlichen Verstoß gegen diesen Vertrag kann die andere Partei den Hauptvertrag mit sofortiger Wirkung außerordentlich kündigen, wenn der Verstoß nicht innerhalb von 30 Tagen nach schriftlicher Mitteilung behoben wurde.

16.3 Die Ziffern 6 (Vertraulichkeit), 13 (Löschung und Herausgabe) und 15 (Haftung) gelten auch nach der Beendigung.

## 17. Änderungen {#endringer}

Hi4 kann diesen Vertrag mit einer Ankündigung nach Ziffer 16 des Hauptvertrags ändern. Anlage B wird nach Ziffer 11 geändert und Anlage C nach Ziffer 7.2.

## 18. Rechtswahl und Gerichtsstand {#lovvalg}

Der Vertrag unterliegt norwegischem Recht. Für Streitigkeiten ist zunächst eine Lösung durch Verhandlungen anzustreben. Gelingt dies nicht, wird die Streitigkeit von den ordentlichen Gerichten entschieden; vereinbarter Gerichtsstand ist der allgemeine Gerichtsstand von Hi4.

---

## Anlage A: Die Verarbeitung {#vedlegg-a}

### A.1 Gegenstand

Hi4 liefert und betreibt VeriQall, einen Cloud-Dienst, in dem das Callcenter Verkaufsgespräche aufnimmt, transkribiert und prüft, Kunden und Verkäufe erfasst, die Kunden Käufe bestätigen lässt, Beschwerden bearbeitet und die Verkäufer betreut.

### A.2 Art der Verarbeitung

Erhebung (Aufnahme im Browser und Erfassung in Formularen), Speicherung, Strukturierung, Transkription (Sprache zu Text), automatische Analyse mit KI anhand der Produktvorlage des Callcenters, Notizen, Bewertung von Beschwerden anhand des Gesprächs und Antwortentwürfe, Anzeige und Wiedergabe für Benutzer mit Zugriff, Zusammenstellung von Zahlen (Dashboard), Versand von Bestätigungslinks und E-Mails, Protokollierung und Löschung.

### A.3 Zweck

Die Verarbeitung erfolgt nur für die Zwecke, die das Callcenter durch die Nutzung der Plattform bestimmt:

1. dokumentieren, was in jedem Verkaufsgespräch gesagt, angeboten und angenommen wurde,
2. prüfen, ob das Gespräch der Produktvorlage folgt (Preis, Bedingungen, Pflichtpunkte, genehmigte und verbotene Formulierungen),
3. die schriftliche Bestätigung des Angebots durch den Kunden einholen und dokumentieren (Zusatzmodul),
4. Beschwerden von Kunden mit gesammelter Dokumentation bearbeiten,
5. die Verkäufer betreuen und anleiten (Dashboard und Feedback),
6. Benutzer, Rollen und Zugriff im Callcenter verwalten.

### A.4 Kategorien betroffener Personen

| Kategorie | Beschreibung |
|---|---|
| Kunden und potenzielle Kunden des Callcenters | Privatpersonen und Kontaktpersonen in Unternehmen, die das Callcenter anruft oder an die es verkauft, und gegebenenfalls deren Vertreter, die am Gespräch teilnehmen |
| Beschäftigte und Auftragnehmer des Callcenters | Verkäufer, Führungskräfte, Compliance- und Beschwerdebearbeiter und Administratoren mit Benutzerkonto |
| Andere Personen, die in einem Gespräch genannt werden | Dritte, die in einem Gespräch, das aufgenommen wird, erwähnt werden oder daran teilnehmen |
| Personen, die versuchen, ein Angebot anzunehmen | Wer sich über einen Bestätigungslink mit BankID oder Vipps identifiziert, auch wenn es nicht der Käufer ist. Dann wird der Name nicht gespeichert, nur dass der Versuch stattgefunden hat |

### A.5 Kategorien personenbezogener Daten

| Betroffene Personen | Daten |
|---|---|
| Kunden | Name und Geburtsdatum (Privatpersonen), Firmenname, Organisationsnummer und Kontaktperson (Unternehmen), Telefonnummer, E-Mail-Adresse, Anschrift und Notizen. Verkäufe mit Produkt, Preis, Vertragslaufzeit, Widerrufsfrist, Bedingungen, Status und Verlauf. Audioaufnahme des Gesprächs (Stimme), Transkription mit Unterscheidung der Sprecher und Zeitpunkten, KI-Prüfung mit Feststellungen, Zitaten und Markierungen sowie Notizen. Bei Bestätigung: das Dokument, das der Kunde gesehen hat, Methode, Name aus BankID oder Vipps, bestätigte Mobilnummer (Vipps), ein Hash der Anmelde-ID, Sicherheitsniveau, Zeitpunkt, IP-Adresse und Browser. Beschwerden mit dem Beschwerdetext, Status, Ergebnis, der KI-Bewertung der Beschwerde anhand des Gesprächs und Antwortentwürfen. Personennummern werden nicht erfasst |
| Beschäftigte | Name, Mobilnummer, E-Mail-Adresse, Status, Team, Rolle und Berechtigungen. Anmeldemethoden (Anbieter und Kennung), Passkeys (öffentlicher Schlüssel), Anmeldungen und Sitzungen (Zeitpunkt, IP-Adresse, Browser und Sicherheitsniveau). Audioaufnahmen der eigenen Gespräche (Stimme), Transkription, KI-Prüfung, Notizen und Zusatzinformationen. Zahlen zur Arbeit: Gespräche, Verkäufe, Bestätigungen, Markierungen und Entwicklung. Feedback von der Führungskraft. Revisionsprotokoll und Zugriffsprotokoll über eigene Handlungen. Sprachwahl |

Ein Gespräch kann alles enthalten, was der Kunde und der Verkäufer sagen. Das Callcenter muss die Verkäufer anweisen, im Gespräch weder nach Personennummern, Zahlungskartennummern oder besonderen Kategorien personenbezogener Daten (Art. 9 DSGVO) zu fragen noch diese zu wiederholen, weil dies transkribiert und gespeichert wird. Die Plattform ist nicht dafür ausgelegt, besondere Kategorien personenbezogener Daten zu verarbeiten.

### A.6 Speicherdauer

Die Speicherdauer wird vom Callcenter bestimmt. Aufnahme, Transkription, KI-Prüfung, Notizen und KI-Bewertungen von Beschwerden anhand des Gesprächs werden automatisch nach 3, 6, 9 oder 12 Monaten gelöscht (pro Callcenter gewählt, standardmäßig 12). Ein Gespräch, das der Verkäufer verwirft, wird sofort gelöscht, ohne Analyse. Kunden-, Verkaufs-, Bestätigungs- und Beschwerdedaten sowie Feedback werden aufbewahrt, bis das Callcenter sie löscht oder der Hauptvertrag endet. Die Verknüpfung eines Feedbacks mit einem Gespräch wird entfernt, wenn das Gespräch gelöscht wird.

## Anlage B: Unterauftragsverarbeiter {#vedlegg-b}

Hi4 kündigt Änderungen mindestens 30 Tage im Voraus an (Ziffer 11).

| Unterauftragsverarbeiter | Verarbeitung | Ort | Übermittlungsgrundlage |
|---|---|---|---|
| Amazon Web Services EMEA SARL, Luxemburg | Betrieb der Plattform: Datenbank (Amazon RDS for PostgreSQL), Audiodateien (Amazon S3), die Anwendung (AWS Lambda und API Gateway), die Website (AWS Amplify Hosting), Schlüssel (KMS), Geheimnisse, Protokolle und Alarme (CloudWatch und CloudTrail), KI-Prüfung, Notizen und Bewertung von Beschwerden (Amazon Bedrock mit Claude-Modellen) und E-Mail (Amazon SES) | Die AWS-Region in Stockholm. Bedrock kann über die EU-Inferenzprofile in anderen AWS-Regionen in der EU verarbeiten | Für die Verarbeitung in der EU nicht erforderlich. Für einen etwaigen Zugriff aus Ländern außerhalb der EU/des EWR gelten die Auftragsverarbeitungsbedingungen von AWS mit den Standardvertragsklauseln der EU |
| Soniox | Sprache zu Text. Die Audiodateien (ganze Aufnahmen oder Teile von 15 Sekunden) werden an den Dienst von Soniox in der EU gesendet. Der Text wird zurückgeholt, und Audio und Text werden bei Soniox sofort gelöscht | EU | Standardvertragsklauseln der EU, falls Soniox Zugriff aus einem Land außerhalb der EU/des EWR gewährt |
| Idura | Anmeldung und Identifizierung mit BankID. Hi4 erhält den Namen und eine Kennung, nicht die Personennummer | EU/EWR | Nicht erforderlich |
| Vipps MobilePay AS | Anmeldung und Identifizierung mit Vipps Logg inn. Hi4 erhält den Namen, die bestätigte Mobilnummer und eine Kennung | Norwegen | Nicht erforderlich |

Soniox und Amazon Bedrock erhalten nur das, was für die Aufgabe nötig ist: Soniox erhält das Audio und Sprachhinweise, und Bedrock erhält die Transkription, die Produktvorlage, die Notizvorlagen und, bei der Bearbeitung von Beschwerden, den Beschwerdetext. Keiner von beiden erhält das Kundenregister.

## Anlage C: Technische und organisatorische Maßnahmen {#vedlegg-c}

### C.1 Verschlüsselung und Netzwerk

- Die gesamte Speicherung ist mit einem kundenverwalteten Schlüssel (KMS) pro Umgebung verschlüsselt: die Datenbank, die Audiodateien, die Protokolle und die Geheimnisse.
- Der gesamte Datenverkehr ist mit TLS verschlüsselt. Die Datenbank weist unverschlüsselte Verbindungen ab, und der Speicher für Audiodateien weist Datenverkehr ohne TLS und unverschlüsselte Uploads ab.
- Die Datenbank und die Anwendung laufen in einem privaten Netzwerk ohne direkten Zugriff aus dem Internet. Ausgehender Datenverkehr zu den Anbietern läuft über NAT.
- Die Testumgebung und die Produktion sind getrennt, mit eigenen Schlüsseln und Geheimnissen. Geheimnisse liegen in AWS Secrets Manager, nie im Quellcode.
- Die Website und die API senden Sicherheitsheader (HSTS, CSP mit frame-ancestors 'none', Referrer-Policy: no-referrer, nosniff und Permissions-Policy), und die Seiten hinter der Anmeldung werden von Suchmaschinen ferngehalten.

### C.2 Trennung zwischen Callcentern

- Alle Callcenter-Daten haben eine Organisations-ID, und der Zugriff wird mit Sicherheit auf Zeilenebene in PostgreSQL durchgesetzt, als zusätzliche Sperre hinter der Anwendung. Die Anwendung verbindet sich mit der Datenbank über eine Rolle, die der Sicherheit auf Zeilenebene unterliegt, und setzt in jeder Transaktion das aktive Callcenter und den Benutzer. Ein Benutzer erhält nur Zugriff auf ein Callcenter, in dem er aktives Mitglied ist.
- Die Anmeldung verwendet eine eigene, enger gefasste Datenbankrolle, die nur die Anmeldetabellen erreicht, und die Hintergrundjobs eine eigene Rolle mit Zugriff nur auf das, was sie benötigen.
- Callcenterübergreifender Zugriff ist den Administratoren von Hi4 vorbehalten, erfordert BankID oder Passkey und wird protokolliert.

### C.3 Zugriffskontrolle

- Keine Passwörter. Anmeldung mit Vipps Logg inn oder BankID über Idura (OpenID Connect mit PKCE, Einmal-State und Nonce) oder mit einem Passkey, der in einer BankID-Sitzung hinzugefügt wurde. Benutzer werden nur nach Einladung durch einen Administrator angelegt, und es gibt keine Selbstregistrierung.
- Die Berechtigungen sind ein fester Katalog im Code, und Rollen sind Daten pro Callcenter. Niemand kann eine Berechtigung vergeben, die er nicht selbst hat, oder einen Benutzer oder eine Rolle mit stärkeren Berechtigungen als den eigenen ändern. Verkäufer sehen nur ihre eigenen Gespräche und Verkäufe, Führungskräfte ihr Team, und Compliance und Administratoren das ganze Callcenter.
- Administrative Berechtigungen (Benutzer, Rollen, alle Gespräche, Revisions- und Zugriffsprotokoll, Rechnungen) gelten nur in einer Sitzung, die mit BankID oder Passkey gestartet wurde. Die Anforderung wird in der Datenbank durchgesetzt.
- Sitzungen laufen nach 60 Minuten ohne Aktivität und spätestens nach 14 Stunden ab. Nur ein Hash der Sitzungs-ID wird gespeichert, und Administratoren können einen Benutzer von allen Sitzungen abmelden.
- Die Anmeldung ist an den Browser gebunden, der sie gestartet hat, und die Bestätigung des Kunden an den Browser, der das Angebot geöffnet hat.
- Audiodateien sind nur über kurzlebige, signierte Links erreichbar, und Uploads haben Größenbeschränkungen, die in den Link signiert sind.
- Fehlgeschlagene Anmeldungen werden pro IP-Adresse und Benutzer überwacht, und IP-Adressen können gesperrt werden. Die Anmeldung und das Kontaktformular haben Begrenzungen für die Anzahl der Versuche.
- Personennummern werden nicht abgerufen und nie im Klartext gespeichert. Anmelde-IDs in den Nachweisen der Annahme durch den Kunden werden nur als Hash gespeichert, und dasselbe gilt für Einmalcodes (Einladungen, Bestätigungslinks und Anmeldeversuche).

### C.4 Integrität und Nachvollziehbarkeit

- Alle Änderungen werden von der Datenbank in ein Revisionsprotokoll geschrieben, dem nur Einträge hinzugefügt werden können. Was in den Gesprächen gesagt wird, wird nicht in das Revisionsprotokoll geschrieben, damit es nicht länger als die Speicherdauer erhalten bleibt.
- Jede Anzeige, jede Wiedergabe und jede Suche in Aufnahmen und Transkriptionen wird in ein Zugriffsprotokoll geschrieben, dem nur Einträge hinzugefügt werden können. Das Callcenter kann sehen, wer ein Gespräch geöffnet hat.
- Produktvorlagen werden versioniert. Eine Version, die verwendet wurde, kann nicht geändert werden, und Gespräche und Verkäufe verweisen auf die Version, die galt.
- Die Transkription wird auf dem Server erstellt und kann im Browser nicht geändert werden. Nachweise der Annahme durch den Kunden werden mit einer SHA-256-Prüfsumme des Dokuments gespeichert, das der Kunde gesehen hat, und eine abgeschlossene Bestätigung kann nie geändert werden. Beides wird von der Datenbank durchgesetzt.
- Jedes Gespräch hat eine feste Referenz, die sich nie ändert und nach der bei einer Beschwerde oder Kontrolle gesucht werden kann.
- Drei Ebenen von Revisionsprotokollen: CloudTrail für das gesamte Cloud-Konto (eigener verschlüsselter Speicher, 365 Tage gesperrt und mit Validierung der Protokolldateien), pgAudit in der Datenbank (365 Tage) und das Revisions- und Zugriffsprotokoll in der Anwendung.

### C.5 Verfügbarkeit und Wiederherstellung

- Die Datenbank hat automatische Sicherungskopien mit der Möglichkeit der Wiederherstellung zu einem beliebigen Zeitpunkt. In der Produktion läuft die Datenbank in zwei Rechenzentren (Multi-AZ).
- Aufnahmen werden in Teilen hochgeladen, während das Gespräch läuft, sodass wenig verloren geht, wenn der Browser stoppt.
- Alarme für die Anwendung, die API, die Hintergrundjobs, das Netzwerk und die Datenbank gehen an die Betriebsverantwortlichen von Hi4.
- Die Infrastruktur ist als Code definiert und wird automatisch in Betrieb genommen, ohne manuelle Änderungen in der Produktion. Datenbankänderungen erfolgen nur als versionierte Migrationen.

### C.6 Datenminimierung und Löschung

- Aufnahme, Transkription, KI-Prüfung und Notizen werden automatisch nach der vom Callcenter gewählten Speicherdauer (3 bis 12 Monate) gelöscht. Abgelaufene Gespräche werden sofort ausgeblendet und von einem Hintergrundjob gelöscht. Der Speicher für Audiodateien hat zusätzlich eine Regel, die alles nach 400 Tagen löscht.
- Bei Soniox werden Audio und Text gelöscht, sobald der Text abgerufen ist, und das Audio in den Teilen von 15 Sekunden wird gelöscht, wenn der Teil seinen Text erhalten hat.
- Wenn Tab-Audio geteilt wird, wird das Bild sofort gestoppt, sodass keine Bildschirminhalte aufgenommen werden.
- Die Unterauftragsverarbeiter erhalten nur das, was sie für die Aufgabe benötigen (Anlage B).
- Vorübergehende Anmeldedaten werden nach einer Stunde gelöscht.

### C.7 Organisatorische Maßnahmen

- Die Administratoren von Hi4 haben nur mit BankID oder Passkey Zugriff, und alles, was sie callcenterübergreifend tun, wird protokolliert.
- Änderungen in der Produktion erfordern eine Genehmigung, und die Automatisierung hat keine gespeicherten Cloud-Schlüssel, nur kurzlebigen Zugriff.
- Der Quellcode wird überprüft, bevor er in Betrieb genommen wird, mit automatischen Tests, auch der Zugriffsregeln und der Sicherheit auf Zeilenebene.
- Verletzungen des Schutzes personenbezogener Daten werden dem Callcenter innerhalb von 48 Stunden gemeldet (Ziffer 10).
- Alle mit Zugriff auf die personenbezogenen Daten unterliegen einer Verschwiegenheitspflicht (Ziffer 6).
`,
};

export default dpa;
