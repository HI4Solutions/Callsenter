import type { LegalText } from "../../documents";

// The terms of service in Swedish, translated from the Norwegian source (src/legal/documents.ts).
const terms: LegalText = {
  title: "Villkor för VeriQall",
  description:
    "Avtalsvillkoren för callcenter som använder VeriQall: tjänsten, kundens ansvar, AI, data, priser och betalning, ansvarsbegränsning och uppsägning.",
  body: `
Dessa villkor gäller för användning av VeriQall, en tjänst från {{company}} (”Hi4”), för verksamheter som använder VeriQall i näringsverksamhet (”Kunden”). VeriQall är inte en tjänst för konsumenter. Kundens egna kunder, som bekräftar ett erbjudande via VeriQall, ingår inget avtal med Hi4: avtalet om köpet är mellan dem och Kunden.

## 1. Avtalet {#avtalen}

1.1 Avtalet mellan Hi4 och Kunden består av:

1. offerten, beställningen eller ett annat skriftligt avtal om pris och omfattning (”Beställningen”),
2. dessa villkor,
3. [personuppgiftsbiträdesavtalet](/databehandleravtale),
4. fakturorna, med de paket och moduler som har avtalats.

1.2 Vid motstridighet gäller dokumenten i den ordning de anges ovan. Personuppgiftsbiträdesavtalet har dock alltid företräde i frågor om personuppgifter.

1.3 Avtalet ingås när Kunden godkänner villkoren skriftligt eller elektroniskt, eller börjar använda VeriQall efter att ha fått dem. Den som godkänner för Kundens räkning bekräftar att hen har fullmakt till det. Avtalet löper tills det sägs upp enligt punkt 15.

## 2. Tjänsten {#tjenesten}

2.1 VeriQall är en molntjänst för callcenter som säljer per telefon. Tjänsten omfattar bland annat inspelning av samtal i webbläsaren, transkribering, kontroll av samtalet mot Kundens produktmallar med AI, anteckningar, kundens bekräftelse av köp, dokumentation, klagomålshantering, dashboard och uppföljning av säljare. Vilka moduler Kunden har framgår av Beställningen och fakturorna.

2.2 Hi4 kan vidareutveckla och ändra tjänsten. Ändringar som väsentligt försämrar funktioner som Kunden betalar för meddelas minst 30 dagar i förväg, och Kunden kan då säga upp avtalet med verkan från ändringen.

2.3 Funktioner som är märkta som test eller beta levereras i befintligt skick och kan ändras eller tas bort utan förvarning.

2.4 Tjänsten kräver en uppdaterad webbläsare, mikrofon eller åtkomst till flikljud och en stabil internetanslutning. Utrustning, nät och telefonisystem är Kundens ansvar.

## 3. Användare och åtkomst {#brukere}

3.1 Kunden får en administratör som bjuder in användarna, ger dem roller och tar bort åtkomsten när den inte längre behövs. Användarna loggar in med BankID, Vipps eller passkey. Inloggningen är personlig och får inte delas.

3.2 Kunden ansvarar för användarnas nyttjande av tjänsten som för sitt eget, och för att bara de som ska ha åtkomst har det.

3.3 Kunden ska omedelbart underrätta Hi4 vid misstanke om obehörig åtkomst eller missbruk.

3.4 Hi4:s administratörer använder åtkomsten till Kundens data bara när det behövs för att leverera tjänsten, ge support, rätta fel eller upprätthålla säkerheten. All sådan åtkomst loggas.

## 4. Kundens ansvar och acceptabel användning {#kundens-ansvar}

4.1 Kunden ansvarar för att användningen av VeriQall är laglig, och särskilt för:

- att det finns en rättslig grund för att spela in, transkribera och bedöma samtalen, och att kunderna informeras om inspelningen,
- att inspelning och bedömning av anställdas samtal har diskuterats med och meddelats de anställda enligt kapitel 9 i den norska arbetsmiljölagen (arbeidsmiljøloven),
- att telefonförsäljningen följer den norska marknadsföringslagen (markedsføringsloven), den norska ångerrättslagen (angrerettloven) och annat regelverk, bland annat reglerna om det norska registret för spärr mot direktmarknadsföring (Reservasjonsregisteret) och om skriftlig bekräftelse av avtal som ingåtts per telefon,
- att produktmallar, priser och villkor som läggs in i VeriQall är korrekta och lagliga,
- att innehållet som Kunden lägger in inte gör intrång i andras rättigheter.

4.2 Allt som sägs i ett samtal transkriberas och lagras. Kunden ska därför instruera säljarna att inte be om eller upprepa personnummer, betalkortsnummer eller hälsouppgifter och andra särskilda kategorier av personuppgifter i samtalet.

4.3 Kunden får inte:

- försöka få åtkomst till andras data eller kringgå säkerhetsåtgärder,
- testa sårbarheter eller belasta tjänsten onormalt utan skriftligt avtal med Hi4,
- kopiera, dekompilera eller efterlikna tjänsten, eller sälja den vidare utan avtal,
- använda tjänsten för olagliga ändamål.

4.4 Hi4 kan spärra åtkomsten helt eller delvis om användningen utgör en säkerhetsrisk, är olaglig eller är ett väsentligt brott mot avtalet. Hi4 ska underrätta Kunden så snart som möjligt och öppna åtkomsten igen när skälet inte längre finns.

## 5. AI i tjänsten {#ki}

5.1 VeriQall använder AI-modeller för transkribering, kontroll mot produktmallen, anteckningar och bedömning av klagomål. Resultaten är hjälpmedel och kan innehålla fel, till exempel ord som har uppfattats fel eller punkter som har bedömts fel.

5.2 Kunden ska låta en person bedöma resultaten innan de används som underlag för beslut som får följder för anställda eller kunder, till exempel i ett klagomålsärende eller i ett anställningsförhållande. Resultaten är inte juridisk rådgivning.

5.3 Kunden ansvarar för hur resultaten används gentemot egna anställda och kunder, och för de skyldigheter som regelverket om artificiell intelligens lägger på den som tar ett AI-system i bruk.

5.4 Hi4 använder inte Kundens data för att träna AI-modeller och ska se till att leverantörerna inte heller gör det (personuppgiftsbiträdesavtalet punkt 5).

## 6. Kundens data {#data}

6.1 Kunden äger de data som Kunden och användarna lägger in eller spelar in i VeriQall (”Kunddata”). Hi4 kan behandla Kunddata i den utsträckning det behövs för att leverera tjänsten, enligt personuppgiftsbiträdesavtalet.

6.2 Hi4 kan använda uppgifter om förbrukning och drift, som antal samtal, ljudminuter och inloggningar, för att fakturera, säkra och förbättra tjänsten, och i anonymiserad och sammanställd form för statistik. Innehållet i samtal, transkriberingar och kundregister används inte till detta.

6.3 Inspelningar, transkriberingar, AI-kontroller och anteckningar raderas automatiskt när den lagringstid som har valts för Kunden (3, 6, 9 eller 12 månader) har gått ut. Hi4 tar säkerhetskopior av databasen, men tjänsten är inte ett arkiv. Kunden ansvarar själv för att spara det som Kunden måste bevara längre.

## 7. Dataskydd och säkerhet {#personvern}

7.1 När Hi4 behandlar personuppgifter för Kundens räkning är Hi4 personuppgiftsbiträde och Kunden personuppgiftsansvarig. [Personuppgiftsbiträdesavtalet](/databehandleravtale) är en del av avtalet.

7.2 För uppgifter som Hi4 behandlar som personuppgiftsansvarig, till exempel om kontaktpersoner, fakturering och säkerhet, gäller [integritetspolicyn](/personvern).

7.3 Hi4 skyddar tjänsten med de åtgärder som beskrivs i personuppgiftsbiträdesavtalet, bilaga C.

## 8. Drift och support {#drift}

8.1 Hi4 ska leverera tjänsten i enlighet med god branschpraxis och verka för att den är tillgänglig dygnet runt. Tjänsten levereras utan garanterad upptid, om inte annat har avtalats i Beställningen.

8.2 Planerat underhåll görs så långt det är möjligt utanför ordinarie arbetstid och meddelas i VeriQall när det kan märkas för användarna.

8.3 Support ges på arbetsdagar (måndag till fredag), via meddelanden i VeriQall eller via e-post.

8.4 Fel som Hi4 ansvarar för rättas utan onödigt dröjsmål. Fel som hindrar inspelning eller inloggning prioriteras.

## 9. Priser och betalning {#betaling}

9.1 Priserna framgår av Beställningen och anges exklusive mervärdesskatt.

9.2 Fasta priser faktureras i förskott för varje period, månadsvis om inte annat har avtalats. Pris efter förbrukning, till exempel per bekräftelse med BankID eller Vipps, faktureras i efterskott. Fakturaavgift tas bara ut när det har avtalats i Beställningen.

9.3 Fakturan ger åtkomst till tjänsten för den period den avser. Betalningsfristen står på fakturan. Vid försenad betalning utgår dröjsmålsränta enligt den norska dröjsmålsräntelagen (forsinkelsesrenteloven). Invändningar mot en faktura måste framföras senast på förfallodagen.

9.4 Är en faktura inte betald fem dagar efter förfallodagen kan Hi4 stänga åtkomsten till tjänsten tills betalningen har registrerats. Kunddata raderas inte för att åtkomsten är stängd, men lagringstiden löper som vanligt. När betalningen har registrerats öppnas åtkomsten igen.

9.5 Hi4 kan ändra priserna med minst 60 dagars skriftligt varsel. Kunden kan då säga upp avtalet med verkan från ändringen.

## 10. Provperiod {#provetid}

Hi4 kan ge Kunden en kostnadsfri provperiod. Den varar till det datum som har avtalats, och åtkomsten stängs när den är slut, om inte ett avtal om betald användning har ingåtts. Under provperioden levereras tjänsten i befintligt skick. Ingås inget betalt avtal behandlas Kunddata som vid upphörande (punkt 15.3).

## 11. Immateriella rättigheter {#rettigheter}

11.1 Hi4 har alla rättigheter till VeriQall, bland annat programvaran, designen, dokumentationen och de mallar som Hi4 skapar. Kunden får en icke-exklusiv rätt att använda tjänsten under avtalsperioden, för egna ändamål och med de moduler som har avtalats.

11.2 Kunden har rättigheterna till Kunddata och till de produktmallar och anteckningsmallar som Kunden själv skapar.

11.3 Förslag och återkoppling om tjänsten kan Hi4 använda fritt.

## 12. Sekretess {#konfidensialitet}

12.1 Parterna ska behandla uppgifter som de får om varandras verksamhet, och som inte är allmänt kända, konfidentiellt och bara använda dem för att fullgöra avtalet. Skyldigheten gäller inte uppgifter som en part måste lämna enligt lag eller föreläggande från myndigheter.

12.2 Tystnadsplikten gäller även efter att avtalet har upphört. För personuppgifter gäller personuppgiftsbiträdesavtalet.

## 13. Ansvar och ansvarsbegränsning {#ansvar}

13.1 En part som bryter mot avtalet ansvarar för den direkta förlust som den andra parten lider till följd av avtalsbrottet, inom begränsningarna i denna punkt.

13.2 Ingen av parterna ansvarar för indirekt förlust, såsom utebliven vinst, förlorad omsättning, förlust av data som hade kunnat återställas med rimliga åtgärder, eller krav från tredje part.

13.3 Hi4:s sammanlagda ansvar enligt avtalet är begränsat till det som Kunden har betalat för tjänsten under de senaste 12 månaderna innan förlusten uppstod.

13.4 Begränsningarna gäller inte vid uppsåt eller grov vårdslöshet, och de begränsar inte ansvaret gentemot de registrerade enligt GDPR artikel 82.

13.5 Kunden ansvarar för krav som beror på att Kundens användning av tjänsten, eller innehållet som Kunden lägger in, är olagligt.

13.6 Krav måste framställas skriftligen inom skälig tid efter att parten upptäckte eller borde ha upptäckt förhållandet, och senast 12 månader därefter.

## 14. Force majeure {#force-majeure}

Ingen av parterna ansvarar för förseningar eller brister som beror på omständigheter utanför partens kontroll, som parten inte kunde förutse och inte rimligen kunde undvika eller övervinna, till exempel krig, naturkatastrofer, omfattande strömavbrott eller avbrott i allmänna nät. Parten ska underrätta den andra utan onödigt dröjsmål. Varar omständigheten i mer än 30 dagar kan vardera parten säga upp avtalet med omedelbar verkan.

## 15. Avtalstid, uppsägning och upphörande {#oppsigelse}

15.1 Vardera parten kan säga upp avtalet skriftligen med minst 30 dagars varsel, med verkan från slutet av en fakturerad period, om inte Beställningen anger något annat. Det som har betalats för perioden betalas inte tillbaka, om inte Kunden säger upp avtalet enligt punkt 2.2 eller 9.5, eller enligt personuppgiftsbiträdesavtalet punkt 11.2. Då betalas det tillbaka för tiden efter att uppsägningen får verkan.

15.2 Vardera parten kan häva avtalet med omedelbar verkan vid ett väsentligt avtalsbrott som inte har rättats inom 30 dagar efter skriftligt varsel, eller om den andra parten går i konkurs eller på annat sätt inte kan betala sina förpliktelser.

15.3 När avtalet upphör stängs åtkomsten. Kunden kan i 30 dagar efter upphörandet begära att få ut Kunddata i ett vanligt, maskinläsbart format. Därefter raderas Kunddata enligt personuppgiftsbiträdesavtalet punkt 13, senast 90 dagar efter upphörandet, om inte lagen kräver att uppgifterna bevaras.

15.4 Punkterna om sekretess, ansvar, radering och lagval gäller även efter att avtalet har upphört.

## 16. Ändringar i villkoren {#endringer}

Hi4 kan ändra villkoren. Ändringar meddelas Kunden skriftligen, i VeriQall eller via e-post, minst 30 dagar innan de träder i kraft. Är en ändring till nackdel för Kunden kan Kunden säga upp avtalet med verkan från ändringen. Ändringar som krävs enligt lag eller av myndigheter kan träda i kraft tidigare.

## 17. Underleverantörer och överlåtelse {#overdragelse}

17.1 Hi4 kan anlita underleverantörer för att leverera tjänsten och ansvarar för dem som för sig själv. Underleverantörer som behandlar personuppgifter anges i personuppgiftsbiträdesavtalet, bilaga B.

17.2 Ingen av parterna får överlåta avtalet utan den andra partens samtycke. Hi4 får dock överlåta det till ett bolag i samma koncern eller i samband med försäljning av verksamheten, med skriftligt varsel till Kunden.

## 18. Lagval och tvister {#tvister}

Avtalet är underkastat norsk rätt. Parterna ska först försöka lösa tvister genom förhandlingar. Lyckas inte det avgörs tvisten av allmän domstol, och avtalat forum är domstolen där Hi4 har sitt säte (Hi4:s allmänna forum).

## 19. Kontakt {#kontakt}

- {{company}}, organisationsnummer {{orgNumber}}
- Adress: {{address}}
- E-post: {{email}}
`,
};

export default terms;
