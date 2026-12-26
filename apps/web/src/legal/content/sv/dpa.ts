import type { LegalText } from "../../documents";

// The data processing agreement in Swedish, translated from the Norwegian source (src/legal/documents.ts).
const dpa: LegalText = {
  title: "Personuppgiftsbiträdesavtal",
  description:
    "Personuppgiftsbiträdesavtalet enligt GDPR artikel 28 mellan callcentret och Hi4 Solutions AS för VeriQall: behandlingen, underbiträdena och säkerhetsåtgärderna.",
  body: `
Detta personuppgiftsbiträdesavtal (”Avtalet”) gäller mellan den verksamhet som använder VeriQall (”Callcentret”), som personuppgiftsansvarig, och {{company}}, organisationsnummer {{orgNumber}} (”Hi4”), som personuppgiftsbiträde. Avtalet är en del av [villkoren för VeriQall](/vilkar) (”Huvudavtalet”) och ingås tillsammans med dem. Det uppfyller kraven i GDPR artikel 28.3.

## 1. Bakgrund och syfte {#bakgrunn}

1.1 Genom Huvudavtalet behandlar Hi4 personuppgifter för Callcentrets räkning.

1.2 Avtalet reglerar denna behandling och ska säkerställa att den sker i enlighet med den norska personuppgiftslagen (personopplysningsloven) och förordning (EU) 2016/679 (”GDPR”).

1.3 Vid motstridighet har Avtalet företräde framför Huvudavtalet i frågor om behandling av personuppgifter.

## 2. Definitioner {#definisjoner}

Begreppen ”personuppgifter”, ”behandling”, ”personuppgiftsansvarig”, ”personuppgiftsbiträde”, ”den registrerade”, ”personuppgiftsincident” och ”tillsynsmyndighet” har samma betydelse som i GDPR artikel 4. ”Underbiträde” är ett personuppgiftsbiträde som Hi4 anlitar för att behandla personuppgifter för Callcentrets räkning.

## 3. Behandlingens föremål, varaktighet, art och ändamål {#gjenstand}

3.1 Behandlingens föremål, art och ändamål, kategorierna av registrerade och kategorierna av personuppgifter anges i bilaga A.

3.2 Behandlingen pågår så länge Huvudavtalet löper, och därefter tills personuppgifterna har raderats eller återlämnats enligt punkt 13.

## 4. Callcentrets ansvar och instruktioner {#instrukser}

4.1 Callcentret är personuppgiftsansvarigt och bestämmer ändamålet med behandlingen och de medel som ska användas. Callcentret ansvarar för att det finns en rättslig grund för behandlingen, även för inspelning av samtal med kunder och anställda, och för att de registrerade får information enligt GDPR artikel 13 och 14. Information till kunden om att samtalet spelas in, och ett eventuellt samtycke, är Callcentrets ansvar och sker utanför VeriQall.

4.2 Callcentret ansvarar för att inspelning och AI-bedömning av anställdas samtal har prövats och genomförts enligt reglerna om kontrollåtgärder i den norska arbetsmiljölagen (arbeidsmiljøloven), med diskussion med och information till de anställda.

4.3 Callcentrets instruktioner står i Avtalet, i Huvudavtalet och i bilaga A, och ges i övrigt genom användningen av funktionerna i VeriQall, till exempel val av lagringstid, moduler, roller och vem som får åtkomst. Andra instruktioner ges skriftligen till {{email}}.

4.4 Hi4 ska omedelbart underrätta Callcentret om Hi4 anser att en instruktion strider mot GDPR eller annan dataskyddslagstiftning. Hi4 kan då vänta med att följa instruktionen tills den har bekräftats eller ändrats.

## 5. Hi4:s skyldigheter {#plikter}

5.1 Hi4 ska bara behandla personuppgifterna enligt dokumenterade instruktioner från Callcentret, även när det gäller överföring till ett tredjeland eller en internationell organisation, om inte Hi4 är skyldig att göra det enligt lag. I så fall ska Hi4 underrätta Callcentret före behandlingen, om inte lagen förbjuder det med hänvisning till viktiga allmänintressen.

5.2 Hi4 ska inte behandla personuppgifterna för egna ändamål. Hi4 kan dock använda uppgifter om förbrukning, som antal samtal, ljudminuter, AI-anrop, inloggningar och kostnad per callcenter, för fakturering, och driftsdata för att säkra och förbättra plattformen. Detta gör Hi4 som självständig personuppgiftsansvarig, enligt [integritetspolicyn](/personvern), och det omfattar inte innehållet i samtal, transkriberingar, AI-kontroller eller kundregister.

5.3 Hi4 ska inte använda personuppgifter från Callcentret för att träna AI-modeller och ska se till att underbiträdena inte heller gör det.

5.4 Hi4 ska se till att de som har åtkomst till personuppgifterna har tystnadsplikt, och att de bara får åtkomst i den utsträckning det behövs för att fullgöra Huvudavtalet. Hi4:s administratörer har åtkomst bara genom inloggning med BankID eller passkey, och allt de gör över callcentergränserna loggas.

5.5 Hi4 ska föra ett register över behandling enligt GDPR artikel 30.2.

5.6 Hi4 ska hjälpa Callcentret att fullgöra skyldigheterna enligt GDPR artikel 32 till 36, så långt det är möjligt med hänsyn till behandlingens art och den information som Hi4 har (punkt 7, 9 och 10).

## 6. Sekretess {#konfidensialitet}

6.1 Hi4 ska behandla personuppgifterna konfidentiellt och inte göra dem tillgängliga för andra än dem som behöver åtkomst för att fullgöra Huvudavtalet, eller som Callcentret har godkänt skriftligen.

6.2 Tystnadsplikten gäller även efter att Avtalet har upphört.

## 7. Säkerhet {#sikkerhet}

7.1 Hi4 ska vidta tekniska och organisatoriska åtgärder som ger en säkerhetsnivå som är lämplig i förhållande till risken, enligt GDPR artikel 32. Det omfattar bland annat kryptering, förmåga att säkerställa fortlöpande konfidentialitet, integritet, tillgänglighet och motståndskraft, förmåga att återställa tillgängligheten efter en incident, och regelbunden testning och utvärdering av åtgärderna.

7.2 Åtgärderna anges i bilaga C. Hi4 kan uppdatera dem i takt med tekniken och hotbilden, men inte så att säkerhetsnivån blir lägre.

7.3 Hi4 ska se till att egna anställda och uppdragstagare bara har den åtkomst som behövs, enligt principen om minsta privilegium.

## 8. Hjälp med de registrerades rättigheter {#rettigheter}

8.1 Hi4 ska, så långt det är möjligt och genom lämpliga tekniska och organisatoriska åtgärder, hjälpa Callcentret att besvara begäranden från registrerade som utövar sina rättigheter enligt GDPR kapitel III: tillgång, rättelse, radering, begränsning, dataportabilitet och invändning.

8.2 Callcentret kan självt hitta, visa, exportera och rätta de flesta uppgifterna i VeriQall. Hi4 hjälper till med det som Callcentret inte kan göra självt, till exempel att radera ett enskilt samtal innan lagringstiden har gått ut, inom tio arbetsdagar efter en skriftlig begäran.

8.3 Får Hi4 en begäran direkt från en registrerad om Callcentrets behandling ska Hi4 omedelbart vidarebefordra den till Callcentret och inte själv besvara den, utöver att berätta att begäran har vidarebefordrats.

8.4 Hjälp som går utöver det som Huvudavtalet omfattar kan faktureras enligt Hi4:s gällande timpris.

## 9. Hjälp med konsekvensbedömning avseende dataskydd {#dpia}

9.1 Hi4 ska ge Callcentret den information som behövs för en konsekvensbedömning avseende dataskydd (GDPR artikel 35) och för eventuella förhandssamråd med tillsynsmyndigheten (artikel 36), bland annat beskrivningar av behandlingen, dataflödet, underbiträdena och säkerhetsåtgärderna.

9.2 Parterna är överens om att behandlingen i VeriQall, med inspelning och transkribering av samtal och AI-bedömning av anställdas samtal, är av ett slag som talar för att Callcentret bör göra en konsekvensbedömning avseende dataskydd innan plattformen tas i bruk. Hi4 ger Callcentret sin egen bedömning av plattformen som underlag.

## 10. Personuppgiftsincidenter {#brudd}

10.1 Hi4 ska underrätta Callcentret utan onödigt dröjsmål, och senast inom 48 timmar efter att Hi4 fick kännedom om den, om en personuppgiftsincident som gäller personuppgifter som Hi4 behandlar för Callcentrets räkning.

10.2 Underrättelsen ska, så långt det är känt, beskriva incidenten, kategorierna och det ungefärliga antalet registrerade och personuppgifter som berörs, de sannolika konsekvenserna, de åtgärder som Hi4 har vidtagit eller föreslår, och vem Callcentret kan kontakta. Det som inte är känt vid den första underrättelsen lämnas fortlöpande.

10.3 Hi4 ska hjälpa Callcentret att anmäla incidenten till den norska dataskyddsmyndigheten (Datatilsynet) enligt artikel 33 och att informera de registrerade enligt artikel 34. Callcentret ansvarar för att skicka meddelandena.

10.4 Hi4 ska dokumentera alla incidenter, med fakta, effekter och åtgärder, och göra dokumentationen tillgänglig för Callcentret.

10.5 Hi4 ska inte uttala sig offentligt om en incident som berör Callcentret utan att Callcentret har godkänt det i förväg, om inte lagen kräver det.

## 11. Underbiträden {#underdatabehandlere}

11.1 Callcentret ger Hi4 ett allmänt förhandstillstånd att anlita underbiträden. De underbiträden som anlitas nu anges i bilaga B.

11.2 Hi4 ska skriftligen underrätta Callcentret om planerade ändringar, som ett nytt eller ett annat underbiträde, minst 30 dagar innan ändringen får verkan. Callcentret kan inom fristen invända av sakliga skäl. Blir parterna inte överens kan Callcentret säga upp Huvudavtalet med verkan från ändringen och få tillbaka det som har betalats för tiden därefter.

11.3 Hi4 ska genom ett skriftligt avtal ålägga varje underbiträde samma skyldigheter i fråga om dataskydd som Avtalet ger, och särskilt säkerställa att underbiträdet vidtar lämpliga tekniska och organisatoriska åtgärder.

11.4 Hi4 är fullt ansvarig gentemot Callcentret för att underbiträdena fullgör sina skyldigheter.

11.5 Hi4 ska på begäran ge Callcentret en kopia av dataskyddsbestämmelserna i avtalen med underbiträdena. Affärsvillkor kan maskeras.

## 12. Överföring till tredjeland {#tredjeland}

12.1 Personuppgifterna lagras och behandlas inom EU/EES. Hi4 ska inte överföra personuppgifter till länder utanför EU/EES, eller ge åtkomst från sådana länder, utan dokumenterad instruktion från Callcentret och bara med en giltig överföringsgrund enligt GDPR kapitel V.

12.2 Är ett underbiträde etablerat utanför EU/EES eller ger åtkomst från ett tredjeland ska det anges i bilaga B tillsammans med överföringsgrunden.

## 13. Radering och återlämnande {#sletting}

13.1 Samtalsinspelningar, transkriberingar, AI-kontroller och anteckningar raderas automatiskt när den lagringstid som Callcentret har valt (3, 6, 9 eller 12 månader) har gått ut. Uppgifter som har löpt ut döljs direkt och raderas av plattformen. Lagringen av ljudfiler har dessutom en regel som raderar allt efter 400 dagar.

13.2 När Huvudavtalet upphör ska Hi4, enligt Callcentrets val, radera eller återlämna alla personuppgifter som behandlas för Callcentrets räkning, och radera befintliga kopior, om inte lagen kräver att uppgifterna lagras. Återlämnandet sker i ett vanligt, maskinläsbart format, till exempel CSV eller JSON, och ljudfilerna så som de är lagrade.

13.3 Raderingen ska vara genomförd inom 90 dagar efter upphörandet. Säkerhetskopior raderas automatiskt när deras löptid har gått ut, senast efter 35 dagar, och uppgifterna i dem används inte under tiden.

13.4 Revisionsloggen och åtkomstloggen kan inte ändras eller raderas medan plattformen är i drift. Vid upphörande raderas de tillsammans med Callcentrets övriga data, om inte Callcentret först begär att få ut dem.

13.5 Hi4 ska på begäran skriftligen bekräfta att raderingen har genomförts.

## 14. Granskning och dokumentation {#revisjon}

14.1 Hi4 ska ge Callcentret all information som behövs för att visa att skyldigheterna i GDPR artikel 28 har fullgjorts.

14.2 Callcentret, eller en oberoende revisor med tystnadsplikt som Callcentret har utsett, kan granska Hi4:s behandling, även genom inspektion, högst en gång per år, med minst 30 dagars skriftligt varsel, under ordinarie arbetstid och utan onödig störning av Hi4:s drift. Vid misstanke om överträdelse kan granskning krävas med kortare varsel.

14.3 Hi4 kan fullgöra granskningsskyldigheten genom att lägga fram uppdaterad dokumentation, som beskrivningar av arkitekturen och säkerhetsåtgärderna, loggar och relevanta rapporter och certifieringar från underbiträdena, till exempel AWS:s revisionsrapporter, i den mån det räcker för att visa att skyldigheterna har fullgjorts.

14.4 Vardera parten står för sina egna kostnader vid granskning. Visar granskningen väsentliga överträdelser från Hi4:s sida står Hi4 för Callcentrets skäliga kostnader.

## 15. Ansvar {#ansvar}

15.1 Parternas ansvar följer av GDPR artikel 82 och Huvudavtalet punkt 13.

15.2 Vardera parten ansvarar för sanktionsavgifter som tillsynsmyndigheten påför parten för dess egna överträdelser.

## 16. Avtalstid och upphörande {#varighet}

16.1 Avtalet gäller så länge Hi4 behandlar personuppgifter för Callcentrets räkning.

16.2 Vid väsentligt brott mot Avtalet kan den andra parten häva Huvudavtalet med omedelbar verkan, om brottet inte har rättats inom 30 dagar efter skriftligt varsel.

16.3 Punkt 6 (sekretess), 13 (radering och återlämnande) och 15 (ansvar) gäller även efter upphörandet.

## 17. Ändringar {#endringer}

Hi4 kan ändra Avtalet med varsel enligt Huvudavtalet punkt 16. Bilaga B ändras enligt punkt 11, och bilaga C enligt punkt 7.2.

## 18. Lagval och forum {#lovvalg}

Avtalet är underkastat norsk rätt. Parterna ska först försöka lösa tvister genom förhandlingar. Lyckas inte det avgörs tvisten av allmän domstol, och avtalat forum är domstolen där Hi4 har sitt säte (Hi4:s allmänna forum).

---

## Bilaga A: Behandlingen {#vedlegg-a}

### A.1 Föremål

Hi4 levererar och driver VeriQall, en molntjänst där Callcentret spelar in, transkriberar och kontrollerar säljsamtal, registrerar kunder och försäljningar, låter kunderna bekräfta köp, hanterar klagomål och följer upp säljarna.

### A.2 Behandlingens art

Insamling (inspelning i webbläsaren och registrering i formulär), lagring, strukturering, transkribering (tal till text), automatisk analys med AI mot Callcentrets produktmall, anteckningar, bedömning av klagomål mot samtalet och utkast till svar, visning och uppspelning för användare med åtkomst, sammanställning av siffror (dashboard), utskick av bekräftelselänkar och e-post, loggning och radering.

### A.3 Ändamål

Behandlingen sker bara för de ändamål som Callcentret bestämmer genom användningen av plattformen:

1. dokumentera vad som sades, erbjöds och godkändes i varje säljsamtal,
2. kontrollera att samtalet följer produktmallen (pris, villkor, obligatoriska punkter, godkända och förbjudna formuleringar),
3. inhämta och dokumentera kundens skriftliga bekräftelse av erbjudandet (tilläggsmodul),
4. hantera klagomål från kunder med samlad dokumentation,
5. följa upp och vägleda säljarna (dashboard och återkoppling),
6. administrera användare, roller och åtkomst i Callcentret.

### A.4 Kategorier av registrerade

| Kategori | Beskrivning |
|---|---|
| Callcentrets kunder och potentiella kunder | Privatpersoner och kontaktpersoner i företag som Callcentret ringer eller säljer till, och i förekommande fall deras företrädare som deltar i samtalet |
| Callcentrets anställda och uppdragstagare | Säljare, chefer, compliance- och klagomålshandläggare och administratörer med användarkonto |
| Andra som nämns i ett samtal | Tredje personer som omtalas eller deltar i ett samtal som spelas in |
| Personer som försöker godkänna ett erbjudande | Den som identifierar sig med BankID eller Vipps via en bekräftelselänk, även när det inte är köparen. Då lagras inte namnet, bara att försöket gjordes |

### A.5 Kategorier av personuppgifter

| Registrerade | Uppgifter |
|---|---|
| Kunder | Namn och födelsedatum (privatpersoner), företagsnamn, organisationsnummer och kontaktperson (företag), telefonnummer, e-postadress, adress och anteckningar. Försäljningar med produkt, pris, bindningstid, ångerfrist, villkor, status och historik. Ljudinspelning av samtalet (röst), transkribering med åtskillnad mellan talarna och tidpunkter, AI-kontroll med fynd, citat och flaggor, och anteckningar. Vid bekräftelse: dokumentet kunden såg, metod, namn från BankID eller Vipps, bekräftat mobilnummer (Vipps), en hash av inloggnings-ID:t, säkerhetsnivå, tidpunkt, IP-adress och webbläsare. Klagomål med klagomålstexten, status, utfall, AI-bedömningen av klagomålet mot samtalet och utkast till svar. Personnummer registreras inte |
| Anställda | Namn, mobilnummer, e-postadress, status, team, roll och behörigheter. Inloggningssätt (leverantör och identifierare), passkeys (publik nyckel), inloggningar och sessioner (tidpunkt, IP-adress, webbläsare och säkerhetsnivå). Ljudinspelningar av egna samtal (röst), transkribering, AI-kontroll, anteckningar och tilläggsinformation. Siffror om arbetet: samtal, försäljningar, bekräftelser, flaggor och utveckling. Återkoppling från chef. Revisionslogg och åtkomstlogg över egna åtgärder. Språkval |

Ett samtal kan innehålla allt som kunden och säljaren säger. Callcentret ska instruera säljarna att inte be om eller upprepa personnummer, betalkortsnummer eller särskilda kategorier av personuppgifter (GDPR artikel 9) i samtalet, eftersom det transkriberas och lagras. Plattformen är inte utformad för att behandla särskilda kategorier av personuppgifter.

### A.6 Lagringstid

Lagringstiden bestäms av Callcentret. Inspelning, transkribering, AI-kontroll, anteckningar och AI-bedömningar av klagomål mot samtalet raderas automatiskt efter 3, 6, 9 eller 12 månader (valt per callcenter, standard 12). Ett samtal som säljaren kastar raderas direkt, utan analys. Kund-, försäljnings-, bekräftelse- och klagomålsuppgifter och återkoppling behålls tills Callcentret raderar dem eller Huvudavtalet upphör. Kopplingen från en återkoppling till ett samtal tas bort när samtalet raderas.

## Bilaga B: Underbiträden {#vedlegg-b}

Hi4 meddelar ändringar minst 30 dagar i förväg (punkt 11).

| Underbiträde | Behandling | Plats | Överföringsgrund |
|---|---|---|---|
| Amazon Web Services EMEA SARL, Luxemburg | Drift av plattformen: databas (Amazon RDS for PostgreSQL), ljudfiler (Amazon S3), applikationen (AWS Lambda och API Gateway), webbplatsen (AWS Amplify Hosting), nycklar (KMS), hemligheter, loggar och larm (CloudWatch och CloudTrail), AI-kontroll, anteckningar och bedömning av klagomål (Amazon Bedrock med Claude-modeller) och e-post (Amazon SES) | AWS-regionen i Stockholm. Bedrock kan behandla i andra AWS-regioner i EU genom inferensprofilerna för EU | Behövs inte för behandlingen i EU. AWS:s personuppgiftsbiträdesvillkor med EU:s standardavtalsklausuler gäller för eventuell åtkomst från länder utanför EU/EES |
| Soniox | Tal till text. Ljudfilerna (hela inspelningar eller bitar på 15 sekunder) skickas till Soniox tjänst i EU. Texten hämtas tillbaka, och ljud och text raderas hos Soniox direkt | EU | EU:s standardavtalsklausuler om Soniox ger åtkomst från ett land utanför EU/EES |
| Idura | Inloggning och identifiering med BankID. Hi4 får namnet och en identifierare, inte personnumret | EU/EES | Behövs inte |
| Vipps MobilePay AS | Inloggning och identifiering med Vipps Logg inn. Hi4 får namnet, det bekräftade mobilnumret och en identifierare | Norge | Behövs inte |

Soniox och Amazon Bedrock får bara det som behövs för uppgiften: Soniox får ljudet och språkangivelser, och Bedrock får transkriberingen, produktmallen, anteckningsmallarna och, vid klagomålshantering, klagomålstexten. Ingen av dem får kundregistret.

## Bilaga C: Tekniska och organisatoriska åtgärder {#vedlegg-c}

### C.1 Kryptering och nätverk

- All lagring är krypterad med en kundhanterad nyckel (KMS) per miljö: databasen, ljudfilerna, loggarna och hemligheterna.
- All trafik är krypterad med TLS. Databasen avvisar okrypterade anslutningar, och lagringen av ljudfiler avvisar trafik utan TLS och okrypterade uppladdningar.
- Databasen och applikationen körs i ett privat nätverk utan direkt åtkomst från internet. Trafik ut till leverantörerna går genom en NAT.
- Testmiljön och produktionen är åtskilda, med egna nycklar och hemligheter. Hemligheter förvaras i AWS Secrets Manager, aldrig i källkoden.
- Webbplatsen och API:et skickar säkerhetsheaders (HSTS, CSP med frame-ancestors 'none', Referrer-Policy: no-referrer, nosniff och Permissions-Policy), och sidorna bakom inloggning hålls utanför sökmotorer.

### C.2 Åtskillnad mellan callcenter

- Alla callcenterdata har ett organisations-ID, och åtkomsten upprätthålls med radnivåsäkerhet i PostgreSQL, som en extra spärr bakom applikationen. Applikationen ansluter till databasen med en roll som omfattas av radnivåsäkerheten och anger aktivt callcenter och användare i varje transaktion. En användare får bara åtkomst till ett callcenter där användaren är aktiv medlem.
- Inloggningen använder en egen, snävare databasroll som bara når inloggningstabellerna, och bakgrundsjobben en egen roll med åtkomst bara till det de behöver.
- Åtkomst över callcentergränserna är förbehållen Hi4:s administratörer, kräver BankID eller passkey och loggas.

### C.3 Åtkomstkontroll

- Inga lösenord. Inloggning med Vipps Logg inn eller BankID via Idura (OpenID Connect med PKCE, engångs-state och nonce), eller med en passkey som har lagts till i en BankID-session. Användare skapas bara efter inbjudan från en administratör, och det finns ingen självregistrering.
- Behörigheterna är en fast katalog i koden, och roller är data per callcenter. Ingen kan ge bort en behörighet som de inte själva har, eller ändra en användare eller roll med starkare behörigheter än sina egna. Säljare ser bara egna samtal och försäljningar, chefer sitt team, och compliance och administratörer hela callcentret.
- Administrativa behörigheter (användare, roller, alla samtal, revisions- och åtkomstlogg, fakturor) gäller bara i en session som har startats med BankID eller passkey. Kravet upprätthålls i databasen.
- Sessioner löper ut efter 60 minuter utan aktivitet och senast efter 14 timmar. Bara en hash av sessions-ID:t lagras, och administratörer kan logga ut en användare från alla sessioner.
- Inloggningen är bunden till webbläsaren som startade den, och kundens bekräftelse till webbläsaren som öppnade erbjudandet.
- Ljudfiler nås bara via kortlivade, signerade länkar, och uppladdningar har storleksgränser som är signerade i länken.
- Misslyckade inloggningar övervakas per IP-adress och användare, och IP-adresser kan spärras. Inloggningen och kontaktformuläret har gränser för antalet försök.
- Personnummer hämtas inte och lagras aldrig i klartext. Inloggnings-ID i bevisen för kundens godkännande lagras bara som hash, och detsamma gäller engångskoder (inbjudningar, bekräftelselänkar och inloggningsförsök).

### C.4 Integritet och spårbarhet

- Alla ändringar skrivs av databasen till en revisionslogg som det bara går att lägga till i. Det som sägs i samtalen skrivs inte till revisionsloggen, så att det inte lever kvar längre än lagringstiden.
- Varje visning, uppspelning och sökning i inspelningar och transkriberingar skrivs till en åtkomstlogg som det bara går att lägga till i. Callcentret kan se vem som har öppnat ett samtal.
- Produktmallar versionshanteras. En version som har tagits i bruk kan inte ändras, och samtal och försäljningar pekar på den version som gällde.
- Transkriberingen skapas på servern och kan inte ändras i webbläsaren. Bevis för kundens godkännande lagras med en SHA-256-kontrollsumma av dokumentet kunden såg, och en avgjord bekräftelse kan aldrig ändras. Båda delarna upprätthålls av databasen.
- Varje samtal har en fast referens som aldrig ändras och som kan sökas fram vid klagomål eller kontroll.
- Tre lager av revisionsloggar: CloudTrail för hela molnkontot (egen krypterad lagring, låst i 365 dagar och med validering av loggfilerna), pgAudit i databasen (365 dagar) och revisions- och åtkomstloggen i applikationen.

### C.5 Tillgänglighet och återställning

- Databasen har automatiska säkerhetskopior med möjlighet till återställning till valfri tidpunkt. I produktion körs databasen i två datacenter (Multi-AZ).
- Inspelningar laddas upp i bitar medan samtalet pågår, så att lite går förlorat om webbläsaren stannar.
- Larm för applikationen, API:et, bakgrundsjobben, nätverket och databasen går till Hi4:s driftansvariga.
- Infrastrukturen är definierad som kod och driftsätts automatiskt, utan manuella ändringar i produktion. Databasändringar görs bara som versionshanterade migreringar.

### C.6 Dataminimering och radering

- Inspelning, transkribering, AI-kontroll och anteckningar raderas automatiskt efter den lagringstid som Callcentret har valt (3 till 12 månader). Samtal som har löpt ut döljs direkt och raderas av ett bakgrundsjobb. Lagringen av ljudfiler har dessutom en regel som raderar allt efter 400 dagar.
- Hos Soniox raderas ljud och text så snart texten har hämtats, och ljudet i bitarna på 15 sekunder raderas när biten har fått text.
- När flikljud delas stoppas bilden direkt, så att inga skärmbilder spelas in.
- Underbiträdena får bara det de behöver för uppgiften (bilaga B).
- Tillfälliga inloggningsdata raderas efter en timme.

### C.7 Organisatoriska åtgärder

- Hi4:s administratörer har åtkomst bara med BankID eller passkey, och allt de gör över callcentergränserna loggas.
- Ändringar i produktion kräver godkännande, och automatiseringen har inga lagrade molnnycklar, bara kortlivad åtkomst.
- Källkoden granskas innan den tas i bruk, med automatiska tester, även av åtkomstreglerna och radnivåsäkerheten.
- Callcentret underrättas om personuppgiftsincidenter inom 48 timmar (punkt 10).
- Alla med åtkomst till personuppgifterna har tystnadsplikt (punkt 6).
`,
};

export default dpa;
