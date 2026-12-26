import type { LegalText } from "../../documents";

// The terms of service in Norwegian, the source of the translations (src/legal/documents.ts).
const terms: LegalText = {
  title: "Vilkår for VeriQall",
  description:
    "Avtalevilkårene for callsentre som bruker VeriQall: tjenesten, kundens ansvar, KI, data, priser og betaling, ansvarsbegrensning og oppsigelse.",
  body: `
Disse vilkårene gjelder for bruk av VeriQall, en tjeneste fra {{company}} («Hi4»), for virksomheter som bruker VeriQall i næringsvirksomhet («Kunden»). VeriQall er ikke en tjeneste for forbrukere. Kundens egne kunder, som bekrefter et tilbud gjennom VeriQall, inngår ingen avtale med Hi4: avtalen om kjøpet er mellom dem og Kunden.

## 1. Avtalen {#avtalen}

1.1 Avtalen mellom Hi4 og Kunden består av:

1. tilbudet, bestillingen eller en annen skriftlig avtale om pris og omfang («Bestillingen»),
2. disse vilkårene,
3. [databehandleravtalen](/databehandleravtale),
4. fakturaene, med pakkene og modulene som er avtalt.

1.2 Ved motstrid gjelder dokumentene i rekkefølgen over. Databehandleravtalen går likevel alltid foran i spørsmål om personopplysninger.

1.3 Avtalen inngås når Kunden godtar vilkårene skriftlig eller elektronisk, eller tar VeriQall i bruk etter å ha fått dem. Den som godtar på vegne av Kunden, bekrefter at hen har fullmakt til det. Avtalen løper til den blir sagt opp etter punkt 15.

## 2. Tjenesten {#tjenesten}

2.1 VeriQall er en skytjeneste for callsentre som selger på telefon. Tjenesten omfatter blant annet opptak av samtaler i nettleseren, transkripsjon, kontroll av samtalen mot Kundens produktmaler med KI, notater, kundens bekreftelse av kjøp, dokumentasjon, klagehåndtering, dashboard og oppfølging av selgere. Hvilke moduler Kunden har, følger av Bestillingen og fakturaene.

2.2 Hi4 kan videreutvikle og endre tjenesten. Endringer som vesentlig svekker funksjoner Kunden betaler for, varsles minst 30 dager i forveien, og Kunden kan da si opp avtalen med virkning fra endringen.

2.3 Funksjoner som er merket som test eller beta, leveres som de er og kan endres eller fjernes uten varsel.

2.4 Tjenesten krever en oppdatert nettleser, mikrofon eller tilgang til fanelyd og en stabil internettforbindelse. Utstyr, nett og telefonsystem er Kundens ansvar.

## 3. Brukere og tilgang {#brukere}

3.1 Kunden får en administrator som inviterer brukerne, gir dem roller og fjerner tilgangen når den ikke lenger trengs. Brukerne logger inn med BankID, Vipps eller passkey. Innloggingen er personlig og skal ikke deles.

3.2 Kunden er ansvarlig for brukernes bruk av tjenesten som for sin egen, og for at bare de som skal ha tilgang, har det.

3.3 Kunden skal straks varsle Hi4 ved mistanke om uautorisert tilgang eller misbruk.

3.4 Hi4s administratorer bruker tilgangen til Kundens data bare når det trengs for å levere tjenesten, gi brukerstøtte, rette feil eller ivareta sikkerheten. All slik tilgang logges.

## 4. Kundens ansvar og akseptabel bruk {#kundens-ansvar}

4.1 Kunden er ansvarlig for at bruken av VeriQall er lovlig, og særlig for:

- at det finnes et rettslig grunnlag for å ta opp, transkribere og vurdere samtalene, og at kundene informeres om opptaket,
- at opptak og vurdering av ansattes samtaler er drøftet med og informert om til de ansatte etter arbeidsmiljøloven kapittel 9,
- at telefonsalget følger markedsføringsloven, angrerettloven og annet regelverk, blant annet reglene om Reservasjonsregisteret og om skriftlig bekreftelse av avtaler inngått på telefon,
- at produktmaler, priser og vilkår som legges inn i VeriQall, er riktige og lovlige,
- at innholdet Kunden legger inn, ikke krenker andres rettigheter.

4.2 Alt som blir sagt i en samtale, blir transkribert og lagret. Kunden skal derfor instruere selgerne om ikke å be om eller gjenta fødselsnummer, betalingskortnummer eller helseopplysninger og andre særlige kategorier av personopplysninger i samtalen.

4.3 Kunden skal ikke:

- forsøke å få tilgang til andres data eller omgå sikkerhetstiltak,
- teste sårbarheter eller belaste tjenesten unormalt uten skriftlig avtale med Hi4,
- kopiere, dekompilere eller etterligne tjenesten, eller videreselge den uten avtale,
- bruke tjenesten til ulovlige formål.

4.4 Hi4 kan sperre tilgangen helt eller delvis hvis bruken utgjør en sikkerhetsrisiko, er ulovlig eller er et vesentlig brudd på avtalen. Hi4 skal varsle Kunden så snart som mulig og åpne tilgangen igjen når grunnen er borte.

## 5. KI i tjenesten {#ki}

5.1 VeriQall bruker KI-modeller til transkripsjon, kontroll mot produktmalen, notater og vurdering av klager. Resultatene er hjelpemidler og kan inneholde feil, for eksempel ord som er hørt feil, eller punkter som er vurdert feil.

5.2 Kunden skal la en person vurdere resultatene før de brukes som grunnlag for avgjørelser som får følger for ansatte eller kunder, for eksempel i en klagesak eller i et arbeidsforhold. Resultatene er ikke juridiske råd.

5.3 Kunden er ansvarlig for hvordan resultatene brukes overfor egne ansatte og kunder, og for pliktene regelverket om kunstig intelligens legger på den som tar et KI-system i bruk.

5.4 Hi4 bruker ikke Kundens data til å trene KI-modeller, og skal sørge for at leverandørene ikke gjør det heller (databehandleravtalen punkt 5).

## 6. Kundens data {#data}

6.1 Kunden eier dataene Kunden og brukerne legger inn eller tar opp i VeriQall («Kundedata»). Hi4 kan behandle Kundedata så langt det trengs for å levere tjenesten, etter databehandleravtalen.

6.2 Hi4 kan bruke opplysninger om forbruk og drift, som antall samtaler, lydminutter og innlogginger, til å fakturere, sikre og forbedre tjenesten, og i anonymisert og samlet form til statistikk. Innholdet i samtaler, transkripsjoner og kunderegistre brukes ikke til dette.

6.3 Opptak, transkripsjoner, KI-kontroller og notater slettes automatisk når lagringstiden som er valgt for Kunden (3, 6, 9 eller 12 måneder), er ute. Hi4 tar sikkerhetskopier av databasen, men tjenesten er ikke et arkiv. Kunden er selv ansvarlig for å ta vare på det Kunden må oppbevare lenger.

## 7. Personvern og sikkerhet {#personvern}

7.1 Når Hi4 behandler personopplysninger på vegne av Kunden, er Hi4 databehandler og Kunden behandlingsansvarlig. [Databehandleravtalen](/databehandleravtale) er en del av avtalen.

7.2 For opplysninger Hi4 behandler som behandlingsansvarlig, for eksempel om kontaktpersoner, fakturering og sikkerhet, gjelder [personvernerklæringen](/personvern).

7.3 Hi4 sikrer tjenesten med tiltakene som er beskrevet i databehandleravtalen, vedlegg C.

## 8. Drift og brukerstøtte {#drift}

8.1 Hi4 skal levere tjenesten i samsvar med god bransjepraksis og arbeide for at den er tilgjengelig hele døgnet. Tjenesten leveres uten garantert oppetid, med mindre noe annet er avtalt i Bestillingen.

8.2 Planlagt vedlikehold gjøres så langt det er mulig utenom vanlig arbeidstid, og varsles i VeriQall når det kan merkes for brukerne.

8.3 Brukerstøtte gis på arbeidsdager (mandag til fredag), gjennom meldinger i VeriQall eller på e-post.

8.4 Feil Hi4 er ansvarlig for, rettes uten ugrunnet opphold. Feil som hindrer opptak eller innlogging, prioriteres.

## 9. Priser og betaling {#betaling}

9.1 Prisene følger av Bestillingen og er oppgitt uten merverdiavgift.

9.2 Faste priser faktureres på forskudd for hver periode, månedlig med mindre noe annet er avtalt. Pris etter forbruk, for eksempel per bekreftelse med BankID eller Vipps, faktureres etterskuddsvis. Fakturagebyr tas bare når det er avtalt i Bestillingen.

9.3 Fakturaen gir tilgang til tjenesten for perioden den gjelder. Betalingsfristen står på fakturaen. Ved forsinket betaling påløper forsinkelsesrente etter forsinkelsesrenteloven. Innsigelser mot en faktura må fremsettes innen forfall.

9.4 Er en faktura ikke betalt fem dager etter forfall, kan Hi4 stenge tilgangen til tjenesten til betalingen er registrert. Kundedata slettes ikke fordi tilgangen er stengt, men lagringstiden løper som vanlig. Når betalingen er registrert, åpnes tilgangen igjen.

9.5 Hi4 kan endre prisene med minst 60 dagers skriftlig varsel. Kunden kan da si opp avtalen med virkning fra endringen.

## 10. Prøveperiode {#provetid}

Hi4 kan gi Kunden en gratis prøveperiode. Den varer til datoen som er avtalt, og tilgangen stenges når den er over, med mindre det er inngått en avtale om betalt bruk. I prøveperioden leveres tjenesten som den er. Blir det ikke inngått en betalt avtale, behandles Kundedata som ved opphør (punkt 15.3).

## 11. Immaterielle rettigheter {#rettigheter}

11.1 Hi4 har alle rettigheter til VeriQall, blant annet programvaren, designet, dokumentasjonen og malene Hi4 lager. Kunden får en ikke-eksklusiv rett til å bruke tjenesten i avtaleperioden, til egne formål og med modulene som er avtalt.

11.2 Kunden har rettighetene til Kundedata og til produktmalene og notatmalene Kunden lager selv.

11.3 Forslag og tilbakemeldinger om tjenesten kan Hi4 bruke fritt.

## 12. Konfidensialitet {#konfidensialitet}

12.1 Partene skal behandle opplysninger de får om hverandres virksomhet, og som ikke er offentlig kjent, fortrolig, og bare bruke dem til å oppfylle avtalen. Plikten gjelder ikke opplysninger en part må gi etter lov eller pålegg fra myndighetene.

12.2 Taushetsplikten gjelder også etter at avtalen er opphørt. For personopplysninger gjelder databehandleravtalen.

## 13. Ansvar og ansvarsbegrensning {#ansvar}

13.1 En part som bryter avtalen, er ansvarlig for det direkte tapet den andre parten får som følge av bruddet, innenfor begrensningene i dette punktet.

13.2 Ingen av partene er ansvarlig for indirekte tap, som tapt fortjeneste, tapt omsetning, tap av data som kunne vært gjenopprettet med rimelige tiltak, eller krav fra tredjeparter.

13.3 Hi4s samlede ansvar etter avtalen er begrenset til det Kunden har betalt for tjenesten de siste 12 månedene før tapet oppsto.

13.4 Begrensningene gjelder ikke ved forsett eller grov uaktsomhet, og de begrenser ikke ansvaret overfor de registrerte etter GDPR artikkel 82.

13.5 Kunden er ansvarlig for krav som skyldes at Kundens bruk av tjenesten, eller innholdet Kunden legger inn, er ulovlig.

13.6 Krav må fremsettes skriftlig innen rimelig tid etter at parten oppdaget eller burde ha oppdaget forholdet, og senest 12 måneder etter.

## 14. Force majeure {#force-majeure}

Ingen av partene er ansvarlig for forsinkelser eller mangler som skyldes forhold utenfor partens kontroll, som parten ikke kunne forutse og ikke med rimelighet kunne unngå eller overvinne, for eksempel krig, naturkatastrofer, omfattende strømbrudd eller brudd i offentlige nett. Parten skal varsle den andre uten ugrunnet opphold. Varer forholdet i mer enn 30 dager, kan hver part si opp avtalen med umiddelbar virkning.

## 15. Varighet, oppsigelse og opphør {#oppsigelse}

15.1 Hver part kan si opp avtalen skriftlig med minst 30 dagers varsel, med virkning fra slutten av en fakturert periode, med mindre Bestillingen sier noe annet. Det som er betalt for perioden, betales ikke tilbake, med mindre Kunden sier opp etter punkt 2.2 eller 9.5, eller databehandleravtalen punkt 11.2. Da betales det tilbake for tiden etter at oppsigelsen får virkning.

15.2 Hver part kan heve avtalen med umiddelbar virkning ved et vesentlig brudd som ikke er rettet innen 30 dager etter skriftlig varsel, eller hvis den andre parten går konkurs eller på annen måte ikke kan betale sine forpliktelser.

15.3 Når avtalen opphører, stenges tilgangen. Kunden kan i 30 dager etter opphøret be om å få utlevert Kundedata i et vanlig, maskinlesbart format. Deretter slettes Kundedata etter databehandleravtalen punkt 13, senest 90 dager etter opphøret, med mindre loven krever at opplysningene oppbevares.

15.4 Punktene om konfidensialitet, ansvar, sletting og lovvalg gjelder også etter at avtalen er opphørt.

## 16. Endringer i vilkårene {#endringer}

Hi4 kan endre vilkårene. Endringer varsles Kunden skriftlig, i VeriQall eller på e-post, minst 30 dager før de trer i kraft. Er en endring til ugunst for Kunden, kan Kunden si opp avtalen med virkning fra endringen. Endringer som kreves av lov eller myndigheter, kan tre i kraft tidligere.

## 17. Underleverandører og overdragelse {#overdragelse}

17.1 Hi4 kan bruke underleverandører for å levere tjenesten og er ansvarlig for dem som for seg selv. Underleverandører som behandler personopplysninger, står i databehandleravtalen, vedlegg B.

17.2 Ingen av partene kan overdra avtalen uten den andre partens samtykke. Hi4 kan likevel overdra den til et selskap i samme konsern eller i forbindelse med salg av virksomheten, med skriftlig varsel til Kunden.

## 18. Lovvalg og tvister {#tvister}

Avtalen er underlagt norsk rett. Tvister skal først søkes løst gjennom forhandlinger. Lykkes ikke det, avgjøres tvisten av de ordinære domstolene, med Hi4s alminnelige verneting som avtalt verneting.

## 19. Kontakt {#kontakt}

- {{company}}, organisasjonsnummer {{orgNumber}}
- Adresse: {{address}}
- E-post: {{email}}
`,
};

export default terms;
