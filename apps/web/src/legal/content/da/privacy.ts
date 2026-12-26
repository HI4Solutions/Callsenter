import type { LegalText } from "../../documents";

// The privacy policy in Danish, translated from the Norwegian source (src/legal/documents.ts).
const privacy: LegalText = {
  title: "Privatlivspolitik",
  description:
    "Sådan behandles personoplysninger på veriqall.no og i VeriQall: hvem der er ansvarlig, hvad der gemmes og hvor længe, leverandørerne og dine rettigheder.",
  body: `
Denne privatlivspolitik forklarer, hvordan personoplysninger behandles på webstedet veriqall.no og i VeriQall. VeriQall er en platform for callcentre, der sælger pr. telefon: samtalerne optages og omdannes til tekst, en AI-model kontrollerer samtalen mod callcentrets produktskabelon, kunden kan bekræfte købet digitalt, og alt samles som dokumentation til opfølgning, klager og oplæring. VeriQall leveres af {{company}}.

## 1. Hvem der er ansvarlig {#ansvar}

Hvem der er ansvarlig, afhænger af, hvilke oplysninger det drejer sig om.

### Hi4 Solutions AS er dataansvarlig for {#hi4}

- webstedet veriqall.no og kontaktformularen der,
- kundeforholdet til callcentrene: kontaktpersoner, aftaler, fakturaer og betaling,
- vores egne administratorers brugerkonti,
- det, der er nødvendigt for at holde platformen sikker, som loginloggen, sikkerhedslogge og spærring af IP-adresser,
- oplysningerne om det forbrug, vi fakturerer efter.

{{company}}, organisationsnummer {{orgNumber}}, {{address}}. Spørgsmål om databeskyttelse sendes til {{email}}.

### Callcentret er dataansvarligt for sine data {#callsenteret}

Hvert callcenter, der bruger VeriQall, er dataansvarligt for oplysningerne om sine kunder og ansatte i platformen: samtaleoptagelser, transskriptioner, AI-kontroller og notater, kunder, salg, kundens bekræftelse, klagesager, feedback til sælgere og tallene på dashboardet. {{company}} behandler kun disse oplysninger på callcentrets vegne og efter callcentrets instrukser, som databehandler efter [databehandleraftalen](/databehandleravtale).

Er du kunde hos et callcenter eller ansat i et, skal du kontakte callcentret om dine rettigheder. Callcentret har ansvaret for at informere dig om, at samtalen optages, og for grundlaget for optagelsen. Vi hjælper callcentret med at finde og levere dine oplysninger, når det beder om det.

## 2. Hvad vi behandler, og hvorfor {#opplysninger}

### 2.1 Besøgende på veriqall.no {#besokende}

Webstedet bruger ingen analyse- eller markedsføringsværktøjer og ingen sporingscookies. Når du besøger siden, behandler vores driftsleverandør din IP-adresse og oplysninger om din browser for at levere siden og beskytte den mod angreb. Ellers behandler vi kun det, du selv skriver i kontaktformularen.

**Kontaktformularen** gemmer navn, e-mailadresse, telefonnummer og firma (begge valgfrie), beskeden, det sprog, du skrev på, IP-adressen og oplysninger om browseren. IP-adressen bruges til at stoppe automatiske indsendelser (højst 10 i timen fra samme adresse). Vores administratorer får besked om henvendelsen pr. e-mail, og den vises for dem i VeriQall. Svarer vi dig, og du svarer tilbage, samles e-mailene i samme tråd.

- Formål: at svare på henvendelsen og aftale en demo eller et kundeforhold.
- Retsgrundlag: vores legitime interesse i at svare på henvendelser (GDPR artikel 6, stk. 1, litra f). Fører henvendelsen til en aftale, er aftalen grundlaget (litra b).
- Opbevaringstid: IP-adressen og browseroplysningerne slettes efter 30 dage. Henvendelsen og svarene slettes 12 måneder efter den seneste besked i tråden. E-mails, du sender os, ligger desuden i op til 30 dage i deres oprindelige form i e-mailmodtagelsen.

### 2.2 Brugere i et callcenter {#brukere}

Callcentret opretter dig som bruger og er dataansvarligt for oplysningerne om dig. Følgende behandles:

| Oplysninger | Hvorfor |
|---|---|
| Navn, mobilnummer, e-mailadresse, callcenter, team, rolle og status | Give dig adgang og styre, hvad du kan gøre. Mobilnummeret bruges også til at koble det første login med Vipps til invitationen |
| Loginmetoder: Vipps eller BankID med leverandørens identifikator, og passkeys (kun den offentlige nøgle) | Logge dig ind uden adgangskode. Dit personnummer hentes ikke fra BankID og gemmes ikke |
| Logins og sessioner: tidspunkt, loginmetode, resultat, sikkerhedsniveau, IP-adresse og browser | Holde dig logget ind, sikre kontoen og opdage misbrug. En session udløber efter 60 minutter uden aktivitet og senest efter 14 timer |
| Optagelser af de samtaler, du fører, transskriptionen, AI-kontrollen, notater og yderligere oplysninger | Dokumentere salget. Optagelsen indeholder din stemme og det, du siger |
| Tal om dit arbejde: samtaler, salg, bekræftelser, flag fra AI-kontrollen og udvikling over tid | Dashboard for dig og dine ledere samt opfølgning og oplæring |
| Feedback fra din leder, og om du har læst den | Opfølgning og oplæring |
| Hvad du gør i VeriQall (revisionslog), og hver gang du åbner, afspiller eller søger i en optagelse eller en transskription (adgangslog) | Sporbarhed: callcentret kan vise, hvem der har gjort hvad, og hvem der har hørt en samtale |
| Dit sprogvalg | Vise VeriQall på dit sprog |

- Formål og retsgrundlag fastsættes af callcentret. Normalt er grundlaget ansættelsesaftalen og callcentrets legitime interesse i at dokumentere salg, behandle klager og sikre kvaliteten (artikel 6, stk. 1, litra b og f). Optagelse og vurdering af samtalerne er kontrolforanstaltninger, som callcentret efter kapitel 9 i den norske arbejdsmiljølov (arbeidsmiljøloven) skal drøfte med og informere de ansatte om.
- Opbevaringstid: brugeroplysningerne, så længe du har adgang, og derefter så længe callcentret har brug for dem som dokumentation. Samtaleoptagelser, transskriptioner, AI-kontroller og notater slettes automatisk efter 3, 6, 9 eller 12 måneder, som callcentret har valgt. IP-adresse og browser i loginloggen slettes efter 12 måneder. Revisionsloggen og adgangsloggen opbevares som dokumentation, men indeholder ikke det, der blev sagt i samtalerne.

### 2.3 Kunder hos et callcenter {#kunder}

Callcentret registrerer sine kunder i VeriQall og er dataansvarligt. Følgende kan behandles om dig som kunde:

| Oplysninger | Hvorfor |
|---|---|
| Navn og fødselsdato (privatperson) eller firmanavn, organisationsnummer og kontaktperson (virksomhed), telefonnummer, e-mailadresse, adresse og notater | Kundeforholdet og salget. Personnummer registreres ikke |
| Salget: produkt, pris, bindingsperiode, fortrydelsesfrist og vilkårene, som de var, da salget blev gennemført, status og historik | Dokumentere, hvad du blev tilbudt, og hvad du accepterede |
| Optagelse af samtalen, transskriptionen, AI-kontrollen og notater | Dokumentere, hvad der faktisk blev sagt. Optagelsen indeholder din stemme |
| Din bekræftelse, hvis callcentret bruger den: det dokument, du så, metode (BankID eller Vipps), navnet fra BankID eller Vipps, mobilnummeret ved Vipps, en hash af login-ID'et, sikkerhedsniveau, tidspunkt, IP-adresse og browser | Bevis for, at du accepterede tilbuddet skriftligt. En afgjort bekræftelse kan ikke ændres |
| Klager: din klage, kanal, dato, sagsbehandler, status og udfald, AI-vurderingen af klagen mod samtalen og udkast til svar | Behandle din klage |

- Formål og retsgrundlag fastsættes af callcentret. Normalt er det aftalen med dig (artikel 6, stk. 1, litra b), callcentrets legitime interesse i at dokumentere og kunne forsvare salget (litra f) og forpligtelser ved telefonsalg og klager (litra c). Callcentret har ansvaret for at informere dig om, at samtalen optages.
- Opbevaringstid: optagelse, transskription, AI-kontrol og notater slettes automatisk efter 3, 6, 9 eller 12 måneder efter callcentrets valg. Kunde-, salgs-, bekræftelses- og klageoplysninger opbevares, så længe callcentret har brug for dem som dokumentation. Det bestemmer callcentret.

Accepterer du et tilbud via et link, identificerer du dig med BankID eller Vipps. Login med BankID formidles af Idura. BankID og Vipps behandler oplysninger om dig i deres egne tjenester og efter deres egne vilkår. Identifikationen giver dig ingen brugerkonto i VeriQall.

### 2.4 Kundeforholdet og fakturering {#fakturering}

Om callcentret som kunde gemmer vi firmanavn, organisationsnummer, kundenummer, kontaktperson, fakturaadresse og faktura-e-mail, aftaler, pakker og moduler, forbrug, fakturaer, betalinger og kreditnotaer. Fakturaer sendes pr. e-mail, og hver afsendelse logges. Når en administrator accepterer vilkårene og databehandleraftalen på callcentrets vegne, gemmer vi navnet, tidspunktet, versionerne, sproget og om vedkommende var logget ind med BankID eller passkey, som dokumentation for aftalen.

- Retsgrundlag: aftalen med callcentret (artikel 6, stk. 1, litra b) og den norske bogføringslov (bokføringsloven), jf. litra c.
- Opbevaringstid: regnskabsmateriale opbevares i fem år efter regnskabsårets udløb, som den norske bogføringslov kræver. Øvrige oplysninger om kundeforholdet opbevares, så længe det varer, og derefter så længe det er nødvendigt for at afslutte det og håndtere eventuelle krav.

### 2.5 Vores egne administratorer {#administratorer}

Vores administratorer har en brugerkonto på samme måde som brugerne i callcentrene (punkt 2.2, uden samtaler og dashboardtal). Administrativ adgang kræver login med BankID eller passkey, og alt, hvad de gør på tværs af callcentre, logges. Retsgrundlag: ansættelses- eller opdragsaftalen (artikel 6, stk. 1, litra b) og vores legitime interesse i at drive platformen sikkert (litra f).

### 2.6 Sikkerhed og drift {#sikkerhet-og-drift}

For at beskytte platformen behandler vi IP-adresser og browseroplysninger i loginloggen, i loggene for API'et og i sikkerhedsloggene hos driftsleverandøren. Gentagne mislykkede logins kan føre til, at en IP-adresse spærres. Vi registrerer også forbruget pr. callcenter, som antal samtaler, lydminutter, AI-kald og logins, for at fakturere korrekt.

- Retsgrundlag: vores legitime interesse i sikkerhed og i at fakturere korrekt (artikel 6, stk. 1, litra f).
- Opbevaringstid: driftsloggene slettes automatisk efter 365 dage. Data fra påbegyndte logins slettes efter en time.

## 3. Hvor oplysningerne lagres, og hvem der får dem {#leverandorer}

Vi sælger ikke personoplysninger og deler dem kun med de leverandører, vi har brug for til at levere tjenesten. Leverandørerne behandler oplysningerne på vores vegne og efter aftale.

| Leverandør | Hvad de gør | Hvor |
|---|---|---|
| Amazon Web Services EMEA SARL (AWS) | Drift af hele platformen: database, lagring af lydfiler, applikationen, webstedet, e-mail, logge og alarmer | AWS-regionen i Stockholm. Alt er krypteret, når det lagres, og når det sendes. Webstedet leveres også fra AWS' indholdsnetværk, der svarer fra den lokation, der er nærmest dig |
| AWS, Amazon Bedrock | AI-kontrol, notater og vurdering af klager med Claude-modeller. Transskriptionen og skabelonerne sendes til modellen, og svaret gemmes hos os. Modellen trænes ikke på dataene | Fra Stockholm med EU's inferensprofiler, så behandlingen kun sker i AWS-regioner i EU |
| Soniox | Tale til tekst. Lyden sendes til Soniox' tjeneste i EU, og lyd og tekst slettes hos Soniox, så snart teksten er hentet | EU |
| Idura | Formidler login og identifikation med BankID. Vi får navnet og en identifikator, ikke personnummeret | EU/EØS |
| Vipps MobilePay AS | Login og identifikation med Vipps. Vi får navnet, det bekræftede mobilnummer og en identifikator | Norge |

Oplysningerne lagres i EU/EØS. Skulle en leverandør overføre personoplysninger til et land uden for EU/EØS, sker det kun med et gyldigt overførselsgrundlag efter GDPR kapitel V, for eksempel EU's standardkontraktbestemmelser, og vi opdaterer denne privatlivspolitik.

Vi udleverer kun oplysninger til myndighederne, når loven kræver det.

## 4. Cookies og lokal lagring {#informasjonskapsler}

VeriQall bruger kun cookies og lokal lagring, der er nødvendige for, at tjenesten kan fungere, eller for at huske valg, du selv har truffet. Der er ingen analyse-, sporings- eller markedsføringscookies, og ingen andre sætter cookies på vores sider. Sådanne cookies kræver ikke samtykke, jf. § 3-15 i den norske lov om elektronisk kommunikation (ekomloven), men vi fortæller om dem her.

| Cookie | Formål | Levetid |
|---|---|---|
| vq_session | Holder dig logget ind. Indeholder et tilfældigt sessions-ID, og kun en hash af det gemmes hos os | Til du logger ud, og højst 14 timer |
| vq_login | Binder login til den browser, der startede det, så ingen kan logge dig ind med et link, de selv har lavet | 15 minutter |
| vq_confirm | Binder bekræftelsen af et tilbud til den browser, der åbnede det | 15 minutter |
| vq_locale | Husker det sprog, du har valgt | 1 år |

Cookiene til login og bekræftelse sættes af API'et på api.veriqall.no og kan ikke læses af scripts på siden. Ingen af cookiene indeholder dit navn eller andre oplysninger, der identificerer dig direkte.

| Lokal lagring | Formål |
|---|---|
| veriqall-theme | Den farvetilstand, du har valgt: system, lys eller mørk |
| veriqall-dismissed-announcements | Meddelelser, du har lukket |
| veriqall.periode | Den periode, du sidst valgte på dashboardet |
| veriqall.oversikt.niva | Den fane, du sidst så på dashboardet |
| veriqall.okonomi | Den underfane, du sidst brugte under Økonomi (kun for vores administratorer) |
| veriqall.studio.languages | De sprog, du sidst valgte til en samtale i Salgsstudie |
| veriqall.studio.microphone | Den mikrofon, du sidst valgte i Salgsstudie |

Lokal lagring ligger kun i din browser og sendes ikke til os. Du kan slette både den og cookiene i browserens indstillinger, men uden vq_session kan du ikke logge ind.

Når du logger ind eller bekræfter et tilbud, sendes du videre til BankID (via Idura) eller Vipps på deres egne sider, og de kan sætte deres egne cookies der efter deres vilkår. Skrifttypen på vores sider indlæses fra vores egne servere, så ingen leverandør af skrifttyper får at vide, at du er her.

## 5. AI og automatiserede vurderinger {#ki}

AI-kontrollen sammenligner transskriptionen af en salgssamtale med produktskabelonen og sætter et flag, grønt, gult eller rødt, med fund, citater og tidspunkter. AI'en skriver også notater, og den kan vurdere en klage mod samtalen og foreslå et svar. Resultaterne er hjælpemidler: AI'en træffer ingen afgørelser om kunden eller sælgeren, og en person i callcentret vurderer flag og klager, før de får konsekvenser. Der er derfor ingen automatiske afgørelser efter GDPR artikel 22. Callcentret er ansvarligt for, hvordan resultaterne bruges.

## 6. Dine rettigheder {#rettigheter}

Du har ret til indsigt i oplysningerne om dig, til at få rettet fejl, til sletning, til begrænsning af behandlingen, til at gøre indsigelse mod behandling, der bygger på legitim interesse, og til at få udleveret oplysninger, du selv har givet, i et maskinlæsbart format. Rettighederne har undtagelser, for eksempel når oplysningerne skal opbevares som dokumentation for et salg eller efter den norske bogføringslov.

- Drejer det sig om webstedet, kontaktformularen eller kundeforholdet til {{company}}, så kontakt os på {{email}}. Vi svarer inden for en måned.
- Drejer det sig om oplysninger, som et callcenter har registreret om dig som kunde eller ansat, så kontakt callcentret. Vi hjælper callcentret med at finde oplysningerne.

Du kan klage til det norske datatilsyn (Datatilsynet, [datatilsynet.no](https://www.datatilsynet.no)), hvis du mener, at dine oplysninger behandles i strid med loven. Vi sætter pris på, at du kontakter os først, så vi kan rette op på det.

## 7. Sikkerhed {#sikkerhet}

- Alt er krypteret, når det lagres, med egne nøgler pr. miljø, og når det sendes. Databasen og lagringen accepterer kun krypterede forbindelser.
- Hvert callcenter ser kun sine egne data. Adskillelsen håndhæves i databasen, ikke kun i applikationen.
- Ingen adgangskoder: login med Vipps, BankID eller passkey. Administrativ adgang kræver BankID eller passkey.
- Lydfiler kan kun tilgås via kortlivede, signerede links.
- Alle ændringer skrives til en revisionslog, der ikke kan ændres, og hver visning og afspilning af optagelser og transskriptioner logges.
- Kundens bekræftelse gemmes med en kryptografisk kontrolsum af dokumentet og kan ikke ændres, når den er afgjort.
- Der tages løbende sikkerhedskopier af databasen, og alle handlinger i cloudkontoen logges i en låst log.
- Ved et brud på persondatasikkerheden underretter vi berørte callcentre uden unødig forsinkelse og senest inden for 48 timer, og det norske datatilsyn inden for 72 timer, når loven kræver det.

## 8. Ændringer {#endringer}

Vi opdaterer privatlivspolitikken, når tjenesten eller leverandørerne ændres. Datoen øverst viser, hvornår den sidst blev ændret. Callcentrene får besked om væsentlige ændringer på forhånd.

## 9. Kontakt {#kontakt}

- {{company}}, organisationsnummer {{orgNumber}}
- Adresse: {{address}}
- E-mail: {{email}}
- Eller brug [kontaktformularen](/#kontakt).
`,
};

export default privacy;
