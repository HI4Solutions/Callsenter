import type { LegalText } from "../../documents";

// The data processing agreement in Danish, translated from the Norwegian source (src/legal/documents.ts).
const dpa: LegalText = {
  title: "Databehandleraftale",
  description:
    "Databehandleraftalen efter GDPR artikel 28 mellem callcentret og Hi4 Solutions AS for VeriQall med behandlingen, underdatabehandlerne og sikkerhedstiltagene.",
  body: `
Denne databehandleraftale (»Aftalen«) gælder mellem den virksomhed, der bruger VeriQall (»Callcentret«), som dataansvarlig, og {{company}}, organisationsnummer {{orgNumber}} (»Hi4«), som databehandler. Aftalen er en del af [vilkårene for VeriQall](/vilkar) (»Hovedaftalen«) og indgås sammen med dem. Den opfylder kravene i GDPR artikel 28, stk. 3.

## 1. Baggrund og formål {#bakgrunn}

1.1 Gennem Hovedaftalen behandler Hi4 personoplysninger på Callcentrets vegne.

1.2 Aftalen regulerer denne behandling og skal sikre, at den sker i overensstemmelse med den norske lov om behandling af personoplysninger (personopplysningsloven) og forordning (EU) 2016/679 (»GDPR«).

1.3 Ved modstrid går Aftalen forud for Hovedaftalen i spørgsmål om behandling af personoplysninger.

## 2. Definitioner {#definisjoner}

Begreberne »personoplysninger«, »behandling«, »dataansvarlig«, »databehandler«, »den registrerede«, »brud på persondatasikkerheden« og »tilsynsmyndighed« har samme betydning som i GDPR artikel 4. »Underdatabehandler« er en databehandler, som Hi4 bruger til at behandle personoplysninger på Callcentrets vegne.

## 3. Behandlingens genstand, varighed, karakter og formål {#gjenstand}

3.1 Behandlingens genstand, karakter og formål, kategorierne af registrerede og kategorierne af personoplysninger står i bilag A.

3.2 Behandlingen varer, så længe Hovedaftalen løber, og derefter, indtil personoplysningerne er slettet eller udleveret efter punkt 13.

## 4. Callcentrets ansvar og instrukser {#instrukser}

4.1 Callcentret er dataansvarligt og bestemmer formålet med behandlingen og de hjælpemidler, der skal anvendes. Callcentret er ansvarligt for, at der er et retsgrundlag for behandlingen, også for optagelse af samtaler med kunder og ansatte, og for, at de registrerede får oplysninger efter GDPR artikel 13 og 14. Information til kunden om, at samtalen optages, og et eventuelt samtykke, er Callcentrets ansvar og sker uden for VeriQall.

4.2 Callcentret er ansvarligt for, at optagelse og AI-vurdering af ansattes samtaler er vurderet og gennemført efter reglerne om kontrolforanstaltninger i den norske arbejdsmiljølov (arbeidsmiljøloven), med drøftelse med og information til de ansatte.

4.3 Callcentrets instrukser står i Aftalen, i Hovedaftalen og i bilag A og gives i øvrigt gennem brugen af funktionerne i VeriQall, for eksempel valg af opbevaringstid, moduler, roller og hvem der får adgang. Andre instrukser gives skriftligt til {{email}}.

4.4 Hi4 skal straks underrette Callcentret, hvis Hi4 mener, at en instruks er i strid med GDPR eller anden databeskyttelseslovgivning. Hi4 kan da vente med at følge instruksen, indtil den er bekræftet eller ændret.

## 5. Hi4's forpligtelser {#plikter}

5.1 Hi4 må kun behandle personoplysningerne efter dokumenterede instrukser fra Callcentret, også for så vidt angår overførsel til et tredjeland eller en international organisation, medmindre Hi4 er forpligtet til det ved lov. I så fald skal Hi4 underrette Callcentret inden behandlingen, medmindre loven forbyder det af hensyn til vigtige samfundsinteresser.

5.2 Hi4 må ikke behandle personoplysningerne til egne formål. Hi4 kan dog bruge oplysninger om forbrug, som antal samtaler, lydminutter, AI-kald, logins og omkostning pr. callcenter, til fakturering, og driftsdata til at sikre og forbedre platformen. Det gør Hi4 som selvstændig dataansvarlig efter [privatlivspolitikken](/personvern), og det omfatter ikke indholdet i samtaler, transskriptioner, AI-kontroller eller kunderegistre.

5.3 Hi4 må ikke bruge personoplysninger fra Callcentret til at træne AI-modeller og skal sørge for, at underdatabehandlerne heller ikke gør det.

5.4 Hi4 skal sørge for, at de, der har adgang til personoplysningerne, har tavshedspligt, og at de kun får adgang i det omfang, det er nødvendigt for at opfylde Hovedaftalen. Hi4's administratorer har kun adgang gennem login med BankID eller passkey, og alt, hvad de gør på tværs af callcentre, logges.

5.5 Hi4 skal føre en fortegnelse over behandlingsaktiviteterne efter GDPR artikel 30, stk. 2.

5.6 Hi4 skal hjælpe Callcentret med at opfylde forpligtelserne efter GDPR artikel 32 til 36, så vidt det er muligt under hensyn til behandlingens karakter og de oplysninger, Hi4 har (punkt 7, 9 og 10).

## 6. Fortrolighed {#konfidensialitet}

6.1 Hi4 skal behandle personoplysningerne fortroligt og ikke gøre dem tilgængelige for andre end dem, der har brug for adgang for at opfylde Hovedaftalen, eller som Callcentret har godkendt skriftligt.

6.2 Tavshedspligten gælder også, efter at Aftalen er ophørt.

## 7. Sikkerhed {#sikkerhet}

7.1 Hi4 skal gennemføre tekniske og organisatoriske foranstaltninger, der giver et sikkerhedsniveau, som passer til risikoen, efter GDPR artikel 32. Det omfatter blandt andet kryptering, evne til at sikre vedvarende fortrolighed, integritet, tilgængelighed og robusthed, evne til at genoprette tilgængeligheden efter en hændelse og regelmæssig afprøvning og vurdering af foranstaltningerne.

7.2 Foranstaltningerne står i bilag C. Hi4 kan opdatere dem i takt med teknologien og trusselsbilledet, men ikke sådan, at sikkerhedsniveauet bliver lavere.

7.3 Hi4 skal sørge for, at egne ansatte og opdragstagere kun har den adgang, der er nødvendig, efter princippet om mindste privilegium.

## 8. Hjælp med de registreredes rettigheder {#rettigheter}

8.1 Hi4 skal, så vidt det er muligt og gennem passende tekniske og organisatoriske foranstaltninger, hjælpe Callcentret med at besvare anmodninger fra registrerede, der udøver deres rettigheder efter GDPR kapitel III: indsigt, berigtigelse, sletning, begrænsning, dataportabilitet og indsigelse.

8.2 Callcentret kan selv finde, vise, eksportere og rette de fleste oplysninger i VeriQall. Hi4 hjælper med det, som Callcentret ikke selv kan gøre, for eksempel at slette en enkelt samtale, før opbevaringstiden er udløbet, inden for ti arbejdsdage efter en skriftlig anmodning.

8.3 Modtager Hi4 en anmodning direkte fra en registreret om Callcentrets behandling, skal Hi4 straks sende den videre til Callcentret og ikke selv svare, ud over at oplyse, at anmodningen er sendt videre.

8.4 Hjælp, der går ud over det, som Hovedaftalen omfatter, kan faktureres efter Hi4's gældende timepris.

## 9. Hjælp med konsekvensanalyse vedrørende databeskyttelse {#dpia}

9.1 Hi4 skal give Callcentret de oplysninger, der er nødvendige for at foretage en konsekvensanalyse vedrørende databeskyttelse (GDPR artikel 35) og for eventuelle forudgående høringer af tilsynsmyndigheden (artikel 36), blandt andet beskrivelser af behandlingen, dataflowet, underdatabehandlerne og sikkerhedsforanstaltningerne.

9.2 Parterne er enige om, at behandlingen i VeriQall, med optagelse og transskription af samtaler og AI-vurdering af ansattes samtaler, er af en sådan karakter, at Callcentret bør foretage en konsekvensanalyse vedrørende databeskyttelse, før platformen tages i brug. Hi4 giver Callcentret sin egen vurdering af platformen som grundlag.

## 10. Brud på persondatasikkerheden {#brudd}

10.1 Hi4 skal underrette Callcentret uden unødig forsinkelse og senest inden for 48 timer, efter at Hi4 er blevet bekendt med det, om et brud på persondatasikkerheden, der vedrører personoplysninger, som Hi4 behandler på Callcentrets vegne.

10.2 Underretningen skal, så vidt det er kendt, beskrive bruddet, kategorierne og det omtrentlige antal af berørte registrerede og personoplysninger, de sandsynlige konsekvenser, de foranstaltninger, Hi4 har iværksat eller foreslår, og hvem Callcentret kan kontakte. Det, der ikke er kendt ved den første underretning, gives løbende.

10.3 Hi4 skal hjælpe Callcentret med at anmelde bruddet til det norske datatilsyn (Datatilsynet), jf. artikel 33, og underrette de registrerede, jf. artikel 34. Callcentret er ansvarligt for at foretage anmeldelsen og underretningen.

10.4 Hi4 skal dokumentere alle brud, med fakta, virkninger og foranstaltninger, og gøre dokumentationen tilgængelig for Callcentret.

10.5 Hi4 må ikke udtale sig offentligt om et brud, der berører Callcentret, uden at Callcentret har godkendt det på forhånd, medmindre loven kræver det.

## 11. Underdatabehandlere {#underdatabehandlere}

11.1 Callcentret giver Hi4 en generel forhåndsgodkendelse til at bruge underdatabehandlere. De underdatabehandlere, der bruges nu, står i bilag B.

11.2 Hi4 skal underrette Callcentret skriftligt om planlagte ændringer, som en ny eller en anden underdatabehandler, mindst 30 dage før ændringen får virkning. Callcentret kan inden fristen gøre indsigelse af saglige grunde. Bliver parterne ikke enige, kan Callcentret opsige Hovedaftalen med virkning fra ændringen og få tilbagebetalt det, der er betalt for tiden derefter.

11.3 Hi4 skal gennem en skriftlig aftale pålægge hver underdatabehandler de samme databeskyttelsesforpligtelser, som Aftalen fastsætter, og navnlig sikre, at underdatabehandleren gennemfører passende tekniske og organisatoriske foranstaltninger.

11.4 Hi4 er fuldt ansvarlig over for Callcentret for, at underdatabehandlerne opfylder deres forpligtelser.

11.5 Hi4 skal på anmodning give Callcentret en kopi af databeskyttelsesbestemmelserne i aftalerne med underdatabehandlerne. Forretningsvilkår kan overstreges.

## 12. Overførsel til tredjelande {#tredjeland}

12.1 Personoplysningerne lagres og behandles i EU/EØS. Hi4 må ikke overføre personoplysninger til lande uden for EU/EØS eller give adgang fra sådanne lande uden dokumenteret instruks fra Callcentret og kun med et gyldigt overførselsgrundlag efter GDPR kapitel V.

12.2 Er en underdatabehandler etableret uden for EU/EØS eller giver adgang fra et tredjeland, skal det stå i bilag B sammen med overførselsgrundlaget.

## 13. Sletning og udlevering {#sletting}

13.1 Samtaleoptagelser, transskriptioner, AI-kontroller og notater slettes automatisk, når den opbevaringstid, Callcentret har valgt (3, 6, 9 eller 12 måneder), er udløbet. Oplysninger, der er udløbet, skjules med det samme og slettes af platformen. Lagringen af lydfiler har desuden en regel, der sletter alt efter 400 dage.

13.2 Når Hovedaftalen ophører, skal Hi4 efter Callcentrets valg slette eller udlevere alle de personoplysninger, der behandles på Callcentrets vegne, og slette eksisterende kopier, medmindre loven kræver, at oplysningerne opbevares. Udleveringen sker i et almindeligt, maskinlæsbart format, for eksempel CSV eller JSON, og lydfilerne, som de er lagret.

13.3 Sletningen skal være gennemført inden for 90 dage efter ophøret. Sikkerhedskopier slettes automatisk, når deres løbetid er udløbet, senest efter 35 dage, og oplysningerne i dem bruges ikke i mellemtiden.

13.4 Revisionsloggen og adgangsloggen kan ikke ændres eller slettes, mens platformen er i drift. Ved ophør slettes de sammen med Callcentrets øvrige data, medmindre Callcentret forinden anmoder om at få dem udleveret.

13.5 Hi4 skal på anmodning bekræfte skriftligt, at sletningen er gennemført.

## 14. Revision og dokumentation {#revisjon}

14.1 Hi4 skal give Callcentret alle oplysninger, der er nødvendige for at påvise, at forpligtelserne i GDPR artikel 28 er opfyldt.

14.2 Callcentret, eller en uafhængig revisor med tavshedspligt, som Callcentret har udpeget, kan revidere Hi4's behandling, også ved inspektion, højst én gang om året, med mindst 30 dages skriftligt varsel, i normal arbejdstid og uden unødig forstyrrelse af Hi4's drift. Ved mistanke om brud kan der kræves revision med kortere varsel.

14.3 Hi4 kan opfylde revisionspligten ved at fremlægge opdateret dokumentation, som beskrivelser af arkitekturen og sikkerhedsforanstaltningerne, logge og relevante rapporter og certificeringer fra underdatabehandlerne, for eksempel AWS' revisionsrapporter, i det omfang det er tilstrækkeligt til at påvise, at forpligtelserne er opfyldt.

14.4 Hver part afholder sine egne omkostninger ved revision. Afdækker revisionen væsentlige brud fra Hi4's side, dækker Hi4 Callcentrets rimelige omkostninger.

## 15. Ansvar {#ansvar}

15.1 Parternes ansvar følger af GDPR artikel 82 og Hovedaftalens punkt 13.

15.2 Hver part er ansvarlig for administrative bøder, som tilsynsmyndigheden pålægger parten for dens egne overtrædelser.

## 16. Varighed og ophør {#varighet}

16.1 Aftalen gælder, så længe Hi4 behandler personoplysninger på Callcentrets vegne.

16.2 Ved væsentlig misligholdelse af Aftalen kan den anden part ophæve Hovedaftalen med øjeblikkelig virkning, hvis misligholdelsen ikke er afhjulpet inden for 30 dage efter skriftligt varsel.

16.3 Punkt 6 (fortrolighed), 13 (sletning og udlevering) og 15 (ansvar) gælder også efter ophør.

## 17. Ændringer {#endringer}

Hi4 kan ændre Aftalen med varsel efter Hovedaftalens punkt 16. Bilag B ændres efter punkt 11 og bilag C efter punkt 7.2.

## 18. Lovvalg og værneting {#lovvalg}

Aftalen er underlagt norsk ret. Tvister skal først søges løst gennem forhandlinger. Lykkes det ikke, afgøres tvisten af de almindelige domstole med Hi4's hjemting som aftalt værneting.

---

## Bilag A: Behandlingen {#vedlegg-a}

### A.1 Genstand

Hi4 leverer og driver VeriQall, en cloudtjeneste, hvor Callcentret optager, transskriberer og kontrollerer salgssamtaler, registrerer kunder og salg, lader kunderne bekræfte køb, behandler klager og følger op på sælgerne.

### A.2 Behandlingens karakter

Indsamling (optagelse i browseren og registrering i formularer), opbevaring, systematisering, transskription (tale til tekst), automatisk analyse med AI mod Callcentrets produktskabelon, notater, vurdering af klager mod samtalen og udkast til svar, visning og afspilning for brugere med adgang, sammenstilling af tal (dashboard), udsendelse af bekræftelseslinks og e-mails, logning og sletning.

### A.3 Formål

Behandlingen sker kun til de formål, som Callcentret bestemmer gennem brugen af platformen:

1. dokumentere, hvad der blev sagt, tilbudt og accepteret i hver salgssamtale,
2. kontrollere, at samtalen følger produktskabelonen (pris, vilkår, obligatoriske punkter, godkendte og forbudte formuleringer),
3. indhente og dokumentere kundens skriftlige bekræftelse af tilbuddet (tillægsmodul),
4. behandle klager fra kunder med samlet dokumentation,
5. følge op på og vejlede sælgerne (dashboard og feedback),
6. administrere brugere, roller og adgang i Callcentret.

### A.4 Kategorier af registrerede

| Kategori | Beskrivelse |
|---|---|
| Callcentrets kunder og potentielle kunder | Privatpersoner og kontaktpersoner i virksomheder, som Callcentret ringer eller sælger til, og eventuelt deres repræsentanter, der deltager i samtalen |
| Callcentrets ansatte og opdragstagere | Sælgere, ledere, compliance- og klagebehandlere og administratorer med brugerkonto |
| Andre, der nævnes i en samtale | Tredjepersoner, der omtales i eller deltager i en samtale, der optages |
| Personer, der forsøger at acceptere et tilbud | Den, der identificerer sig med BankID eller Vipps på et bekræftelseslink, også når det ikke er køberen. I så fald gemmes navnet ikke, kun at forsøget fandt sted |

### A.5 Kategorier af personoplysninger

| Registrerede | Oplysninger |
|---|---|
| Kunder | Navn og fødselsdato (privatpersoner), firmanavn, organisationsnummer og kontaktperson (virksomheder), telefonnummer, e-mailadresse, adresse og notater. Salg med produkt, pris, bindingsperiode, fortrydelsesfrist, vilkår, status og historik. Lydoptagelse af samtalen (stemme), transskription med adskillelse af talerne og tidspunkter, AI-kontrol med fund, citater og flag samt notater. Ved bekræftelse: det dokument, kunden så, metode, navn fra BankID eller Vipps, bekræftet mobilnummer (Vipps), en hash af login-ID'et, sikkerhedsniveau, tidspunkt, IP-adresse og browser. Klager med klageteksten, status, udfald, AI-vurderingen af klagen mod samtalen og udkast til svar. Personnummer registreres ikke |
| Ansatte | Navn, mobilnummer, e-mailadresse, status, team, rolle og rettigheder. Loginmetoder (leverandør og identifikator), passkeys (offentlig nøgle), logins og sessioner (tidspunkt, IP-adresse, browser og sikkerhedsniveau). Lydoptagelser af egne samtaler (stemme), transskription, AI-kontrol, notater og yderligere oplysninger. Tal om arbejdet: samtaler, salg, bekræftelser, flag og udvikling. Feedback fra leder. Revisionslog og adgangslog over egne handlinger. Sprogvalg |

En samtale kan indeholde alt, hvad kunden og sælgeren siger. Callcentret skal instruere sælgerne om ikke at bede om eller gentage personnummer, betalingskortnummer eller særlige kategorier af personoplysninger (GDPR artikel 9) i samtalen, fordi det bliver transskriberet og gemt. Platformen er ikke lavet til at behandle særlige kategorier af personoplysninger.

### A.6 Opbevaringstid

Opbevaringstiden bestemmes af Callcentret. Optagelse, transskription, AI-kontrol, notater og AI-vurderinger af klager mod samtalen slettes automatisk efter 3, 6, 9 eller 12 måneder (valgt pr. callcenter, standard 12). En samtale, som sælgeren kasserer, slettes med det samme uden analyse. Kunde-, salgs-, bekræftelses- og klageoplysninger og feedback opbevares, indtil Callcentret sletter dem, eller Hovedaftalen ophører. Koblingen fra feedback til en samtale fjernes, når samtalen slettes.

## Bilag B: Underdatabehandlere {#vedlegg-b}

Hi4 varsler ændringer mindst 30 dage i forvejen (punkt 11).

| Underdatabehandler | Behandling | Sted | Overførselsgrundlag |
|---|---|---|---|
| Amazon Web Services EMEA SARL, Luxembourg | Drift af platformen: database (Amazon RDS for PostgreSQL), lydfiler (Amazon S3), applikationen (AWS Lambda og API Gateway), webstedet (AWS Amplify Hosting), nøgler (KMS), hemmeligheder, logge og alarmer (CloudWatch og CloudTrail), AI-kontrol, notater og vurdering af klager (Amazon Bedrock med Claude-modeller) og e-mail (Amazon SES) | AWS-regionen i Stockholm. Bedrock kan behandle i andre AWS-regioner i EU gennem EU's inferensprofiler | Ikke nødvendigt for behandlingen i EU. AWS' databehandlervilkår med EU's standardkontraktbestemmelser gælder for eventuel adgang fra lande uden for EU/EØS |
| Soniox | Tale til tekst. Lydfilerne (hele optagelser eller bidder på 15 sekunder) sendes til Soniox' tjeneste i EU. Teksten hentes tilbage, og lyd og tekst slettes hos Soniox med det samme | EU | EU's standardkontraktbestemmelser, hvis Soniox giver adgang fra et land uden for EU/EØS |
| Idura | Login og identifikation med BankID. Hi4 får navnet og en identifikator, ikke personnummeret | EU/EØS | Ikke nødvendigt |
| Vipps MobilePay AS | Login og identifikation med Vipps Logg inn. Hi4 får navnet, det bekræftede mobilnummer og en identifikator | Norge | Ikke nødvendigt |

Soniox og Amazon Bedrock får kun det, der er nødvendigt for opgaven: Soniox får lyden og sproghint, og Bedrock får transskriptionen, produktskabelonen, notatskabelonerne og, ved klagebehandling, klageteksten. Ingen af dem får kunderegistret.

## Bilag C: Tekniske og organisatoriske foranstaltninger {#vedlegg-c}

### C.1 Kryptering og netværk

- Al lagring er krypteret med en kundeadministreret nøgle (KMS) pr. miljø: databasen, lydfilerne, loggene og hemmelighederne.
- Al trafik er krypteret med TLS. Databasen afviser ukrypterede forbindelser, og lagringen af lydfiler afviser trafik uden TLS og ukrypterede uploads.
- Databasen og applikationen kører i et privat netværk uden direkte adgang fra internettet. Trafik ud til leverandørerne går gennem en NAT.
- Testmiljøet og produktionen er adskilt, med egne nøgler og hemmeligheder. Hemmeligheder ligger i AWS Secrets Manager, aldrig i kildekoden.
- Webstedet og API'et sender sikkerhedsheadere (HSTS, CSP med frame-ancestors 'none', Referrer-Policy: no-referrer, nosniff og Permissions-Policy), og siderne bag login holdes uden for søgemaskiner.

### C.2 Adskillelse mellem callcentre

- Alle callcenterdata har et organisations-ID, og adgangen håndhæves med sikkerhed på rækkeniveau i PostgreSQL som en ekstra spærre bag applikationen. Applikationen opretter forbindelse til databasen med en rolle, der er underlagt sikkerheden på rækkeniveau, og sætter aktivt callcenter og bruger i hver transaktion. En bruger får kun adgang til et callcenter, hvor brugeren er aktivt medlem.
- Login bruger en separat, snævrere databaserolle, der kun når logintabellerne, og baggrundsjobbene en separat rolle med adgang kun til det, de har brug for.
- Adgang på tværs af callcentre er forbeholdt Hi4's administratorer, kræver BankID eller passkey og logges.

### C.3 Adgangskontrol

- Ingen adgangskoder. Login med Vipps Logg inn eller BankID via Idura (OpenID Connect med PKCE, engangs-state og nonce) eller med en passkey, der er tilføjet i en BankID-session. Brugere oprettes kun efter invitation fra en administrator, og der er ingen selvregistrering.
- Rettighederne er et fast katalog i koden, og roller er data pr. callcenter. Ingen kan give andre en rettighed, de ikke selv har, eller ændre en bruger eller rolle med stærkere rettigheder end deres egne. Sælgere ser kun egne samtaler og salg, ledere deres eget team, og compliance og administratorer hele callcentret.
- Administrative rettigheder (brugere, roller, alle samtaler, revisions- og adgangslog, fakturaer) gælder kun i en session, der er startet med BankID eller passkey. Kravet håndhæves i databasen.
- Sessioner udløber efter 60 minutter uden aktivitet og senest efter 14 timer. Kun en hash af sessions-ID'et gemmes, og administratorer kan logge en bruger ud af alle sessioner.
- Login er bundet til den browser, der startede det, og kundens bekræftelse til den browser, der åbnede tilbuddet.
- Lydfiler kan kun tilgås via kortlivede, signerede links, og uploads har størrelsesgrænser, der er signeret ind i linket.
- Mislykkede logins overvåges pr. IP-adresse og bruger, og IP-adresser kan spærres. Login og kontaktformularen har grænser for antal forsøg.
- Personnummer hentes ikke og gemmes aldrig i klartekst. Login-ID'er i beviserne for kundens accept gemmes kun som hash, og det samme gælder engangskoder (invitationer, bekræftelseslinks og loginforsøg).

### C.4 Integritet og sporbarhed

- Alle ændringer skrives af databasen til en revisionslog, som der kun kan føjes til. Det, der bliver sagt i samtalerne, skrives ikke til revisionsloggen, så det ikke lever længere end opbevaringstiden.
- Hver visning, afspilning og søgning i optagelser og transskriptioner skrives til en adgangslog, som der kun kan føjes til. Callcentret kan se, hvem der har åbnet en samtale.
- Produktskabeloner versioneres. En version, der er taget i brug, kan ikke ændres, og samtaler og salg peger på den version, der var gældende.
- Transskriptionen laves på serveren og kan ikke ændres i browseren. Bevis for kundens accept gemmes med en SHA-256-kontrolsum af det dokument, kunden så, og en afgjort bekræftelse kan aldrig ændres. Begge dele håndhæves af databasen.
- Hver samtale har en fast reference, der aldrig ændres, og som kan søges frem ved klage eller kontrol.
- Tre lag af revisionslog: CloudTrail for hele cloudkontoen (egen krypteret lagring, låst i 365 dage og med validering af logfilerne), pgAudit i databasen (365 dage) og revisions- og adgangsloggen i applikationen.

### C.5 Tilgængelighed og genoprettelse

- Databasen har automatiske sikkerhedskopier med mulighed for genoprettelse til et vilkårligt tidspunkt. I produktion kører databasen i to datacentre (Multi-AZ).
- Optagelser uploades i bidder, mens samtalen er i gang, så kun lidt går tabt, hvis browseren stopper.
- Alarmer for applikationen, API'et, baggrundsjobbene, netværket og databasen går til Hi4's driftsansvarlige.
- Infrastrukturen er defineret som kode og sættes i drift automatisk, uden manuelle ændringer i produktion. Databaseændringer sker kun som versionerede migreringer.

### C.6 Dataminimering og sletning

- Optagelse, transskription, AI-kontrol og notater slettes automatisk efter den opbevaringstid, Callcentret har valgt (3 til 12 måneder). Udløbne samtaler skjules med det samme og slettes af et baggrundsjob. Lagringen af lydfiler har desuden en regel, der sletter alt efter 400 dage.
- Hos Soniox slettes lyd og tekst, så snart teksten er hentet, og lyden i bidderne på 15 sekunder slettes, når bidden har fået tekst.
- Når fanelyd deles, stoppes billedet med det samme, så der ikke optages skærmbilleder.
- Underdatabehandlerne får kun det, de har brug for til opgaven (bilag B).
- Midlertidige logindata slettes efter en time.

### C.7 Organisatoriske foranstaltninger

- Hi4's administratorer har kun adgang med BankID eller passkey, og alt, hvad de gør på tværs af callcentre, logges.
- Ændringer i produktion kræver godkendelse, og automatiseringen har ingen gemte nøgler til cloudkontoen, kun kortlivet adgang.
- Kildekoden gennemgås, før den tages i brug, med automatiske tests, også af adgangsreglerne og sikkerheden på rækkeniveau.
- Callcentret underrettes om brud på persondatasikkerheden inden for 48 timer (punkt 10).
- Alle med adgang til personoplysningerne har tavshedspligt (punkt 6).
`,
};

export default dpa;
