import type { LegalText } from "../../documents";

// The terms of service in German, translated from the Norwegian source (src/legal/documents.ts).
const terms: LegalText = {
  title: "Allgemeine Geschäftsbedingungen für VeriQall",
  description:
    "Vertragsbedingungen für Callcenter, die VeriQall nutzen: Dienst, Verantwortung des Kunden, KI, Daten, Preise und Zahlung, Haftungsbeschränkung und Kündigung.",
  body: `
Diese Bedingungen gelten für die Nutzung von VeriQall, einem Dienst von {{company}} („Hi4“), durch Unternehmen, die VeriQall im Rahmen ihrer geschäftlichen Tätigkeit nutzen („Kunde“). VeriQall ist kein Dienst für Verbraucher. Die eigenen Kunden des Kunden, die über VeriQall ein Angebot bestätigen, schließen keinen Vertrag mit Hi4: Der Vertrag über den Kauf besteht zwischen ihnen und dem Kunden.

## 1. Der Vertrag {#avtalen}

1.1 Der Vertrag zwischen Hi4 und dem Kunden besteht aus:

1. dem Angebot, der Bestellung oder einer anderen schriftlichen Vereinbarung über Preis und Umfang („Bestellung“),
2. diesen Bedingungen,
3. dem [Auftragsverarbeitungsvertrag](/databehandleravtale),
4. den Rechnungen, mit den vereinbarten Paketen und Modulen.

1.2 Bei Widersprüchen gelten die Dokumente in der obigen Reihenfolge. Der Auftragsverarbeitungsvertrag geht in Fragen zu personenbezogenen Daten jedoch immer vor.

1.3 Der Vertrag kommt zustande, wenn der Kunde die Bedingungen schriftlich oder elektronisch annimmt oder mit der Nutzung von VeriQall beginnt, nachdem er sie erhalten hat. Wer im Namen des Kunden annimmt, bestätigt, dazu bevollmächtigt zu sein. Der Vertrag läuft, bis er nach Ziffer 15 gekündigt wird.

## 2. Der Dienst {#tjenesten}

2.1 VeriQall ist ein Cloud-Dienst für Callcenter, die am Telefon verkaufen. Der Dienst umfasst unter anderem die Aufnahme von Gesprächen im Browser, die Transkription, die Prüfung des Gesprächs mit KI anhand der Produktvorlagen des Kunden, Notizen, die Kaufbestätigung durch die Kunden des Kunden, Dokumentation, Beschwerdebearbeitung, Dashboard und die Betreuung von Verkäufern. Welche Module der Kunde hat, ergibt sich aus der Bestellung und den Rechnungen.

2.2 Hi4 kann den Dienst weiterentwickeln und ändern. Änderungen, die Funktionen, für die der Kunde bezahlt, wesentlich beeinträchtigen, werden mindestens 30 Tage im Voraus angekündigt, und der Kunde kann den Vertrag dann mit Wirkung zum Zeitpunkt der Änderung kündigen.

2.3 Funktionen, die als Test oder Beta gekennzeichnet sind, werden so bereitgestellt, wie sie sind, und können ohne Ankündigung geändert oder entfernt werden.

2.4 Der Dienst erfordert einen aktuellen Browser, ein Mikrofon oder Zugriff auf Tab-Audio und eine stabile Internetverbindung. Ausstattung, Netz und Telefonsystem liegen in der Verantwortung des Kunden.

## 3. Benutzer und Zugang {#brukere}

3.1 Der Kunde erhält einen Administrator, der die Benutzer einlädt, ihnen Rollen zuweist und den Zugang entfernt, wenn er nicht mehr benötigt wird. Die Benutzer melden sich mit BankID, Vipps oder Passkey an. Die Anmeldung ist persönlich und darf nicht geteilt werden.

3.2 Der Kunde ist für die Nutzung des Dienstes durch die Benutzer wie für seine eigene verantwortlich und dafür, dass nur diejenigen Zugang haben, die ihn haben sollen.

3.3 Der Kunde muss Hi4 bei Verdacht auf unbefugten Zugriff oder Missbrauch sofort benachrichtigen.

3.4 Die Administratoren von Hi4 nutzen den Zugriff auf die Daten des Kunden nur, wenn es nötig ist, um den Dienst zu erbringen, Support zu leisten, Fehler zu beheben oder die Sicherheit zu gewährleisten. Jeder solche Zugriff wird protokolliert.

## 4. Verantwortung des Kunden und zulässige Nutzung {#kundens-ansvar}

4.1 Der Kunde ist dafür verantwortlich, dass die Nutzung von VeriQall rechtmäßig ist, und insbesondere dafür:

- dass es eine Rechtsgrundlage dafür gibt, die Gespräche aufzunehmen, zu transkribieren und zu bewerten, und dass seine Kunden über die Aufnahme informiert werden,
- dass Aufnahme und Bewertung der Gespräche der Beschäftigten nach Kapitel 9 des norwegischen Arbeitsumweltgesetzes (arbeidsmiljøloven) mit den Beschäftigten erörtert und ihnen mitgeteilt worden sind,
- dass der Telefonverkauf dem norwegischen Marketinggesetz (markedsføringsloven), dem norwegischen Gesetz über das Widerrufsrecht (angrerettloven) und anderen Vorschriften entspricht, unter anderem den Regeln über das norwegische Werbesperrregister (Reservasjonsregisteret) und über die schriftliche Bestätigung telefonisch geschlossener Verträge,
- dass Produktvorlagen, Preise und Bedingungen, die in VeriQall eingegeben werden, richtig und rechtmäßig sind,
- dass die Inhalte, die der Kunde eingibt, keine Rechte Dritter verletzen.

4.2 Alles, was in einem Gespräch gesagt wird, wird transkribiert und gespeichert. Der Kunde muss die Verkäufer daher anweisen, im Gespräch weder nach Personennummern, Zahlungskartennummern oder Gesundheitsdaten und anderen besonderen Kategorien personenbezogener Daten zu fragen noch diese zu wiederholen.

4.3 Der Kunde darf nicht:

- versuchen, sich Zugang zu Daten anderer zu verschaffen oder Sicherheitsmaßnahmen zu umgehen,
- ohne schriftliche Vereinbarung mit Hi4 Schwachstellen testen oder den Dienst in ungewöhnlichem Maß belasten,
- den Dienst kopieren, dekompilieren oder nachahmen oder ihn ohne Vereinbarung weiterverkaufen,
- den Dienst für rechtswidrige Zwecke nutzen.

4.4 Hi4 kann den Zugang ganz oder teilweise sperren, wenn die Nutzung ein Sicherheitsrisiko darstellt, rechtswidrig ist oder eine wesentliche Vertragsverletzung darstellt. Hi4 muss den Kunden so bald wie möglich benachrichtigen und den Zugang wieder freigeben, wenn der Grund entfallen ist.

## 5. KI im Dienst {#ki}

5.1 VeriQall verwendet KI-Modelle für Transkription, Prüfung anhand der Produktvorlage, Notizen und Bewertung von Beschwerden. Die Ergebnisse sind Hilfsmittel und können Fehler enthalten, zum Beispiel falsch verstandene Wörter oder falsch bewertete Punkte.

5.2 Der Kunde muss die Ergebnisse von einer Person bewerten lassen, bevor sie als Grundlage für Entscheidungen verwendet werden, die Folgen für Beschäftigte oder Kunden haben, zum Beispiel in einem Beschwerdefall oder in einem Arbeitsverhältnis. Die Ergebnisse sind keine Rechtsberatung.

5.3 Der Kunde ist dafür verantwortlich, wie die Ergebnisse gegenüber den eigenen Beschäftigten und Kunden verwendet werden, und für die Pflichten, die die Vorschriften über künstliche Intelligenz demjenigen auferlegen, der ein KI-System einsetzt.

5.4 Hi4 verwendet die Daten des Kunden nicht zum Trainieren von KI-Modellen und muss dafür sorgen, dass die Anbieter dies ebenfalls nicht tun (Ziffer 5 des Auftragsverarbeitungsvertrags).

## 6. Die Daten des Kunden {#data}

6.1 Dem Kunden gehören die Daten, die der Kunde und die Benutzer in VeriQall eingeben oder aufnehmen („Kundendaten“). Hi4 darf Kundendaten verarbeiten, soweit es für die Erbringung des Dienstes nötig ist, nach dem Auftragsverarbeitungsvertrag.

6.2 Hi4 darf Angaben über Verbrauch und Betrieb, etwa die Anzahl der Gespräche, Audiominuten und Anmeldungen, verwenden, um abzurechnen und den Dienst zu sichern und zu verbessern, sowie in anonymisierter und aggregierter Form für Statistiken. Der Inhalt von Gesprächen, Transkriptionen und Kundenregistern wird hierfür nicht verwendet.

6.3 Aufnahmen, Transkriptionen, KI-Prüfungen und Notizen werden automatisch gelöscht, wenn die für den Kunden gewählte Speicherdauer (3, 6, 9 oder 12 Monate) abgelaufen ist. Hi4 erstellt Sicherungskopien der Datenbank, aber der Dienst ist kein Archiv. Der Kunde ist selbst dafür verantwortlich, das zu sichern, was der Kunde länger aufbewahren muss.

## 7. Datenschutz und Sicherheit {#personvern}

7.1 Wenn Hi4 personenbezogene Daten im Auftrag des Kunden verarbeitet, ist Hi4 Auftragsverarbeiter und der Kunde Verantwortlicher. Der [Auftragsverarbeitungsvertrag](/databehandleravtale) ist Teil des Vertrags.

7.2 Für Daten, die Hi4 als Verantwortlicher verarbeitet, zum Beispiel über Kontaktpersonen, Abrechnung und Sicherheit, gilt die [Datenschutzerklärung](/personvern).

7.3 Hi4 sichert den Dienst mit den Maßnahmen, die in Anlage C des Auftragsverarbeitungsvertrags beschrieben sind.

## 8. Betrieb und Support {#drift}

8.1 Hi4 muss den Dienst in Übereinstimmung mit guter Branchenpraxis erbringen und darauf hinarbeiten, dass er rund um die Uhr verfügbar ist. Der Dienst wird ohne garantierte Verfügbarkeit erbracht, sofern in der Bestellung nichts anderes vereinbart ist.

8.2 Geplante Wartungsarbeiten werden, soweit möglich, außerhalb der üblichen Arbeitszeit durchgeführt und in VeriQall angekündigt, wenn sie für die Benutzer spürbar sein können.

8.3 Support wird an Arbeitstagen (Montag bis Freitag) geleistet, über Nachrichten in VeriQall oder per E-Mail.

8.4 Fehler, für die Hi4 verantwortlich ist, werden unverzüglich behoben. Fehler, die die Aufnahme oder Anmeldung verhindern, werden vorrangig behandelt.

## 9. Preise und Zahlung {#betaling}

9.1 Die Preise ergeben sich aus der Bestellung und sind ohne Mehrwertsteuer angegeben.

9.2 Festpreise werden für jeden Zeitraum im Voraus in Rechnung gestellt, monatlich, sofern nichts anderes vereinbart ist. Preise nach Verbrauch, zum Beispiel pro Bestätigung mit BankID oder Vipps, werden nachträglich in Rechnung gestellt. Eine Rechnungsgebühr wird nur erhoben, wenn sie in der Bestellung vereinbart ist.

9.3 Die Rechnung gewährt Zugang zum Dienst für den Zeitraum, für den sie gilt. Die Zahlungsfrist steht auf der Rechnung. Bei verspäteter Zahlung fallen Verzugszinsen nach dem norwegischen Verzugszinsgesetz (forsinkelsesrenteloven) an. Einwände gegen eine Rechnung müssen bis zur Fälligkeit erhoben werden.

9.4 Ist eine Rechnung fünf Tage nach Fälligkeit nicht bezahlt, kann Hi4 den Zugang zum Dienst sperren, bis die Zahlung erfasst ist. Kundendaten werden nicht gelöscht, weil der Zugang gesperrt ist, aber die Speicherdauer läuft wie gewohnt weiter. Wenn die Zahlung erfasst ist, wird der Zugang wieder freigegeben.

9.5 Hi4 kann die Preise mit einer schriftlichen Ankündigung von mindestens 60 Tagen ändern. Der Kunde kann den Vertrag dann mit Wirkung zum Zeitpunkt der Änderung kündigen.

## 10. Testphase {#provetid}

Hi4 kann dem Kunden eine kostenlose Testphase gewähren. Sie dauert bis zum vereinbarten Datum, und der Zugang wird gesperrt, wenn sie vorbei ist, sofern kein Vertrag über eine kostenpflichtige Nutzung geschlossen wurde. In der Testphase wird der Dienst so bereitgestellt, wie er ist. Wird kein kostenpflichtiger Vertrag geschlossen, werden die Kundendaten wie bei einer Beendigung behandelt (Ziffer 15.3).

## 11. Rechte des geistigen Eigentums {#rettigheter}

11.1 Hi4 hat alle Rechte an VeriQall, unter anderem an der Software, dem Design, der Dokumentation und den Vorlagen, die Hi4 erstellt. Der Kunde erhält ein nicht ausschließliches Recht, den Dienst während der Laufzeit des Vertrags für eigene Zwecke und mit den vereinbarten Modulen zu nutzen.

11.2 Der Kunde hat die Rechte an den Kundendaten sowie an den Produktvorlagen und Notizvorlagen, die der Kunde selbst erstellt.

11.3 Vorschläge und Feedback zum Dienst darf Hi4 frei verwenden.

## 12. Vertraulichkeit {#konfidensialitet}

12.1 Die Parteien müssen Informationen, die sie über das Geschäft der jeweils anderen Partei erhalten und die nicht öffentlich bekannt sind, vertraulich behandeln und nur zur Erfüllung des Vertrags verwenden. Die Pflicht gilt nicht für Informationen, die eine Partei aufgrund eines Gesetzes oder einer behördlichen Anordnung herausgeben muss.

12.2 Die Verschwiegenheitspflicht gilt auch nach Beendigung des Vertrags. Für personenbezogene Daten gilt der Auftragsverarbeitungsvertrag.

## 13. Haftung und Haftungsbeschränkung {#ansvar}

13.1 Eine Partei, die den Vertrag verletzt, haftet für den unmittelbaren Schaden, der der anderen Partei infolge der Verletzung entsteht, innerhalb der Beschränkungen dieser Ziffer.

13.2 Keine der Parteien haftet für mittelbare Schäden, wie entgangenen Gewinn, entgangenen Umsatz, den Verlust von Daten, die mit angemessenen Maßnahmen hätten wiederhergestellt werden können, oder Ansprüche Dritter.

13.3 Die Gesamthaftung von Hi4 aus dem Vertrag ist auf den Betrag begrenzt, den der Kunde in den letzten 12 Monaten vor Eintritt des Schadens für den Dienst bezahlt hat.

13.4 Die Beschränkungen gelten nicht bei Vorsatz oder grober Fahrlässigkeit, und sie beschränken nicht die Haftung gegenüber den betroffenen Personen nach Art. 82 DSGVO.

13.5 Der Kunde haftet für Ansprüche, die darauf beruhen, dass die Nutzung des Dienstes durch den Kunden oder die Inhalte, die der Kunde eingibt, rechtswidrig sind.

13.6 Ansprüche müssen innerhalb einer angemessenen Frist, nachdem die Partei den Sachverhalt entdeckt hat oder hätte entdecken müssen, und spätestens 12 Monate danach schriftlich geltend gemacht werden.

## 14. Höhere Gewalt {#force-majeure}

Keine der Parteien haftet für Verzögerungen oder Mängel, die auf Umständen außerhalb der Kontrolle der Partei beruhen, die die Partei nicht vorhersehen und nicht mit zumutbaren Mitteln vermeiden oder überwinden konnte, zum Beispiel Krieg, Naturkatastrophen, umfassende Stromausfälle oder Ausfälle öffentlicher Netze. Die Partei muss die andere Partei unverzüglich benachrichtigen. Dauert der Umstand länger als 30 Tage an, kann jede Partei den Vertrag mit sofortiger Wirkung kündigen.

## 15. Laufzeit, Kündigung und Beendigung {#oppsigelse}

15.1 Jede Partei kann den Vertrag schriftlich mit einer Frist von mindestens 30 Tagen mit Wirkung zum Ende eines in Rechnung gestellten Zeitraums kündigen, sofern die Bestellung nichts anderes bestimmt. Was für den Zeitraum bezahlt wurde, wird nicht erstattet, es sei denn, der Kunde kündigt nach Ziffer 2.2 oder 9.5 oder nach Ziffer 11.2 des Auftragsverarbeitungsvertrags. Dann wird der Betrag für die Zeit nach dem Wirksamwerden der Kündigung erstattet.

15.2 Jede Partei kann den Vertrag mit sofortiger Wirkung außerordentlich kündigen, wenn eine wesentliche Vertragsverletzung nicht innerhalb von 30 Tagen nach schriftlicher Mitteilung behoben wurde oder wenn die andere Partei in Konkurs geht oder auf andere Weise ihre Verbindlichkeiten nicht begleichen kann.

15.3 Bei Beendigung des Vertrags wird der Zugang gesperrt. Der Kunde kann innerhalb von 30 Tagen nach der Beendigung die Herausgabe der Kundendaten in einem gängigen, maschinenlesbaren Format anfordern. Danach werden die Kundendaten nach Ziffer 13 des Auftragsverarbeitungsvertrags gelöscht, spätestens 90 Tage nach der Beendigung, sofern das Gesetz nicht verlangt, dass die Daten aufbewahrt werden.

15.4 Die Ziffern über Vertraulichkeit, Haftung, Löschung und Rechtswahl gelten auch nach Beendigung des Vertrags.

## 16. Änderungen der Bedingungen {#endringer}

Hi4 kann die Bedingungen ändern. Änderungen werden dem Kunden schriftlich, in VeriQall oder per E-Mail, mindestens 30 Tage vor ihrem Inkrafttreten mitgeteilt. Ist eine Änderung für den Kunden nachteilig, kann der Kunde den Vertrag mit Wirkung zum Zeitpunkt der Änderung kündigen. Änderungen, die durch Gesetz oder Behörden verlangt werden, können früher in Kraft treten.

## 17. Unterauftragnehmer und Übertragung {#overdragelse}

17.1 Hi4 kann Unterauftragnehmer einsetzen, um den Dienst zu erbringen, und haftet für sie wie für sich selbst. Unterauftragnehmer, die personenbezogene Daten verarbeiten, sind in Anlage B des Auftragsverarbeitungsvertrags aufgeführt.

17.2 Keine der Parteien kann den Vertrag ohne Zustimmung der anderen Partei übertragen. Hi4 kann ihn jedoch mit schriftlicher Mitteilung an den Kunden auf eine Gesellschaft desselben Konzerns oder im Zusammenhang mit einem Verkauf des Unternehmens übertragen.

## 18. Rechtswahl und Streitigkeiten {#tvister}

Der Vertrag unterliegt norwegischem Recht. Für Streitigkeiten ist zunächst eine Lösung durch Verhandlungen anzustreben. Gelingt dies nicht, wird die Streitigkeit von den ordentlichen Gerichten entschieden; vereinbarter Gerichtsstand ist der allgemeine Gerichtsstand von Hi4.

## 19. Kontakt {#kontakt}

- {{company}}, Organisationsnummer {{orgNumber}}
- Anschrift: {{address}}
- E-Mail: {{email}}
`,
};

export default terms;
