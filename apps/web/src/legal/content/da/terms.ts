import type { LegalText } from "../../documents";

// The terms of service in Danish, translated from the Norwegian source (src/legal/documents.ts).
const terms: LegalText = {
  title: "Vilkår for VeriQall",
  description:
    "Aftalevilkårene for callcentre, der bruger VeriQall: tjenesten, kundens ansvar, AI, data, priser og betaling, ansvarsbegrænsning og opsigelse.",
  body: `
Disse vilkår gælder for brug af VeriQall, en tjeneste fra {{company}} (»Hi4«), for virksomheder, der bruger VeriQall i erhvervsøjemed (»Kunden«). VeriQall er ikke en tjeneste for forbrugere. Kundens egne kunder, der bekræfter et tilbud gennem VeriQall, indgår ingen aftale med Hi4: aftalen om købet er mellem dem og Kunden.

## 1. Aftalen {#avtalen}

1.1 Aftalen mellem Hi4 og Kunden består af:

1. tilbuddet, bestillingen eller en anden skriftlig aftale om pris og omfang (»Bestillingen«),
2. disse vilkår,
3. [databehandleraftalen](/databehandleravtale),
4. fakturaerne med de pakker og moduler, der er aftalt.

1.2 Ved modstrid gælder dokumenterne i den ovenstående rækkefølge. Databehandleraftalen går dog altid forud i spørgsmål om personoplysninger.

1.3 Aftalen indgås, når Kunden accepterer vilkårene skriftligt eller elektronisk eller tager VeriQall i brug efter at have modtaget dem. Den, der accepterer på Kundens vegne, bekræfter at have fuldmagt hertil. Aftalen løber, indtil den bliver opsagt efter punkt 15.

## 2. Tjenesten {#tjenesten}

2.1 VeriQall er en cloudtjeneste for callcentre, der sælger pr. telefon. Tjenesten omfatter blandt andet optagelse af samtaler i browseren, transskription, kontrol af samtalen mod Kundens produktskabeloner med AI, notater, kundens bekræftelse af køb, dokumentation, klagehåndtering, dashboard og opfølgning på sælgere. Hvilke moduler Kunden har, fremgår af Bestillingen og fakturaerne.

2.2 Hi4 kan videreudvikle og ændre tjenesten. Ændringer, der væsentligt forringer funktioner, som Kunden betaler for, varsles mindst 30 dage i forvejen, og Kunden kan da opsige aftalen med virkning fra ændringen.

2.3 Funktioner, der er markeret som test eller beta, leveres, som de er, og kan ændres eller fjernes uden varsel.

2.4 Tjenesten kræver en opdateret browser, mikrofon eller adgang til fanelyd og en stabil internetforbindelse. Udstyr, netværk og telefonsystem er Kundens ansvar.

## 3. Brugere og adgang {#brukere}

3.1 Kunden får en administrator, der inviterer brugerne, giver dem roller og fjerner adgangen, når den ikke længere er nødvendig. Brugerne logger ind med BankID, Vipps eller passkey. Login er personligt og må ikke deles.

3.2 Kunden er ansvarlig for brugernes brug af tjenesten som for sin egen og for, at kun de, der skal have adgang, har det.

3.3 Kunden skal straks underrette Hi4 ved mistanke om uautoriseret adgang eller misbrug.

3.4 Hi4's administratorer bruger kun adgangen til Kundens data, når det er nødvendigt for at levere tjenesten, yde support, rette fejl eller varetage sikkerheden. Al sådan adgang logges.

## 4. Kundens ansvar og acceptabel brug {#kundens-ansvar}

4.1 Kunden er ansvarlig for, at brugen af VeriQall er lovlig, og navnlig for:

- at der er et retsgrundlag for at optage, transskribere og vurdere samtalerne, og at kunderne informeres om optagelsen,
- at optagelse og vurdering af ansattes samtaler er drøftet med og meddelt de ansatte efter kapitel 9 i den norske arbejdsmiljølov (arbeidsmiljøloven),
- at telefonsalget overholder den norske markedsføringslov (markedsføringsloven), den norske lov om fortrydelsesret (angrerettloven) og andre regler, blandt andet reglerne om det norske register, hvor man kan frabede sig telefonsalg (Reservasjonsregisteret), og om skriftlig bekræftelse af aftaler indgået pr. telefon,
- at produktskabeloner, priser og vilkår, der lægges ind i VeriQall, er korrekte og lovlige,
- at det indhold, Kunden lægger ind, ikke krænker andres rettigheder.

4.2 Alt, hvad der bliver sagt i en samtale, bliver transskriberet og gemt. Kunden skal derfor instruere sælgerne om ikke at bede om eller gentage personnummer, betalingskortnummer eller helbredsoplysninger og andre særlige kategorier af personoplysninger i samtalen.

4.3 Kunden må ikke:

- forsøge at få adgang til andres data eller omgå sikkerhedsforanstaltninger,
- teste sårbarheder eller belaste tjenesten unormalt uden skriftlig aftale med Hi4,
- kopiere, dekompilere eller efterligne tjenesten eller videresælge den uden aftale,
- bruge tjenesten til ulovlige formål.

4.4 Hi4 kan spærre adgangen helt eller delvist, hvis brugen udgør en sikkerhedsrisiko, er ulovlig eller er en væsentlig misligholdelse af aftalen. Hi4 skal underrette Kunden hurtigst muligt og åbne adgangen igen, når grunden er bortfaldet.

## 5. AI i tjenesten {#ki}

5.1 VeriQall bruger AI-modeller til transskription, kontrol mod produktskabelonen, notater og vurdering af klager. Resultaterne er hjælpemidler og kan indeholde fejl, for eksempel ord, der er hørt forkert, eller punkter, der er vurderet forkert.

5.2 Kunden skal lade en person vurdere resultaterne, før de bruges som grundlag for afgørelser, der får konsekvenser for ansatte eller kunder, for eksempel i en klagesag eller i et ansættelsesforhold. Resultaterne er ikke juridisk rådgivning.

5.3 Kunden er ansvarlig for, hvordan resultaterne bruges over for egne ansatte og kunder, og for de forpligtelser, som reglerne om kunstig intelligens pålægger den, der tager et AI-system i brug.

5.4 Hi4 bruger ikke Kundens data til at træne AI-modeller og skal sørge for, at leverandørerne heller ikke gør det (databehandleraftalens punkt 5).

## 6. Kundens data {#data}

6.1 Kunden ejer de data, som Kunden og brugerne lægger ind eller optager i VeriQall (»Kundedata«). Hi4 kan behandle Kundedata, i det omfang det er nødvendigt for at levere tjenesten, efter databehandleraftalen.

6.2 Hi4 kan bruge oplysninger om forbrug og drift, som antal samtaler, lydminutter og logins, til at fakturere, sikre og forbedre tjenesten og i anonymiseret og samlet form til statistik. Indholdet i samtaler, transskriptioner og kunderegistre bruges ikke til dette.

6.3 Optagelser, transskriptioner, AI-kontroller og notater slettes automatisk, når den opbevaringstid, der er valgt for Kunden (3, 6, 9 eller 12 måneder), er udløbet. Hi4 tager sikkerhedskopier af databasen, men tjenesten er ikke et arkiv. Kunden er selv ansvarlig for at gemme det, som Kunden skal opbevare i længere tid.

## 7. Databeskyttelse og sikkerhed {#personvern}

7.1 Når Hi4 behandler personoplysninger på Kundens vegne, er Hi4 databehandler og Kunden dataansvarlig. [Databehandleraftalen](/databehandleravtale) er en del af aftalen.

7.2 For oplysninger, som Hi4 behandler som dataansvarlig, for eksempel om kontaktpersoner, fakturering og sikkerhed, gælder [privatlivspolitikken](/personvern).

7.3 Hi4 sikrer tjenesten med de foranstaltninger, der er beskrevet i databehandleraftalens bilag C.

## 8. Drift og support {#drift}

8.1 Hi4 skal levere tjenesten i overensstemmelse med god branchepraksis og arbejde for, at den er tilgængelig døgnet rundt. Tjenesten leveres uden garanteret oppetid, medmindre andet er aftalt i Bestillingen.

8.2 Planlagt vedligeholdelse udføres så vidt muligt uden for normal arbejdstid og varsles i VeriQall, når det kan mærkes af brugerne.

8.3 Support ydes på arbejdsdage (mandag til fredag) via beskeder i VeriQall eller pr. e-mail.

8.4 Fejl, som Hi4 er ansvarlig for, rettes uden unødig forsinkelse. Fejl, der forhindrer optagelse eller login, prioriteres.

## 9. Priser og betaling {#betaling}

9.1 Priserne fremgår af Bestillingen og er angivet eksklusive moms.

9.2 Faste priser faktureres forud for hver periode, månedligt, medmindre andet er aftalt. Pris efter forbrug, for eksempel pr. bekræftelse med BankID eller Vipps, faktureres bagud. Fakturagebyr opkræves kun, når det er aftalt i Bestillingen.

9.3 Fakturaen giver adgang til tjenesten i den periode, den gælder for. Betalingsfristen står på fakturaen. Ved forsinket betaling påløber der morarente efter den norske lov om renter ved forsinket betaling (forsinkelsesrenteloven). Indsigelser mod en faktura skal fremsættes inden forfald.

9.4 Er en faktura ikke betalt fem dage efter forfald, kan Hi4 lukke adgangen til tjenesten, indtil betalingen er registreret. Kundedata slettes ikke som følge af, at adgangen er lukket, men opbevaringstiden løber som normalt. Når betalingen er registreret, åbnes adgangen igen.

9.5 Hi4 kan ændre priserne med mindst 60 dages skriftligt varsel. Kunden kan da opsige aftalen med virkning fra ændringen.

## 10. Prøveperiode {#provetid}

Hi4 kan give Kunden en gratis prøveperiode. Den varer til den aftalte dato, og adgangen lukkes, når den er slut, medmindre der er indgået en aftale om betalt brug. I prøveperioden leveres tjenesten, som den er. Bliver der ikke indgået en betalt aftale, behandles Kundedata som ved ophør (punkt 15.3).

## 11. Immaterielle rettigheder {#rettigheter}

11.1 Hi4 har alle rettigheder til VeriQall, blandt andet softwaren, designet, dokumentationen og de skabeloner, Hi4 laver. Kunden får en ikke-eksklusiv ret til at bruge tjenesten i aftaleperioden, til egne formål og med de moduler, der er aftalt.

11.2 Kunden har rettighederne til Kundedata og til de produktskabeloner og notatskabeloner, Kunden selv laver.

11.3 Forslag og feedback om tjenesten kan Hi4 bruge frit.

## 12. Fortrolighed {#konfidensialitet}

12.1 Parterne skal behandle oplysninger, som de får om hinandens virksomhed, og som ikke er offentligt kendte, fortroligt og kun bruge dem til at opfylde aftalen. Pligten gælder ikke oplysninger, som en part skal give efter lov eller påbud fra myndighederne.

12.2 Tavshedspligten gælder også, efter at aftalen er ophørt. For personoplysninger gælder databehandleraftalen.

## 13. Ansvar og ansvarsbegrænsning {#ansvar}

13.1 En part, der misligholder aftalen, er ansvarlig for det direkte tab, som den anden part lider som følge af misligholdelsen, inden for begrænsningerne i dette punkt.

13.2 Ingen af parterne er ansvarlig for indirekte tab, som tabt fortjeneste, tabt omsætning, tab af data, der kunne have været genoprettet med rimelige foranstaltninger, eller krav fra tredjeparter.

13.3 Hi4's samlede ansvar efter aftalen er begrænset til det, Kunden har betalt for tjenesten i de seneste 12 måneder, før tabet opstod.

13.4 Begrænsningerne gælder ikke ved forsæt eller grov uagtsomhed, og de begrænser ikke ansvaret over for de registrerede efter GDPR artikel 82.

13.5 Kunden er ansvarlig for krav, der skyldes, at Kundens brug af tjenesten, eller det indhold, Kunden lægger ind, er i strid med loven.

13.6 Krav skal fremsættes skriftligt inden rimelig tid, efter at parten opdagede eller burde have opdaget forholdet, og senest 12 måneder efter.

## 14. Force majeure {#force-majeure}

Ingen af parterne er ansvarlig for forsinkelser eller mangler, der skyldes forhold uden for partens kontrol, som parten ikke kunne forudse og ikke med rimelighed kunne undgå eller overvinde, for eksempel krig, naturkatastrofer, omfattende strømafbrydelser eller afbrydelser i offentlige net. Parten skal underrette den anden part uden unødig forsinkelse. Varer forholdet i mere end 30 dage, kan hver part opsige aftalen med øjeblikkelig virkning.

## 15. Varighed, opsigelse og ophør {#oppsigelse}

15.1 Hver part kan opsige aftalen skriftligt med mindst 30 dages varsel med virkning fra udgangen af en faktureret periode, medmindre andet fremgår af Bestillingen. Det, der er betalt for perioden, tilbagebetales ikke, medmindre Kunden opsiger aftalen efter punkt 2.2 eller 9.5 eller efter databehandleraftalens punkt 11.2. I så fald tilbagebetales det, der er betalt for tiden, efter at opsigelsen får virkning.

15.2 Hver part kan ophæve aftalen med øjeblikkelig virkning ved en væsentlig misligholdelse, der ikke er afhjulpet inden for 30 dage efter skriftligt varsel, eller hvis den anden part går konkurs eller på anden måde ikke kan betale sine forpligtelser.

15.3 Når aftalen ophører, lukkes adgangen. Kunden kan i 30 dage efter ophøret anmode om at få Kundedata udleveret i et almindeligt, maskinlæsbart format. Derefter slettes Kundedata efter databehandleraftalens punkt 13, senest 90 dage efter ophøret, medmindre loven kræver, at oplysningerne opbevares.

15.4 Punkterne om fortrolighed, ansvar, sletning og lovvalg gælder også, efter at aftalen er ophørt.

## 16. Ændringer i vilkårene {#endringer}

Hi4 kan ændre vilkårene. Kunden får skriftligt varsel om ændringer, i VeriQall eller pr. e-mail, mindst 30 dage før de træder i kraft. Er en ændring til ugunst for Kunden, kan Kunden opsige aftalen med virkning fra ændringen. Ændringer, der kræves af lov eller myndigheder, kan træde i kraft tidligere.

## 17. Underleverandører og overdragelse {#overdragelse}

17.1 Hi4 kan bruge underleverandører til at levere tjenesten og er ansvarlig for dem som for sig selv. Underleverandører, der behandler personoplysninger, står i databehandleraftalens bilag B.

17.2 Ingen af parterne kan overdrage aftalen uden den anden parts samtykke. Hi4 kan dog overdrage den til et selskab i samme koncern eller i forbindelse med salg af virksomheden, med skriftligt varsel til Kunden.

## 18. Lovvalg og tvister {#tvister}

Aftalen er underlagt norsk ret. Tvister skal først søges løst gennem forhandlinger. Lykkes det ikke, afgøres tvisten af de almindelige domstole med Hi4's hjemting som aftalt værneting.

## 19. Kontakt {#kontakt}

- {{company}}, organisationsnummer {{orgNumber}}
- Adresse: {{address}}
- E-mail: {{email}}
`,
};

export default terms;
