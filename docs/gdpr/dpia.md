# Personvernkonsekvensvurdering (DPIA) for VeriQall: plattformens del

> **Utkast, må gjennomgås av jurist før bruk.** Skrevet 26. desember 2026 av Hi4 Solutions AS som databehandler, som grunnlag for callsentrenes egen vurdering (GDPR artikkel 28 nr. 3 bokstav f og [databehandleravtalen](https://staging.veriqall.no/databehandleravtale#dpia) punkt 9.2). Beskriver VeriQall slik den er bygget og kjører i staging. Skal oppdateres når en behandling, en leverandør eller et tiltak endres, og minst én gang i året. Callsentrene får den på forespørsel.

## 1. Hva vurderingen gjelder

VeriQall tar opp salgssamtaler på telefon, gjør dem om til tekst, lar en KI-modell sjekke samtalen mot callsenterets produktmal, lar kunden godta tilbudet digitalt, og samler alt som dokumentasjon for oppfølging, klager og opplæring av selgerne.

Hvert callsenter er behandlingsansvarlig for sin bruk og må gjøre sin egen vurdering (artikkel 35). Denne vurderingen dekker det som er likt for alle callsentre: plattformen, leverandørene og tiltakene Hi4 står for. Callsenteret må legge til det som bare det kjenner: hvorfor og hvordan det bruker VeriQall, hvordan kundene og de ansatte informeres, og hvilke valg det har gjort (punkt 9).

Hi4s egne behandlinger som behandlingsansvarlig (nettstedet, kontaktskjemaet, fakturering og sikkerhetslogger) er ikke en del av vurderingen. De står i behandlingsprotokollen og personvernerklæringen.

## 2. Hvorfor det trengs en vurdering

En DPIA kreves når en behandling sannsynligvis vil medføre en høy risiko for de registrertes rettigheter og friheter (artikkel 35 nr. 1). Etter Personvernrådets retningslinjer (WP 248) er det som regel tilfellet når to eller flere av kriteriene er oppfylt. VeriQall treffer flere:

| Kriterium (WP 248) | VeriQall |
|---|---|
| Evaluering eller poengsetting | KI-kontrollen gir hver samtale grønt, gult eller rødt flagg, og dashboardet viser tall per selger |
| Systematisk overvåkning | Alle salgssamtaler som tas opp i VeriQall, lagres, gjøres om til tekst og kontrolleres |
| Sårbare registrerte | Selgerne er ansatte, og det er et skjevt maktforhold mellom dem og arbeidsgiveren |
| Ny teknologi | Tale til tekst og en stor språkmodell som vurderer samtalen |
| Stort omfang | Mange callsentre og mange samtaler på samme plattform |

Datatilsynets liste over behandlinger som alltid krever en vurdering, nevner blant annet systematisk overvåkning av ansatte og bruk av ny teknologi. Det må bekreftes mot listen slik den står når vurderingen godkjennes.

## 3. Beskrivelse av behandlingen (artikkel 35 nr. 7 bokstav a)

### 3.1 Formål

- Dokumentere hva som ble sagt og avtalt i salgssamtalen, for å kunne svare på klager og påstander.
- Kontrollere at selgeren ga kunden opplysningene produktmalen krever (pris, bindingstid, angrefrist og vilkår), og ikke brukte forbudte formuleringer.
- La kunden godta tilbudet skriftlig etter samtalen (angrerettloven § 10), med BankID eller Vipps.
- Følge opp og lære opp selgerne (coaching), og gi ledere og compliance oversikt.

### 3.2 De registrerte og opplysningene

| Registrerte | Opplysninger |
|---|---|
| Callsenterets kunder (forbrukere og kontaktpersoner i bedrifter) | Stemmen og alt som sies i samtalen, transkripsjonen, KI-kontrollen og notatene om samtalen, kundeopplysninger (navn, fødselsdato, telefon, e-post, adresse, for en bedrift firmanavn og organisasjonsnummer), salget, aksepten (navn fra BankID eller navn og mobilnummer fra Vipps, tidspunkt og en hash av tilbudet) og klager |
| Callsenterets selgere og andre brukere | Stemmen og det de sier, KI-kontrollen av samtalene deres, flagg og hvordan de ble behandlet, tilbakemeldinger fra leder, tall på dashboardet, brukerkonto, innlogginger og logg over hva de har sett og gjort |
| Andre som høres i samtalen | Stemmen og det som sies, for eksempel en annen i husstanden |

Fødselsnummer registreres ikke: BankID-innloggingen gjennom Idura ber bare om `openid` (en identifikator og navnet), og Vipps om navn og mobilnummer.

Samtalen kan inneholde særlige kategorier av opplysninger (artikkel 9), for eksempel om helse, hvis kunden forteller om det. VeriQall ber ikke om slike opplysninger og behandler dem ikke på noen annen måte enn resten av samtalen.

### 3.3 Slik flyter opplysningene

1. Selgeren starter opptaket i Salgsstudio i nettleseren, med mikrofonen eller lyden fra en fane. Lyden lastes opp i biter til Amazon S3 i `eu-north-1` (Stockholm) med kortlevde, signerte adresser.
2. Lyden gjøres om til tekst hos Soniox i EU, enten bitvis (en lydfil hvert 15. sekund) eller i sanntid. Lyd og tekst slettes hos Soniox så snart teksten er hentet.
3. Transkripsjonen og produktmalen sendes til en Claude-modell i Amazon Bedrock med EU-inferensprofiler, som kan behandle i andre AWS-regioner i EU. For notatene sendes også tilleggsinformasjonen selgeren har skrevet. Svaret (flagg per punkt med sitat og tidspunkt, vurdering og notater) sjekkes mot malen og lagres i databasen. Modellen trenes ikke på dataene.
4. Gule og røde flagg behandles av en person med rettigheten `flags.review`, med kommentar.
5. Kunden får en lenke, ser tilbudet og godtar med BankID eller Vipps. Navnet må stemme med kjøperen.
6. Ved klage hentes samtalen med referansen. KI-en kan vurdere klagen mot samtalen og skrive utkast til svar, som en person justerer og sender selv.

### 3.4 Lagringstid

- Opptak, transkripsjoner, KI-kontroller og notater slettes automatisk etter 3, 6, 9 eller 12 måneder, slik callsenteret har valgt under Administrasjon → Avtaler. En endring gjelder samtaler som tas opp etterpå. Lydbøtta sletter i tillegg alt etter 400 dager, som en ekstra sperre.
- Kunder, salg, aksepter og klager beholdes så lenge callsenteret trenger dem som dokumentasjon. Det bestemmer callsenteret.
- Revisjons- og tilgangsloggen beholdes som dokumentasjon, men revisjonsloggen inneholder ikke det som ble sagt i samtalene: ikke notatene, tilleggsinformasjonen, KI-vurderingene eller lederens merknad på KI-kontrollen (migrasjonene `0028` og `0041`). Det følger samtalen og slettes med den.
- IP-adresse og nettleser i innloggingsloggen slettes etter 12 måneder, og økter 12 måneder etter at de utløp (`0041`).
- Databasens sikkerhetskopier har kort løpetid (7 dager i dag).

### 3.5 Leverandører (underdatabehandlere)

Amazon Web Services EMEA SARL (drift, lagring, Bedrock og e-post, i EU), Soniox (tale til tekst, EU-endepunkt), Idura (BankID) og Vipps MobilePay AS (Vipps Logg inn). Se databehandleravtalen vedlegg B.

## 4. Nødvendighet og forholdsmessighet (artikkel 35 nr. 7 bokstav b)

- **Rettsgrunnlag** fastsettes av callsenteret. For kundene er det trolig avtale (artikkel 6 nr. 1 bokstav b) for aksepten og berettiget interesse (bokstav f) for opptak og kontroll, og for de ansatte berettiget interesse kombinert med arbeidsmiljøloven kapittel 9 om kontrolltiltak. Samtykke fra ansatte er sjelden frivillig og bør ikke være grunnlaget. Interesseavveiningen må dokumenteres av callsenteret.
- **Formålsbegrensning:** opptakene brukes til dokumentasjon, kvalitetskontroll og opplæring. VeriQall har ingen funksjon som bruker dem til noe annet, og leverandørene kan ikke bruke dem til egne formål eller til trening av modeller.
- **Dataminimering:** bare samtaler selgeren selv starter opptak av, ingen fødselsnumre og minst mulig fra BankID og Vipps. KI-modellen får transkripsjonen og produktmalen, for notatene også selgerens tilleggsinformasjon, og ved klager klageteksten, men aldri kunderegisteret. Utkast til svar på klager bruker en plassholder for kundens navn.
- **Lagringsbegrensning:** automatisk sletting etter lagringstiden, og en øvre grense på 400 dager for lydfiler. Revisjonsloggen, som ikke kan endres, tar ikke vare på det som ble sagt, så det ikke lever lenger enn samtalen.
- **Riktighet:** transkripsjonen kan ikke endres, så den viser det som faktisk ble gjenkjent. Notatene kan justeres av selgeren, men KI-teksten beholdes, så det er synlig hva som er endret.
- **Informasjon:** kunden skal få vite om opptaket i samtalen, og de ansatte skal informeres og drøftes med før VeriQall tas i bruk. Det er callsenterets ansvar. Kunden får informasjon om behandlingen på bekreftelsessiden.
- **Rettigheter:** callsenteret kan finne en samtale med referansen eller søk, høre og lese den, og eksportere dokumentasjonen per salg. Hi4 bistår ved innsyn, retting og sletting (databehandleravtalen punkt 8). Sletting av én samtale før lagringstiden er ute gjøres i dag av Hi4 for hånd, innen ti arbeidsdager (punkt 8.2).
- **Automatiserte avgjørelser (artikkel 22):** VeriQall treffer ingen avgjørelser om kunden eller selgeren. Flaggene er forslag som en person behandler, og tallene på dashboardet er grunnlag for samtaler mellom leder og selger. Callsenteret må ikke bruke flaggene alene som grunnlag for avgjørelser om de ansatte.
- **Overføring til tredjeland:** opplysningene lagres og behandles i EU/EØS. For Soniox må det bekreftes hvilken enhet som er avtalepart og hvor den er etablert (punkt 8).

## 5. Risiko for de registrerte (artikkel 35 nr. 7 bokstav c)

Sannsynlighet og konsekvens er vurdert før tiltakene, på skalaen lav, middels og høy. Restrisikoen er vurdert med tiltakene i punkt 6.

| Nr. | Risiko | Hvem rammes | Sannsynlighet | Konsekvens | Restrisiko |
|---|---|---|---|---|---|
| R1 | Uvedkommende får tilgang til opptak og transkripsjoner, for eksempel ansatte i et annet callsenter eller kolleger uten tjenstlig behov | Kunder, selgere | Middels | Høy | Lav |
| R2 | KI-kontrollen tar feil og gir et urettferdig bilde av en selger, som får konsekvenser i arbeidsforholdet | Selgere | Middels | Høy | Middels |
| R3 | Selgerne føler seg overvåket hele tiden, eller tallene brukes til press eller rangering | Selgere | Middels | Middels | Middels |
| R4 | Kunden vet ikke at samtalen tas opp, eller hva den brukes til | Kunder | Middels | Middels | Middels |
| R5 | Opptak lagres lenger enn nødvendig | Kunder, selgere | Lav | Middels | Lav |
| R6 | En leverandør bruker eller lekker opplysningene, eller behandler dem utenfor EU/EØS | Kunder, selgere | Lav | Høy | Lav til middels |
| R7 | Særlige kategorier av opplysninger blir sagt i samtalen og lagret | Kunder | Middels | Middels | Middels |
| R8 | Feil person godtar et tilbud, eller beviset for aksepten kan bestrides | Kunder | Lav | Høy | Lav |
| R9 | Bevis endres eller slettes i ettertid | Kunder, selgere | Lav | Høy | Lav |
| R10 | Opplysninger går tapt eller er utilgjengelige når de trengs ved en klage | Kunder | Lav | Middels | Lav |
| R11 | Innholdet i en samtale får KI-modellen til å gjøre noe annet enn å vurdere samtalen | Kunder, selgere | Lav | Middels | Lav |

## 6. Tiltak (artikkel 35 nr. 7 bokstav d)

| Risiko | Tiltak i VeriQall |
|---|---|
| R1 | Hvert callsenter ser bare sine egne data, håndhevet med radnivåsikkerhet i databasen bak applikasjonen. Rettigheter i stedet for rollenavn: selgere ser egne samtaler, ledere teamet og compliance hele callsenteret. Avspilling krever egen rettighet. Innlogging med BankID, Vipps eller passkey, og BankID eller passkey for administrative rettigheter og for å se alle samtaler. Lydfiler bare via kortlevde signerte adresser. Hver visning og avspilling logges i tilgangsloggen, som callsenteret kan lese. Kryptering med egne nøkler (KMS) og bare TLS |
| R2 | Flaggene har sitat og tidspunkt i opptaket, så de kan sjekkes mot lyden. Gule og røde flagg behandles av en person, med kommentar. Svaret fra modellen sjekkes mot malen: ukjente punkter forkastes, og et obligatorisk punkt modellen utelot, blir rødt, så feil viser seg i stedet for å skjules. Selgeren kan se sine egne samtaler og flagg |
| R3 | Snittet i teamet vises uten navn og bare når minst tre er aktive. Tilbakemeldinger er knyttet til samtaler. Callsenteret må drøfte bruken med de ansatte og sette rammer for hvordan tallene brukes (punkt 9) |
| R4 | Callsenteret informerer kunden i samtalen. Bekreftelsessiden sier hvem som er ansvarlig og lenker til personvernerklæringen |
| R5 | Automatisk sletting etter 3 til 12 måneder, og etter 400 dager i lydbøtta uansett. Utgåtte samtaler skjules med en gang. Revisjonsloggen tar ikke vare på det som ble sagt, heller ikke lederens merknad på KI-kontrollen, og en kopi blir ikke liggende der når samtalen slettes |
| R6 | Avtaler med leverandørene, lagring i `eu-north-1`, Bedrock med EU-inferensprofiler og uten trening, Soniox' EU-endepunkt og sletting hos Soniox med en gang. Nye leverandører varsles 30 dager i forveien |
| R7 | Ingen felter ber om slike opplysninger. Callsenteret bør lære opp selgerne til å ikke be om eller gjenta dem. Samme lagringstid og tilgangskontroll som resten av samtalen |
| R8 | Aksept med BankID eller Vipps, og navnet (for Vipps også mobilnummeret) må stemme med kjøperen. Tilbudet lagres med en hash, så det kan vises nøyaktig hva som ble godtatt |
| R9 | Transkripsjonen kan ikke endres. Revisjonsloggen og tilgangsloggen kan bare skrives til. Hendelsesloggen for skykontoen er låst i 365 dager |
| R10 | Automatiske sikkerhetskopier med gjenoppretting til et tidspunkt, overvåking og alarmer. Callsenteret kan skrive ut eller lagre dokumentasjonen per salg som PDF |
| R11 | Systemprompten sier at transkripsjonen bare er data. Modellen har ingen verktøy som virker utenfor svaret: den svarer med en vurdering i et fast skjema (et tvunget verktøykall som bare leverer svaret) eller med et notat i ren tekst. Vurderingen sjekkes mot malen før den lagres |

## 7. Restrisiko og konklusjon

Med tiltakene er risikoen for kundene vurdert som lav, under forutsetning av at callsenteret informerer om opptaket. Risikoen for selgerne (R2 og R3) er vurdert som middels: den avhenger mest av hvordan callsenteret bruker flaggene og tallene, og det kan ikke plattformen alene styre.

Restrisikoen er ikke vurdert som høy, så forhåndsdrøfting med Datatilsynet (artikkel 36) er etter denne vurderingen ikke nødvendig for plattformen. Callsenteret må vurdere det samme for sin bruk.

## 8. Åpne punkter

1. Juridisk gjennomgang av vurderingen og av rettsgrunnlagene.
2. Soniox: avtalepart, etablering, databehandleravtale, behandling bare i EU/EØS og ingen trening. Hvis selskapet er etablert utenfor EU/EØS, trengs et overføringsgrunnlag.
3. Idura og Vipps: rollefordeling og avtaler.
4. KI-forordningen: om KI-vurdering av ansattes arbeid er et høyrisikosystem etter vedlegg III punkt 4 b, og hva det i så fall krever av Hi4 og callsentrene.
5. Sletting av én samtale før lagringstiden er ute, og eksport ved avtaleslutt, er ikke bygget som funksjoner. Revisjonsloggen beholder kunde- og salgsopplysninger slik de var ved hver endring, også etter at en kunde er slettet. Det må vurderes om sletting av en kunde også skal fjerne opplysningene om kunden fra revisjonsloggen (artikkel 17).
6. Rutiner for avviksbehandling og jevnlig gjennomgang av tilganger.

## 9. Dette må callsenteret selv vurdere

- Formålet med opptakene, og hvorfor det ikke kan nås på en mindre inngripende måte.
- Rettsgrunnlaget, med en interesseavveining for berettiget interesse.
- Hvordan og når kunden informeres om opptaket, og hva som skjer når kunden ikke vil bli tatt opp.
- Drøfting med de ansatte og tillitsvalgte og informasjon til dem før bruk (arbeidsmiljøloven §§ 9-1 og 9-2), og hvordan flagg og tall skal brukes i oppfølgingen.
- Hvem som får hvilke roller og rettigheter, og hvem som kan høre opptak.
- Valgt lagringstid, og hvorfor den er nødvendig.
- Hvordan innsyn, retting og sletting håndteres, og hvem som er kontaktperson.
- Om særlige kategorier av opplysninger er sannsynlige i deres samtaler, og hva selgerne får beskjed om.
