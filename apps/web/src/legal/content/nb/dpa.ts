import type { LegalText } from "../../documents";

// The data processing agreement in Norwegian, the source of the translations (src/legal/documents.ts).
const dpa: LegalText = {
  title: "Databehandleravtale",
  description:
    "Databehandleravtalen etter GDPR artikkel 28 mellom callsenteret og Hi4 Solutions AS for VeriQall, med behandlingen, underdatabehandlerne og sikkerhetstiltakene.",
  body: `
Denne databehandleravtalen («Avtalen») gjelder mellom virksomheten som bruker VeriQall («Callsenteret»), som behandlingsansvarlig, og {{company}}, organisasjonsnummer {{orgNumber}} («Hi4»), som databehandler. Avtalen er en del av [vilkårene for VeriQall](/vilkar) («Hovedavtalen») og inngås sammen med dem. Den oppfyller kravene i GDPR artikkel 28 nr. 3.

## 1. Bakgrunn og formål {#bakgrunn}

1.1 Gjennom Hovedavtalen behandler Hi4 personopplysninger på vegne av Callsenteret.

1.2 Avtalen regulerer denne behandlingen og skal sikre at den skjer i samsvar med personopplysningsloven og forordning (EU) 2016/679 («GDPR»).

1.3 Ved motstrid går Avtalen foran Hovedavtalen i spørsmål om behandling av personopplysninger.

## 2. Definisjoner {#definisjoner}

Begrepene «personopplysninger», «behandling», «behandlingsansvarlig», «databehandler», «den registrerte», «brudd på personopplysningssikkerheten» og «tilsynsmyndighet» har samme betydning som i GDPR artikkel 4. «Underdatabehandler» er en databehandler Hi4 bruker til å behandle personopplysninger på vegne av Callsenteret.

## 3. Behandlingens gjenstand, varighet, art og formål {#gjenstand}

3.1 Behandlingens gjenstand, art og formål, kategoriene av registrerte og kategoriene av personopplysninger står i vedlegg A.

3.2 Behandlingen varer så lenge Hovedavtalen løper, og deretter til personopplysningene er slettet eller utlevert etter punkt 13.

## 4. Callsenterets ansvar og instrukser {#instrukser}

4.1 Callsenteret er behandlingsansvarlig og bestemmer formålet med behandlingen og midlene som skal brukes. Callsenteret er ansvarlig for at det finnes et rettslig grunnlag for behandlingen, også for opptak av samtaler med kunder og ansatte, og for at de registrerte får informasjon etter GDPR artikkel 13 og 14. Informasjon til kunden om at samtalen tas opp, og et eventuelt samtykke, er Callsenterets ansvar og skjer utenfor VeriQall.

4.2 Callsenteret er ansvarlig for at opptak og KI-vurdering av ansattes samtaler er vurdert og gjennomført etter arbeidsmiljølovens regler om kontrolltiltak, med drøfting med og informasjon til de ansatte.

4.3 Callsenterets instrukser står i Avtalen, i Hovedavtalen og i vedlegg A, og gis ellers gjennom bruken av funksjonene i VeriQall, for eksempel valg av lagringstid, moduler, roller og hvem som får tilgang. Andre instrukser gis skriftlig til {{email}}.

4.4 Hi4 skal straks varsle Callsenteret hvis Hi4 mener at en instruks er i strid med GDPR eller annen personvernlovgivning. Hi4 kan da vente med å følge instruksen til den er bekreftet eller endret.

## 5. Hi4s plikter {#plikter}

5.1 Hi4 skal bare behandle personopplysningene etter dokumenterte instrukser fra Callsenteret, også når det gjelder overføring til et tredjeland eller en internasjonal organisasjon, med mindre Hi4 er pålagt det ved lov. I så fall skal Hi4 varsle Callsenteret før behandlingen, med mindre loven forbyr det av hensyn til viktige allmenne interesser.

5.2 Hi4 skal ikke behandle personopplysningene til egne formål. Hi4 kan likevel bruke opplysninger om forbruk, som antall samtaler, lydminutter, KI-kall, innlogginger og kostnad per callsenter, til fakturering, og driftsdata til å sikre og forbedre plattformen. Dette gjør Hi4 som selvstendig behandlingsansvarlig, etter [personvernerklæringen](/personvern), og det omfatter ikke innholdet i samtaler, transkripsjoner, KI-kontroller eller kunderegistre.

5.3 Hi4 skal ikke bruke personopplysninger fra Callsenteret til å trene KI-modeller, og skal sørge for at underdatabehandlerne ikke gjør det heller.

5.4 Hi4 skal sørge for at de som har tilgang til personopplysningene, har taushetsplikt, og at de bare får tilgang i den grad det trengs for å oppfylle Hovedavtalen. Hi4s administratorer har tilgang bare gjennom innlogging med BankID eller passkey, og alt de gjør på tvers av callsentre, logges.

5.5 Hi4 skal føre protokoll over behandlingsaktivitetene etter GDPR artikkel 30 nr. 2.

5.6 Hi4 skal hjelpe Callsenteret med å oppfylle pliktene etter GDPR artikkel 32 til 36, så langt det er mulig ut fra behandlingens art og informasjonen Hi4 har (punkt 7, 9 og 10).

## 6. Konfidensialitet {#konfidensialitet}

6.1 Hi4 skal behandle personopplysningene fortrolig og ikke gjøre dem tilgjengelige for andre enn dem som trenger tilgang for å oppfylle Hovedavtalen, eller som Callsenteret har godkjent skriftlig.

6.2 Taushetsplikten gjelder også etter at Avtalen er opphørt.

## 7. Sikkerhet {#sikkerhet}

7.1 Hi4 skal gjennomføre tekniske og organisatoriske tiltak som gir et sikkerhetsnivå som er egnet med tanke på risikoen, etter GDPR artikkel 32. Det omfatter blant annet kryptering, evne til å sikre vedvarende konfidensialitet, integritet, tilgjengelighet og robusthet, evne til å gjenopprette tilgjengeligheten etter en hendelse, og regelmessig testing og vurdering av tiltakene.

7.2 Tiltakene står i vedlegg C. Hi4 kan oppdatere dem i takt med teknologien og trusselbildet, men ikke slik at sikkerhetsnivået blir lavere.

7.3 Hi4 skal sørge for at egne ansatte og oppdragstakere bare har den tilgangen som trengs, etter prinsippet om minste privilegium.

## 8. Hjelp med de registrertes rettigheter {#rettigheter}

8.1 Hi4 skal, så langt det er mulig og gjennom egnede tekniske og organisatoriske tiltak, hjelpe Callsenteret med å svare på anmodninger fra registrerte som utøver rettighetene sine etter GDPR kapittel III: innsyn, retting, sletting, begrensning, dataportabilitet og innsigelse.

8.2 Callsenteret kan selv finne, vise, eksportere og rette de fleste opplysningene i VeriQall. Hi4 hjelper med det Callsenteret ikke kan gjøre selv, for eksempel å slette en enkelt samtale før lagringstiden er ute, innen ti arbeidsdager etter en skriftlig anmodning.

8.3 Får Hi4 en anmodning direkte fra en registrert om Callsenterets behandling, skal Hi4 straks sende den videre til Callsenteret og ikke svare selv, utover å fortelle at anmodningen er sendt videre.

8.4 Hjelp som går ut over det Hovedavtalen omfatter, kan faktureres etter Hi4s gjeldende timepris.

## 9. Hjelp med personvernkonsekvensvurdering {#dpia}

9.1 Hi4 skal gi Callsenteret informasjonen som trengs for å vurdere personvernkonsekvensene (GDPR artikkel 35) og for eventuelle forhåndsdrøftinger med tilsynsmyndigheten (artikkel 36), blant annet beskrivelser av behandlingen, dataflyten, underdatabehandlerne og sikkerhetstiltakene.

9.2 Partene er enige om at behandlingen i VeriQall, med opptak og transkripsjon av samtaler og KI-vurdering av ansattes samtaler, er av en art som tilsier at Callsenteret bør vurdere personvernkonsekvensene før plattformen tas i bruk. Hi4 gir Callsenteret sin egen vurdering av plattformen som grunnlag.

## 10. Brudd på personopplysningssikkerheten {#brudd}

10.1 Hi4 skal varsle Callsenteret uten ugrunnet opphold, og senest innen 48 timer etter at Hi4 ble kjent med det, om et brudd på personopplysningssikkerheten som gjelder personopplysninger Hi4 behandler på vegne av Callsenteret.

10.2 Varselet skal så langt det er kjent beskrive bruddet, kategoriene og det omtrentlige antallet registrerte og personopplysninger som er berørt, de sannsynlige konsekvensene, tiltakene Hi4 har satt i verk eller foreslår, og hvem Callsenteret kan kontakte. Det som ikke er kjent ved første varsel, gis fortløpende.

10.3 Hi4 skal hjelpe Callsenteret med å melde bruddet til Datatilsynet (artikkel 33) og til de registrerte (artikkel 34). Callsenteret er ansvarlig for å sende meldingene.

10.4 Hi4 skal dokumentere alle brudd, med fakta, virkninger og tiltak, og gjøre dokumentasjonen tilgjengelig for Callsenteret.

10.5 Hi4 skal ikke uttale seg offentlig om et brudd som berører Callsenteret, uten at Callsenteret har godkjent det på forhånd, med mindre loven krever det.

## 11. Underdatabehandlere {#underdatabehandlere}

11.1 Callsenteret gir Hi4 en generell forhåndsgodkjenning til å bruke underdatabehandlere. Underdatabehandlerne som brukes nå, står i vedlegg B.

11.2 Hi4 skal varsle Callsenteret skriftlig om planlagte endringer, som en ny eller en annen underdatabehandler, minst 30 dager før endringen får virkning. Callsenteret kan innen fristen protestere av saklige grunner. Blir partene ikke enige, kan Callsenteret si opp Hovedavtalen med virkning fra endringen og få tilbake det som er betalt for tiden etter.

11.3 Hi4 skal gjennom en skriftlig avtale pålegge hver underdatabehandler de samme personvernpliktene som Avtalen gir, og særlig sikre at underdatabehandleren gjennomfører egnede tekniske og organisatoriske tiltak.

11.4 Hi4 er fullt ansvarlig overfor Callsenteret for at underdatabehandlerne oppfyller pliktene sine.

11.5 Hi4 skal på anmodning gi Callsenteret en kopi av personvernbestemmelsene i avtalene med underdatabehandlerne. Forretningsvilkår kan sladdes.

## 12. Overføring til tredjeland {#tredjeland}

12.1 Personopplysningene lagres og behandles i EU/EØS. Hi4 skal ikke overføre personopplysninger til land utenfor EU/EØS, eller gi tilgang fra slike land, uten dokumentert instruks fra Callsenteret og bare med et gyldig overføringsgrunnlag etter GDPR kapittel V.

12.2 Er en underdatabehandler etablert utenfor EU/EØS eller gir tilgang fra et tredjeland, skal det stå i vedlegg B sammen med overføringsgrunnlaget.

## 13. Sletting og utlevering {#sletting}

13.1 Samtaleopptak, transkripsjoner, KI-kontroller og notater slettes automatisk når lagringstiden Callsenteret har valgt (3, 6, 9 eller 12 måneder), er ute. Opplysninger som har gått ut, skjules med en gang og slettes av plattformen. Lagringen av lydfiler har i tillegg en regel som sletter alt etter 400 dager.

13.2 Når Hovedavtalen opphører, skal Hi4, etter Callsenterets valg, slette eller utlevere alle personopplysningene som behandles på vegne av Callsenteret, og slette eksisterende kopier, med mindre loven krever at opplysningene lagres. Utleveringen skjer i et vanlig, maskinlesbart format, for eksempel CSV eller JSON, og lydfilene slik de er lagret.

13.3 Slettingen skal være gjennomført innen 90 dager etter opphøret. Sikkerhetskopier slettes automatisk når løpetiden deres er ute, senest etter 35 dager, og opplysningene i dem brukes ikke i mellomtiden.

13.4 Revisjonsloggen og tilgangsloggen kan ikke endres eller slettes mens plattformen er i drift. Ved opphør slettes de sammen med Callsenterets andre data, med mindre Callsenteret først ber om å få dem utlevert.

13.5 Hi4 skal på anmodning bekrefte skriftlig at slettingen er gjennomført.

## 14. Revisjon og dokumentasjon {#revisjon}

14.1 Hi4 skal gi Callsenteret all informasjon som trengs for å vise at pliktene i GDPR artikkel 28 er oppfylt.

14.2 Callsenteret, eller en uavhengig revisor med taushetsplikt som Callsenteret har utpekt, kan revidere Hi4s behandling, også ved inspeksjon, høyst én gang i året, med minst 30 dagers skriftlig varsel, i vanlig arbeidstid og uten unødig forstyrrelse av Hi4s drift. Ved mistanke om brudd kan revisjon kreves med kortere varsel.

14.3 Hi4 kan oppfylle revisjonsplikten ved å legge fram oppdatert dokumentasjon, som beskrivelser av arkitekturen og sikkerhetstiltakene, logger og relevante rapporter og sertifiseringer fra underdatabehandlerne, for eksempel AWS' revisjonsrapporter, så langt det er nok til å vise at pliktene er oppfylt.

14.4 Hver part dekker sine egne kostnader ved revisjon. Avdekker revisjonen vesentlige brudd fra Hi4s side, dekker Hi4 Callsenterets rimelige kostnader.

## 15. Ansvar {#ansvar}

15.1 Partenes ansvar følger av GDPR artikkel 82 og Hovedavtalen punkt 13.

15.2 Hver part er ansvarlig for overtredelsesgebyr som tilsynsmyndigheten ilegger parten for dens egne brudd.

## 16. Varighet og opphør {#varighet}

16.1 Avtalen gjelder så lenge Hi4 behandler personopplysninger på vegne av Callsenteret.

16.2 Ved vesentlig brudd på Avtalen kan den andre parten heve Hovedavtalen med umiddelbar virkning, hvis bruddet ikke er rettet innen 30 dager etter skriftlig varsel.

16.3 Punkt 6 (konfidensialitet), 13 (sletting og utlevering) og 15 (ansvar) gjelder også etter opphør.

## 17. Endringer {#endringer}

Hi4 kan endre Avtalen med varsel etter Hovedavtalen punkt 16. Vedlegg B endres etter punkt 11, og vedlegg C etter punkt 7.2.

## 18. Lovvalg og verneting {#lovvalg}

Avtalen er underlagt norsk rett. Tvister skal først søkes løst gjennom forhandlinger. Lykkes ikke det, avgjøres tvisten av de ordinære domstolene, med Hi4s alminnelige verneting som avtalt verneting.

---

## Vedlegg A: Behandlingen {#vedlegg-a}

### A.1 Gjenstand

Hi4 leverer og drifter VeriQall, en skytjeneste der Callsenteret tar opp, transkriberer og kontrollerer salgssamtaler, registrerer kunder og salg, lar kundene bekrefte kjøp, behandler klager og følger opp selgerne.

### A.2 Behandlingens art

Innsamling (opptak i nettleseren og registrering i skjemaer), lagring, strukturering, transkripsjon (tale til tekst), automatisk analyse med KI mot Callsenterets produktmal, notater, vurdering av klager mot samtalen og utkast til svar, visning og avspilling for brukere med tilgang, sammenstilling av tall (dashboard), utsending av bekreftelseslenker og e-post, logging og sletting.

### A.3 Formål

Behandlingen skjer bare for formålene Callsenteret bestemmer gjennom bruken av plattformen:

1. dokumentere hva som ble sagt, tilbudt og akseptert i hver salgssamtale,
2. kontrollere at samtalen følger produktmalen (pris, vilkår, obligatoriske punkter, godkjente og forbudte formuleringer),
3. innhente og dokumentere kundens skriftlige bekreftelse av tilbudet (tilleggsmodul),
4. behandle klager fra kunder med samlet dokumentasjon,
5. følge opp og veilede selgerne (dashboard og tilbakemeldinger),
6. administrere brukere, roller og tilgang i Callsenteret.

### A.4 Kategorier av registrerte

| Kategori | Beskrivelse |
|---|---|
| Callsenterets kunder og mulige kunder | Privatpersoner og kontaktpersoner i bedrifter som Callsenteret ringer eller selger til, og eventuelt representantene deres som deltar i samtalen |
| Callsenterets ansatte og oppdragstakere | Selgere, ledere, compliance- og klagebehandlere og administratorer med brukerkonto |
| Andre som nevnes i en samtale | Tredjepersoner som omtales eller deltar i en samtale som tas opp |
| Personer som prøver å godta et tilbud | Den som identifiserer seg med BankID eller Vipps på en bekreftelseslenke, også når det ikke er kjøperen. Da lagres ikke navnet, bare at forsøket skjedde |

### A.5 Kategorier av personopplysninger

| Registrerte | Opplysninger |
|---|---|
| Kunder | Navn og fødselsdato (privatpersoner), firmanavn, organisasjonsnummer og kontaktperson (bedrifter), telefonnummer, e-postadresse, adresse og notater. Salg med produkt, pris, bindingstid, angrefrist, vilkår, status og historikk. Lydopptak av samtalen (stemme), transkripsjon med skille mellom talerne og tidspunkter, KI-kontroll med funn, sitater og flagg, og notater. Ved bekreftelse: dokumentet kunden så, metode, navn fra BankID eller Vipps, bekreftet mobilnummer (Vipps), en hash av innloggings-ID-en, sikkerhetsnivå, tidspunkt, IP-adresse og nettleser. Klager med klageteksten, status, utfall, KI-vurderingen av klagen mot samtalen og utkast til svar. Fødselsnummer registreres ikke |
| Ansatte | Navn, mobilnummer, e-postadresse, status, team, rolle og rettigheter. Innloggingsmåter (leverandør og identifikator), passkeys (offentlig nøkkel), innlogginger og økter (tidspunkt, IP-adresse, nettleser og sikkerhetsnivå). Lydopptak av egne samtaler (stemme), transkripsjon, KI-kontroll, notater og tilleggsinformasjon. Tall om arbeidet: samtaler, salg, bekreftelser, flagg og utvikling. Tilbakemeldinger fra leder. Revisjonslogg og tilgangslogg over egne handlinger. Språkvalg |

En samtale kan inneholde alt kunden og selgeren sier. Callsenteret skal instruere selgerne om ikke å be om eller gjenta fødselsnummer, betalingskortnummer eller særlige kategorier av personopplysninger (GDPR artikkel 9) i samtalen, fordi det blir transkribert og lagret. Plattformen er ikke laget for å behandle særlige kategorier av personopplysninger.

### A.6 Lagringstid

Lagringstiden bestemmes av Callsenteret. Opptak, transkripsjon, KI-kontroll, notater og KI-vurderinger av klager mot samtalen slettes automatisk etter 3, 6, 9 eller 12 måneder (valgt per callsenter, standard 12). En samtale som selgeren forkaster, slettes med en gang, uten analyse. Kunde-, salgs-, bekreftelses- og klageopplysninger og tilbakemeldinger beholdes til Callsenteret sletter dem eller Hovedavtalen opphører. Koblingen fra en tilbakemelding til en samtale fjernes når samtalen slettes.

## Vedlegg B: Underdatabehandlere {#vedlegg-b}

Hi4 varsler endringer minst 30 dager i forveien (punkt 11).

| Underdatabehandler | Behandling | Sted | Overføringsgrunnlag |
|---|---|---|---|
| Amazon Web Services EMEA SARL, Luxembourg | Drift av plattformen: database (Amazon RDS for PostgreSQL), lydfiler (Amazon S3), applikasjonen (AWS Lambda og API Gateway), nettstedet (AWS Amplify Hosting), nøkler (KMS), hemmeligheter, logger og alarmer (CloudWatch og CloudTrail), KI-kontroll, notater og vurdering av klager (Amazon Bedrock med Claude-modeller) og e-post (Amazon SES) | AWS-regionen i Stockholm. Bedrock kan behandle i andre AWS-regioner i EU gjennom EUs inferensprofiler | Ikke nødvendig for behandlingen i EU. AWS' databehandlervilkår med EUs standardkontrakter gjelder for eventuell tilgang fra land utenfor EU/EØS |
| Soniox | Tale til tekst. Lydfilene (hele opptak eller biter på 15 sekunder) sendes til Soniox' tjeneste i EU. Teksten hentes tilbake, og lyd og tekst slettes hos Soniox med en gang | EU | EUs standardkontrakter hvis Soniox gir tilgang fra et land utenfor EU/EØS |
| Idura | Innlogging og identifisering med BankID. Hi4 får navnet og en identifikator, ikke fødselsnummeret | EU/EØS | Ikke nødvendig |
| Vipps MobilePay AS | Innlogging og identifisering med Vipps Logg inn. Hi4 får navnet, det bekreftede mobilnummeret og en identifikator | Norge | Ikke nødvendig |

Soniox og Amazon Bedrock får bare det som trengs for oppgaven: Soniox får lyden og språkhint, og Bedrock får transkripsjonen, produktmalen, notatmalene og, ved klagebehandling, klageteksten. Ingen av dem får kunderegisteret.

## Vedlegg C: Tekniske og organisatoriske tiltak {#vedlegg-c}

### C.1 Kryptering og nettverk

- All lagring er kryptert med en kundeadministrert nøkkel (KMS) per miljø: databasen, lydfilene, loggene og hemmelighetene.
- All trafikk er kryptert med TLS. Databasen avviser ukrypterte forbindelser, og lagringen av lydfiler avviser trafikk uten TLS og ukrypterte opplastinger.
- Databasen og applikasjonen kjører i et privat nettverk uten direkte tilgang fra internett. Trafikk ut til leverandørene går gjennom en NAT.
- Testmiljøet og produksjonen er adskilt, med egne nøkler og hemmeligheter. Hemmeligheter ligger i AWS Secrets Manager, aldri i kildekoden.
- Nettstedet og API-et sender sikkerhetsheadere (HSTS, CSP med frame-ancestors 'none', Referrer-Policy: no-referrer, nosniff og Permissions-Policy), og sidene bak innlogging holdes utenfor søkemotorer.

### C.2 Skille mellom callsentre

- Alle callsenterdata har en organisasjons-ID, og tilgangen håndheves med radnivåsikkerhet i PostgreSQL, som en ekstra sperre bak applikasjonen. Applikasjonen kobler til databasen med en rolle som er underlagt radnivåsikkerheten, og setter aktivt callsenter og bruker i hver transaksjon. En bruker får bare tilgang til et callsenter der brukeren er aktivt medlem.
- Innloggingen bruker en egen, smalere databaserolle som bare når innloggingstabellene, og bakgrunnsjobbene en egen rolle med tilgang bare til det de trenger.
- Tilgang på tvers av callsentre er forbeholdt Hi4s administratorer, krever BankID eller passkey og logges.

### C.3 Tilgangskontroll

- Ingen passord. Innlogging med Vipps Logg inn eller BankID via Idura (OpenID Connect med PKCE, engangs-state og nonce), eller med en passkey som er lagt til i en BankID-økt. Brukere opprettes bare etter invitasjon fra en administrator, og det finnes ingen selvregistrering.
- Rettighetene er en fast katalog i koden, og roller er data per callsenter. Ingen kan gi bort en rettighet de ikke har selv, eller endre en bruker eller rolle med sterkere rettigheter enn sine egne. Selgere ser bare egne samtaler og salg, ledere teamet sitt, og compliance og administratorer hele callsenteret.
- Administrative rettigheter (brukere, roller, alle samtaler, revisjons- og tilgangslogg, fakturaer) gjelder bare i en økt som er startet med BankID eller passkey. Kravet håndheves i databasen.
- Økter utløper etter 60 minutter uten aktivitet og senest etter 14 timer. Bare en hash av økt-ID-en lagres, og administratorer kan logge en bruker ut av alle økter.
- Innloggingen er bundet til nettleseren som startet den, og kundens bekreftelse til nettleseren som åpnet tilbudet.
- Lydfiler nås bare gjennom kortlevde, signerte lenker, og opplastinger har størrelsesgrenser som er signert inn i lenken.
- Mislykkede innlogginger overvåkes per IP-adresse og bruker, og IP-adresser kan sperres. Innloggingen og kontaktskjemaet har grenser for antall forsøk.
- Fødselsnummer hentes ikke og lagres aldri i klartekst. Innloggings-ID-er i bevisene for kundens aksept lagres bare som hash, og det samme gjelder engangskoder (invitasjoner, bekreftelseslenker og innloggingsforsøk).

### C.4 Integritet og sporbarhet

- Alle endringer skrives av databasen til en revisjonslogg som det bare kan legges til i. Det som blir sagt i samtalene, skrives ikke til revisjonsloggen, så det ikke lever lenger enn lagringstiden.
- Hver visning, avspilling og hvert søk i opptak og transkripsjoner skrives til en tilgangslogg som det bare kan legges til i. Callsenteret kan se hvem som har åpnet en samtale.
- Produktmaler versjoneres. En versjon som er tatt i bruk, kan ikke endres, og samtaler og salg peker på versjonen som gjaldt.
- Transkripsjonen lages på serveren og kan ikke endres i nettleseren. Bevis for kundens aksept lagres med en SHA-256-sjekksum av dokumentet kunden så, og en avgjort bekreftelse kan aldri endres. Begge deler håndheves av databasen.
- Hver samtale har en fast referanse som aldri endres, og som kan søkes opp ved klage eller kontroll.
- Tre lag med revisjonslogg: CloudTrail for hele skykontoen (egen kryptert lagring, låst i 365 dager og med validering av loggfilene), pgAudit i databasen (365 dager) og revisjons- og tilgangsloggen i applikasjonen.

### C.5 Tilgjengelighet og gjenoppretting

- Databasen har automatiske sikkerhetskopier med mulighet for gjenoppretting til et vilkårlig tidspunkt. I produksjon kjører databasen i to datasentre (Multi-AZ).
- Opptak lastes opp i biter mens samtalen pågår, så lite går tapt om nettleseren stopper.
- Alarmer for applikasjonen, API-et, bakgrunnsjobbene, nettverket og databasen går til Hi4s driftsansvarlige.
- Infrastrukturen er definert som kode og settes i drift automatisk, uten manuelle endringer i produksjon. Databaseendringer skjer bare som versjonerte migrasjoner.

### C.6 Dataminimering og sletting

- Opptak, transkripsjon, KI-kontroll og notater slettes automatisk etter lagringstiden Callsenteret har valgt (3 til 12 måneder). Utløpte samtaler skjules med en gang og slettes av en bakgrunnsjobb. Lagringen av lydfiler har i tillegg en regel som sletter alt etter 400 dager.
- Hos Soniox slettes lyd og tekst så snart teksten er hentet, og lyden i bitene på 15 sekunder slettes når biten har fått tekst.
- Når fanelyd deles, stoppes bildet med en gang, så ingen skjermbilder tas opp.
- Underdatabehandlerne får bare det de trenger for oppgaven (vedlegg B).
- Midlertidige innloggingsdata slettes etter en time.

### C.7 Organisatoriske tiltak

- Hi4s administratorer har tilgang bare med BankID eller passkey, og alt de gjør på tvers av callsentre, logges.
- Endringer i produksjon krever godkjenning, og automatiseringen har ingen lagrede skynøkler, bare kortlevd tilgang.
- Kildekoden gjennomgås før den tas i bruk, med automatiske tester, også av tilgangsreglene og radnivåsikkerheten.
- Brudd på personopplysningssikkerheten varsles Callsenteret innen 48 timer (punkt 10).
- Alle med tilgang til personopplysningene har taushetsplikt (punkt 6).
`,
};

export default dpa;
