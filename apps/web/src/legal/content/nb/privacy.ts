import type { LegalText } from "../../documents";

// The privacy policy in Norwegian, the source of the translations (src/legal/documents.ts).
const privacy: LegalText = {
  title: "Personvernerklæring",
  description:
    "Slik behandles personopplysninger på veriqall.no og i VeriQall: hvem som er ansvarlig, hva som lagres og hvor lenge, leverandørene og rettighetene dine.",
  body: `
Denne erklæringen forklarer hvordan personopplysninger behandles på nettstedet veriqall.no og i VeriQall. VeriQall er en plattform for callsentre som selger på telefon: samtalene tas opp og gjøres om til tekst, en KI-modell sjekker samtalen mot callsenterets produktmal, kunden kan bekrefte kjøpet digitalt, og alt samles som dokumentasjon for oppfølging, klager og opplæring. VeriQall leveres av {{company}}.

## 1. Hvem som er ansvarlig {#ansvar}

Hvem som er ansvarlig, avhenger av hvilke opplysninger det gjelder.

### Hi4 Solutions AS er behandlingsansvarlig for {#hi4}

- nettstedet veriqall.no og kontaktskjemaet der,
- kundeforholdet til callsentrene: kontaktpersoner, avtaler, fakturaer og betaling,
- brukerkontoene til våre egne administratorer,
- det som trengs for å holde plattformen sikker, som innloggingsloggen, sikkerhetslogger og sperring av IP-adresser,
- opplysningene om forbruk som vi fakturerer etter.

{{company}}, organisasjonsnummer {{orgNumber}}, {{address}}. Spørsmål om personvern sendes til {{email}}.

### Callsenteret er behandlingsansvarlig for sine data {#callsenteret}

Hvert callsenter som bruker VeriQall, er behandlingsansvarlig for opplysningene om sine kunder og ansatte i plattformen: samtaleopptak, transkripsjoner, KI-kontroller og notater, kunder, salg, kundens bekreftelse, klagesaker, tilbakemeldinger til selgere og tallene på dashboardet. {{company}} behandler disse opplysningene bare på vegne av callsenteret og etter callsenterets instrukser, som databehandler etter [databehandleravtalen](/databehandleravtale).

Er du kunde av et callsenter, eller ansatt i et, skal du kontakte callsenteret om rettighetene dine. Callsenteret har ansvaret for å informere deg om at samtalen tas opp, og for grunnlaget for opptaket. Vi hjelper callsenteret med å finne og levere opplysningene dine når det ber om det.

## 2. Hva vi behandler, og hvorfor {#opplysninger}

### 2.1 Besøkende på veriqall.no {#besokende}

Nettstedet bruker ingen analyse- eller markedsføringsverktøy og ingen sporingskapsler. Når du besøker siden, behandler driftsleverandøren vår IP-adressen din og informasjon om nettleseren for å levere siden og verne den mot angrep. Ellers behandler vi bare det du selv skriver i kontaktskjemaet.

**Kontaktskjemaet** lagrer navn, e-postadresse, telefonnummer og firma (begge valgfrie), meldingen, språket du skrev på, IP-adressen og informasjon om nettleseren. IP-adressen brukes til å stoppe automatiske innsendinger (høyst 10 i timen fra samme adresse). Henvendelsen varsles på e-post til administratorene våre og vises for dem i VeriQall. Svarer vi deg og du svarer tilbake, samles e-postene i samme tråd.

- Formål: å svare på henvendelsen og avtale en demo eller et kundeforhold.
- Rettsgrunnlag: vår berettigede interesse i å svare på henvendelser (GDPR artikkel 6 nr. 1 bokstav f). Fører henvendelsen til en avtale, er avtalen grunnlaget (bokstav b).
- Lagringstid: IP-adressen og nettleserinformasjonen slettes etter 30 dager. Henvendelsen og svarene slettes 12 måneder etter siste melding i tråden. E-post du sender oss, ligger i tillegg i opptil 30 dager i sin opprinnelige form i e-postmottaket.

### 2.2 Brukere i et callsenter {#brukere}

Callsenteret oppretter deg som bruker og er behandlingsansvarlig for opplysningene om deg. Dette behandles:

| Opplysninger | Hvorfor |
|---|---|
| Navn, mobilnummer, e-postadresse, callsenter, team, rolle og status | Gi deg tilgang og styre hva du kan gjøre. Mobilnummeret brukes også til å koble den første innloggingen med Vipps til invitasjonen |
| Innloggingsmåter: Vipps eller BankID med leverandørens identifikator, og passkeys (bare den offentlige nøkkelen) | Logge deg inn uten passord. Fødselsnummeret ditt hentes ikke fra BankID og lagres ikke |
| Innlogginger og økter: tidspunkt, innloggingsmåte, resultat, sikkerhetsnivå, IP-adresse og nettleser | Holde deg innlogget, sikre kontoen og oppdage misbruk. En økt utløper etter 60 minutter uten aktivitet og senest etter 14 timer |
| Opptak av samtalene du fører, transkripsjonen, KI-kontrollen, notater og tilleggsinformasjon | Dokumentere salget. Opptaket inneholder stemmen din og det du sier |
| Tall om arbeidet ditt: samtaler, salg, bekreftelser, flagg fra KI-kontrollen og utvikling over tid | Dashboard for deg og lederne dine, og oppfølging og opplæring |
| Tilbakemeldinger fra lederen din, og om du har lest dem | Oppfølging og opplæring |
| Hva du gjør i VeriQall (revisjonslogg), og hver gang du åpner, spiller av eller søker i et opptak eller en transkripsjon (tilgangslogg) | Sporbarhet: callsenteret kan vise hvem som har gjort hva, og hvem som har hørt en samtale |
| Språkvalget ditt | Vise VeriQall på ditt språk |

- Formål og rettsgrunnlag fastsettes av callsenteret. Normalt er grunnlaget arbeidsavtalen og callsenterets berettigede interesse i å dokumentere salg, behandle klager og sikre kvaliteten (artikkel 6 nr. 1 bokstav b og f). Opptak og vurdering av samtalene er kontrolltiltak som callsenteret skal drøfte med og informere de ansatte om (arbeidsmiljøloven kapittel 9).
- Lagringstid: brukeropplysningene så lenge du har tilgang, og deretter så lenge callsenteret trenger dem som dokumentasjon. Samtaleopptak, transkripsjoner, KI-kontroller og notater slettes automatisk etter 3, 6, 9 eller 12 måneder, slik callsenteret har valgt. IP-adresse og nettleser i innloggingsloggen slettes etter 12 måneder. Revisjonsloggen og tilgangsloggen beholdes som dokumentasjon, men inneholder ikke det som ble sagt i samtalene.

### 2.3 Kunder av et callsenter {#kunder}

Callsenteret registrerer kundene sine i VeriQall og er behandlingsansvarlig. Dette kan behandles om deg som kunde:

| Opplysninger | Hvorfor |
|---|---|
| Navn og fødselsdato (privatperson), eller firmanavn, organisasjonsnummer og kontaktperson (bedrift), telefonnummer, e-postadresse, adresse og notater | Kundeforholdet og salget. Fødselsnummer registreres ikke |
| Salget: produkt, pris, bindingstid, angrefrist og vilkårene slik de var da salget ble gjort, status og historikk | Dokumentere hva du ble tilbudt, og hva du godtok |
| Opptak av samtalen, transkripsjonen, KI-kontrollen og notater | Dokumentere hva som faktisk ble sagt. Opptaket inneholder stemmen din |
| Bekreftelsen din, hvis callsenteret bruker den: dokumentet du så, metode (BankID eller Vipps), navnet fra BankID eller Vipps, mobilnummeret ved Vipps, en hash av innloggings-ID-en, sikkerhetsnivå, tidspunkt, IP-adresse og nettleser | Bevis for at du godtok tilbudet skriftlig. En avgjort bekreftelse kan ikke endres |
| Klager: klagen din, kanal, dato, saksbehandler, status og utfall, KI-vurderingen av klagen mot samtalen og utkast til svar | Behandle klagen din |

- Formål og rettsgrunnlag fastsettes av callsenteret. Normalt er det avtalen med deg (artikkel 6 nr. 1 bokstav b), callsenterets berettigede interesse i å dokumentere og kunne forsvare salget (bokstav f) og plikter ved telefonsalg og klager (bokstav c). Callsenteret har ansvaret for å informere deg om at samtalen tas opp.
- Lagringstid: opptak, transkripsjon, KI-kontroll og notater slettes automatisk etter 3, 6, 9 eller 12 måneder, etter callsenterets valg. Kunde-, salgs-, bekreftelses- og klageopplysninger beholdes så lenge callsenteret trenger dem som dokumentasjon. Det bestemmer callsenteret.

Godtar du et tilbud via en lenke, identifiserer du deg med BankID eller Vipps. BankID-innloggingen formidles av Idura. BankID og Vipps behandler opplysninger om deg i sine egne tjenester og etter sine egne vilkår. Identifiseringen gir deg ingen brukerkonto i VeriQall.

### 2.4 Kundeforholdet og fakturering {#fakturering}

Om callsenteret som kunde lagrer vi firmanavn, organisasjonsnummer, kundenummer, kontaktperson, fakturaadresse og faktura-e-post, avtaler, pakker og moduler, forbruk, fakturaer, betalinger og kreditnotaer. Fakturaer sendes på e-post, og hver utsending logges. Når en administrator godtar vilkårene og databehandleravtalen på vegne av callsenteret, lagrer vi navnet, tidspunktet, versjonene, språket og om vedkommende var logget inn med BankID eller passkey, som dokumentasjon av avtalen.

- Rettsgrunnlag: avtalen med callsenteret (artikkel 6 nr. 1 bokstav b) og bokføringsloven (bokstav c).
- Lagringstid: regnskapsmateriale oppbevares i fem år etter utgangen av regnskapsåret, slik bokføringsloven krever. Øvrige opplysninger om kundeforholdet beholdes så lenge det varer, og deretter så lenge det trengs for å avslutte det og håndtere eventuelle krav.

### 2.5 Våre egne administratorer {#administratorer}

Administratorene våre har brukerkonto på samme måte som brukerne i callsentrene (punkt 2.2, uten samtaler og dashboardtall). Administrativ tilgang krever innlogging med BankID eller passkey, og alt de gjør på tvers av callsentre, logges. Rettsgrunnlag: arbeids- eller oppdragsavtalen (artikkel 6 nr. 1 bokstav b) og vår berettigede interesse i å drifte plattformen sikkert (bokstav f).

### 2.6 Sikkerhet og drift {#sikkerhet-og-drift}

For å verne plattformen behandler vi IP-adresser og nettleserinformasjon i innloggingsloggen, i loggene for API-et og i sikkerhetsloggene hos driftsleverandøren. Gjentatte mislykkede innlogginger kan føre til at en IP-adresse sperres. Vi registrerer også forbruket per callsenter, som antall samtaler, lydminutter, KI-kall og innlogginger, for å fakturere riktig.

- Rettsgrunnlag: vår berettigede interesse i sikkerhet og i å fakturere riktig (artikkel 6 nr. 1 bokstav f).
- Lagringstid: driftsloggene slettes automatisk etter 365 dager. Data fra påbegynte innlogginger slettes etter en time.

## 3. Hvor opplysningene lagres, og hvem som får dem {#leverandorer}

Vi selger ikke personopplysninger og deler dem bare med leverandørene vi trenger for å levere tjenesten. Leverandørene behandler opplysningene på våre vegne og etter avtale.

| Leverandør | Hva de gjør | Hvor |
|---|---|---|
| Amazon Web Services EMEA SARL (AWS) | Drift av hele plattformen: database, lagring av lydfiler, applikasjonen, nettstedet, e-post, logger og alarmer | AWS-regionen i Stockholm. Alt er kryptert når det lagres og når det sendes. Nettstedet leveres også fra AWS' innholdsnettverk, som svarer fra lokasjonen nærmest deg |
| AWS, Amazon Bedrock | KI-kontroll, notater og vurdering av klager med Claude-modeller. Transkripsjonen og malene sendes til modellen, og svaret lagres hos oss. Modellen trenes ikke på dataene | Fra Stockholm med EUs inferensprofiler, så behandlingen bare skjer i AWS-regioner i EU |
| Soniox | Tale til tekst. Lyden sendes til Soniox' tjeneste i EU, og lyd og tekst slettes hos Soniox så snart teksten er hentet | EU |
| Idura | Formidler innlogging og identifisering med BankID. Vi får navnet og en identifikator, ikke fødselsnummeret | EU/EØS |
| Vipps MobilePay AS | Innlogging og identifisering med Vipps. Vi får navnet, det bekreftede mobilnummeret og en identifikator | Norge |

Opplysningene lagres i EU/EØS. Skulle en leverandør overføre personopplysninger til et land utenfor EU/EØS, skjer det bare med et gyldig overføringsgrunnlag etter GDPR kapittel V, for eksempel EUs standardkontrakter, og vi oppdaterer denne erklæringen.

Vi utleverer opplysninger til myndighetene bare når loven krever det.

## 4. Informasjonskapsler og lokal lagring {#informasjonskapsler}

VeriQall bruker bare informasjonskapsler og lokal lagring som trengs for at tjenesten skal virke, eller for å huske valg du selv har gjort. Det er ingen analyse-, sporings- eller markedsføringskapsler, og ingen andre setter kapsler på sidene våre. Slike kapsler krever ikke samtykke (ekomloven § 3-15), men vi forteller om dem her.

| Informasjonskapsel | Formål | Levetid |
|---|---|---|
| vq_session | Holder deg innlogget. Inneholder en tilfeldig økt-ID, og bare en hash av den lagres hos oss | Til du logger ut, og senest 14 timer |
| vq_login | Binder innloggingen til nettleseren som startet den, så ingen kan logge deg inn med en lenke de har laget selv | 15 minutter |
| vq_confirm | Binder bekreftelsen av et tilbud til nettleseren som åpnet det | 15 minutter |
| vq_locale | Husker språket du har valgt | 1 år |

Kapslene for innlogging og bekreftelse settes av API-et på api.veriqall.no og kan ikke leses av skript på siden. Ingen av kapslene inneholder navnet ditt eller andre opplysninger som identifiserer deg direkte.

| Lokal lagring | Formål |
|---|---|
| veriqall-theme | Fargetemaet du har valgt: system, lyst eller mørkt |
| veriqall-dismissed-announcements | Kunngjøringer du har lukket |
| veriqall.periode | Perioden du sist valgte på dashboardet |
| veriqall.oversikt.niva | Fanen du sist så på dashboardet |
| veriqall.okonomi | Underfanen du sist brukte under Økonomi (bare for administratorene våre) |
| veriqall.studio.languages | Språkene du sist valgte for en samtale i Salgsstudio |
| veriqall.studio.microphone | Mikrofonen du sist valgte i Salgsstudio |

Lokal lagring ligger bare i nettleseren din og sendes ikke til oss. Du kan slette både den og kapslene i nettleserens innstillinger, men uten vq_session kan du ikke logge inn.

Når du logger inn eller bekrefter et tilbud, sendes du til BankID (via Idura) eller Vipps på deres egne sider, og de kan sette egne kapsler der etter sine vilkår. Skriften på sidene våre lastes fra våre egne servere, så ingen skriftleverandør får vite at du er her.

## 5. KI og automatiserte vurderinger {#ki}

KI-kontrollen sammenligner transkripsjonen av en salgssamtale med produktmalen og setter et flagg, grønt, gult eller rødt, med funn, sitater og tidspunkter. KI-en skriver også notater, og den kan vurdere en klage mot samtalen og foreslå et svar. Resultatene er hjelpemidler: KI-en treffer ingen avgjørelser om kunden eller selgeren, og en person i callsenteret vurderer flagg og klager før de får følger. Det er derfor ingen automatiserte avgjørelser etter GDPR artikkel 22. Callsenteret er ansvarlig for hvordan resultatene brukes.

## 6. Rettighetene dine {#rettigheter}

Du har rett til innsyn i opplysningene om deg, til å få rettet feil, til sletting, til begrensning av behandlingen, til å protestere mot behandling som bygger på berettiget interesse, og til å få utlevert opplysninger du selv har gitt, i et maskinlesbart format. Rettighetene har unntak, for eksempel når opplysningene må beholdes som dokumentasjon av et salg eller etter bokføringsloven.

- Gjelder det nettstedet, kontaktskjemaet eller kundeforholdet til {{company}}, kontakt oss på {{email}}. Vi svarer innen en måned.
- Gjelder det opplysninger et callsenter har registrert om deg som kunde eller ansatt, kontakt callsenteret. Vi hjelper callsenteret med å finne opplysningene.

Du kan klage til Datatilsynet ([datatilsynet.no](https://www.datatilsynet.no)) hvis du mener at opplysningene dine behandles i strid med loven. Vi setter pris på om du kontakter oss først, så vi kan rette opp.

## 7. Sikkerhet {#sikkerhet}

- Alt er kryptert når det lagres, med egne nøkler per miljø, og når det sendes. Databasen og lagringen godtar bare krypterte forbindelser.
- Hvert callsenter ser bare sine egne data. Skillet håndheves i databasen, ikke bare i applikasjonen.
- Ingen passord: innlogging med Vipps, BankID eller passkey. Administrativ tilgang krever BankID eller passkey.
- Lydfiler nås bare gjennom kortlevde, signerte lenker.
- Alle endringer skrives til en revisjonslogg som ikke kan endres, og hver visning og avspilling av opptak og transkripsjoner logges.
- Kundens bekreftelse lagres med en kryptografisk sjekksum av dokumentet og kan ikke endres når den er avgjort.
- Databasen sikkerhetskopieres fortløpende, og alle handlinger i skykontoen logges i en låst logg.
- Ved et brudd på personopplysningssikkerheten varsler vi berørte callsentre uten ugrunnet opphold og senest innen 48 timer, og Datatilsynet innen 72 timer når loven krever det.

## 8. Endringer {#endringer}

Vi oppdaterer erklæringen når tjenesten eller leverandørene endres. Datoen øverst viser når den sist ble endret. Vesentlige endringer varsler vi callsentrene om på forhånd.

## 9. Kontakt {#kontakt}

- {{company}}, organisasjonsnummer {{orgNumber}}
- Adresse: {{address}}
- E-post: {{email}}
- Eller bruk [kontaktskjemaet](/#kontakt).
`,
};

export default privacy;
