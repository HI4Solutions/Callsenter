import type { LegalText } from "../../documents";

// The privacy policy in Swedish, translated from the Norwegian source (src/legal/documents.ts).
const privacy: LegalText = {
  title: "Integritetspolicy",
  description:
    "Så behandlas personuppgifter på veriqall.no och i VeriQall: vem som är ansvarig, vad som lagras och hur länge, leverantörerna och dina rättigheter.",
  body: `
Denna integritetspolicy förklarar hur personuppgifter behandlas på webbplatsen veriqall.no och i VeriQall. VeriQall är en plattform för callcenter som säljer per telefon: samtalen spelas in och omvandlas till text, en AI-modell kontrollerar samtalet mot callcentrets produktmall, kunden kan bekräfta köpet digitalt, och allt samlas som dokumentation för uppföljning, klagomål och utbildning. VeriQall tillhandahålls av {{company}}.

## 1. Vem som är ansvarig {#ansvar}

Vem som är ansvarig beror på vilka uppgifter det gäller.

### Hi4 Solutions AS är personuppgiftsansvarig för {#hi4}

- webbplatsen veriqall.no och kontaktformuläret där,
- kundrelationen med callcentren: kontaktpersoner, avtal, fakturor och betalning,
- användarkontona för våra egna administratörer,
- det som behövs för att hålla plattformen säker, som inloggningsloggen, säkerhetsloggar och spärrning av IP-adresser,
- uppgifterna om förbrukning som vi fakturerar efter.

{{company}}, organisationsnummer {{orgNumber}}, {{address}}. Frågor om dataskydd skickas till {{email}}.

### Callcentret är personuppgiftsansvarigt för sina data {#callsenteret}

Varje callcenter som använder VeriQall är personuppgiftsansvarigt för uppgifterna om sina kunder och anställda i plattformen: samtalsinspelningar, transkriberingar, AI-kontroller och anteckningar, kunder, försäljning, kundens bekräftelse, klagomålsärenden, återkoppling till säljare och siffrorna på dashboarden. {{company}} behandlar dessa uppgifter bara för callcentrets räkning och enligt callcentrets instruktioner, som personuppgiftsbiträde enligt [personuppgiftsbiträdesavtalet](/databehandleravtale).

Är du kund hos ett callcenter, eller anställd i ett, ska du kontakta callcentret om dina rättigheter. Callcentret ansvarar för att informera dig om att samtalet spelas in, och för den rättsliga grunden för inspelningen. Vi hjälper callcentret att hitta och lämna ut dina uppgifter när det ber om det.

## 2. Vad vi behandlar och varför {#opplysninger}

### 2.1 Besökare på veriqall.no {#besokende}

Webbplatsen använder inga analys- eller marknadsföringsverktyg och inga spårningskakor. När du besöker sidan behandlar vår driftsleverantör din IP-adress och information om webbläsaren för att leverera sidan och skydda den mot angrepp. I övrigt behandlar vi bara det som du själv skriver i kontaktformuläret.

**Kontaktformuläret** lagrar namn, e-postadress, telefonnummer och företag (båda valfria), meddelandet, språket du skrev på, IP-adressen och information om webbläsaren. IP-adressen används för att stoppa automatiska inskick (högst 10 per timme från samma adress). Förfrågan aviseras via e-post till våra administratörer och visas för dem i VeriQall. Svarar vi dig och du svarar tillbaka samlas e-postmeddelandena i samma tråd.

- Ändamål: att svara på förfrågan och avtala en demo eller en kundrelation.
- Rättslig grund: vårt berättigade intresse av att svara på förfrågningar (GDPR artikel 6.1 f). Leder förfrågan till ett avtal är avtalet grunden (led b).
- Lagringstid: IP-adressen och webbläsarinformationen raderas efter 30 dagar. Förfrågan och svaren raderas 12 månader efter det senaste meddelandet i tråden. E-post som du skickar till oss finns dessutom kvar i upp till 30 dagar i sin ursprungliga form i e-postmottagningen.

### 2.2 Användare i ett callcenter {#brukere}

Callcentret lägger upp dig som användare och är personuppgiftsansvarigt för uppgifterna om dig. Detta behandlas:

| Uppgifter | Varför |
|---|---|
| Namn, mobilnummer, e-postadress, callcenter, team, roll och status | Ge dig åtkomst och styra vad du kan göra. Mobilnumret används också för att koppla den första inloggningen med Vipps till inbjudan |
| Inloggningssätt: Vipps eller BankID med leverantörens identifierare, och passkeys (bara den publika nyckeln) | Logga in dig utan lösenord. Ditt personnummer hämtas inte från BankID och lagras inte |
| Inloggningar och sessioner: tidpunkt, inloggningssätt, resultat, säkerhetsnivå, IP-adress och webbläsare | Hålla dig inloggad, skydda kontot och upptäcka missbruk. En session löper ut efter 60 minuter utan aktivitet och senast efter 14 timmar |
| Inspelningar av samtalen du för, transkriberingen, AI-kontrollen, anteckningar och tilläggsinformation | Dokumentera försäljningen. Inspelningen innehåller din röst och det du säger |
| Siffror om ditt arbete: samtal, försäljningar, bekräftelser, flaggor från AI-kontrollen och utveckling över tid | Dashboard för dig och dina chefer, och uppföljning och utbildning |
| Återkoppling från din chef, och om du har läst den | Uppföljning och utbildning |
| Vad du gör i VeriQall (revisionslogg), och varje gång du öppnar, spelar upp eller söker i en inspelning eller en transkribering (åtkomstlogg) | Spårbarhet: callcentret kan visa vem som har gjort vad, och vem som har lyssnat på ett samtal |
| Ditt språkval | Visa VeriQall på ditt språk |

- Ändamål och rättslig grund fastställs av callcentret. Normalt är grunden anställningsavtalet och callcentrets berättigade intresse av att dokumentera försäljning, hantera klagomål och säkra kvaliteten (artikel 6.1 b och f). Inspelning och bedömning av samtalen är kontrollåtgärder som callcentret enligt kapitel 9 i den norska arbetsmiljölagen (arbeidsmiljøloven) ska diskutera med de anställda och informera dem om.
- Lagringstid: användaruppgifterna så länge du har åtkomst, och därefter så länge callcentret behöver dem som dokumentation. Samtalsinspelningar, transkriberingar, AI-kontroller och anteckningar raderas automatiskt efter 3, 6, 9 eller 12 månader, så som callcentret har valt. IP-adress och webbläsare i inloggningsloggen raderas efter 12 månader. Revisionsloggen och åtkomstloggen behålls som dokumentation men innehåller inte det som sades i samtalen.

### 2.3 Kunder hos ett callcenter {#kunder}

Callcentret registrerar sina kunder i VeriQall och är personuppgiftsansvarigt. Detta kan behandlas om dig som kund:

| Uppgifter | Varför |
|---|---|
| Namn och födelsedatum (privatperson), eller företagsnamn, organisationsnummer och kontaktperson (företag), telefonnummer, e-postadress, adress och anteckningar | Kundrelationen och försäljningen. Personnummer registreras inte |
| Försäljningen: produkt, pris, bindningstid, ångerfrist och villkoren så som de var när försäljningen gjordes, status och historik | Dokumentera vad du erbjöds och vad du godkände |
| Inspelning av samtalet, transkriberingen, AI-kontrollen och anteckningar | Dokumentera vad som faktiskt sades. Inspelningen innehåller din röst |
| Din bekräftelse, om callcentret använder den: dokumentet du såg, metod (BankID eller Vipps), namnet från BankID eller Vipps, mobilnumret vid Vipps, en hash av inloggnings-ID:t, säkerhetsnivå, tidpunkt, IP-adress och webbläsare | Bevis för att du godkände erbjudandet skriftligt. En avgjord bekräftelse kan inte ändras |
| Klagomål: ditt klagomål, kanal, datum, handläggare, status och utfall, AI-bedömningen av klagomålet mot samtalet och utkast till svar | Hantera ditt klagomål |

- Ändamål och rättslig grund fastställs av callcentret. Normalt är det avtalet med dig (artikel 6.1 b), callcentrets berättigade intresse av att dokumentera och kunna försvara försäljningen (led f) och skyldigheter vid telefonförsäljning och klagomål (led c). Callcentret ansvarar för att informera dig om att samtalet spelas in.
- Lagringstid: inspelning, transkribering, AI-kontroll och anteckningar raderas automatiskt efter 3, 6, 9 eller 12 månader, enligt callcentrets val. Kund-, försäljnings-, bekräftelse- och klagomålsuppgifter behålls så länge callcentret behöver dem som dokumentation. Det bestämmer callcentret.

Godkänner du ett erbjudande via en länk identifierar du dig med BankID eller Vipps. BankID-inloggningen förmedlas av Idura. BankID och Vipps behandlar uppgifter om dig i sina egna tjänster och enligt sina egna villkor. Identifieringen ger dig inget användarkonto i VeriQall.

### 2.4 Kundrelationen och fakturering {#fakturering}

Om callcentret som kund lagrar vi företagsnamn, organisationsnummer, kundnummer, kontaktperson, fakturaadress och faktura-e-post, avtal, paket och moduler, förbrukning, fakturor, betalningar och kreditnotor. Fakturor skickas via e-post, och varje utskick loggas. När en administratör godkänner villkoren och personuppgiftsbiträdesavtalet för callcentrets räkning sparar vi namnet, tidpunkten, versionerna, språket och om personen var inloggad med BankID eller passkey, som dokumentation av avtalet.

- Rättslig grund: avtalet med callcentret (artikel 6.1 b) och den norska bokföringslagen (bokføringsloven), enligt led c.
- Lagringstid: räkenskapsmaterial bevaras i fem år efter utgången av räkenskapsåret, så som bokföringslagen kräver. Övriga uppgifter om kundrelationen behålls så länge den varar, och därefter så länge det behövs för att avsluta den och hantera eventuella krav.

### 2.5 Våra egna administratörer {#administratorer}

Våra administratörer har användarkonto på samma sätt som användarna i callcentren (punkt 2.2, utan samtal och dashboardsiffror). Administrativ åtkomst kräver inloggning med BankID eller passkey, och allt de gör över callcentergränserna loggas. Rättslig grund: anställnings- eller uppdragsavtalet (artikel 6.1 b) och vårt berättigade intresse av att driva plattformen säkert (led f).

### 2.6 Säkerhet och drift {#sikkerhet-og-drift}

För att skydda plattformen behandlar vi IP-adresser och webbläsarinformation i inloggningsloggen, i loggarna för API:et och i säkerhetsloggarna hos driftsleverantören. Upprepade misslyckade inloggningar kan leda till att en IP-adress spärras. Vi registrerar också förbrukningen per callcenter, som antal samtal, ljudminuter, AI-anrop och inloggningar, för att fakturera rätt.

- Rättslig grund: vårt berättigade intresse av säkerhet och av att fakturera rätt (artikel 6.1 f).
- Lagringstid: driftsloggarna raderas automatiskt efter 365 dagar. Data från påbörjade inloggningar raderas efter en timme.

## 3. Var uppgifterna lagras och vem som får dem {#leverandorer}

Vi säljer inte personuppgifter och delar dem bara med de leverantörer som vi behöver för att leverera tjänsten. Leverantörerna behandlar uppgifterna för vår räkning och enligt avtal.

| Leverantör | Vad de gör | Var |
|---|---|---|
| Amazon Web Services EMEA SARL (AWS) | Drift av hela plattformen: databas, lagring av ljudfiler, applikationen, webbplatsen, e-post, loggar och larm | AWS-regionen i Stockholm. Allt är krypterat när det lagras och när det skickas. Webbplatsen levereras också från AWS:s innehållsnätverk, som svarar från den plats som ligger närmast dig |
| AWS, Amazon Bedrock | AI-kontroll, anteckningar och bedömning av klagomål med Claude-modeller. Transkriberingen och mallarna skickas till modellen, och svaret lagras hos oss. Modellen tränas inte på uppgifterna | Från Stockholm med inferensprofilerna för EU, så att behandlingen bara sker i AWS-regioner i EU |
| Soniox | Tal till text. Ljudet skickas till Soniox tjänst i EU, och ljud och text raderas hos Soniox så snart texten har hämtats | EU |
| Idura | Förmedlar inloggning och identifiering med BankID. Vi får namnet och en identifierare, inte personnumret | EU/EES |
| Vipps MobilePay AS | Inloggning och identifiering med Vipps. Vi får namnet, det bekräftade mobilnumret och en identifierare | Norge |

Uppgifterna lagras inom EU/EES. Om en leverantör skulle överföra personuppgifter till ett land utanför EU/EES sker det bara med en giltig överföringsgrund enligt GDPR kapitel V, till exempel EU:s standardavtalsklausuler, och vi uppdaterar denna integritetspolicy.

Vi lämnar ut uppgifter till myndigheter bara när lagen kräver det.

## 4. Kakor och lokal lagring {#informasjonskapsler}

VeriQall använder bara kakor och lokal lagring som behövs för att tjänsten ska fungera, eller för att komma ihåg val som du själv har gjort. Det finns inga analys-, spårnings- eller marknadsföringskakor, och ingen annan sätter kakor på våra sidor. Sådana kakor kräver inte samtycke enligt § 3-15 i den norska lagen om elektronisk kommunikation (ekomloven), men vi berättar om dem här.

| Kaka | Ändamål | Livslängd |
|---|---|---|
| vq_session | Håller dig inloggad. Innehåller ett slumpmässigt sessions-ID, och bara en hash av det lagras hos oss | Tills du loggar ut, och längst 14 timmar |
| vq_login | Binder inloggningen till webbläsaren som startade den, så att ingen kan logga in dig med en länk som de själva har skapat | 15 minuter |
| vq_confirm | Binder bekräftelsen av ett erbjudande till webbläsaren som öppnade det | 15 minuter |
| vq_locale | Kommer ihåg språket du har valt | 1 år |

Kakorna för inloggning och bekräftelse sätts av API:et på api.veriqall.no och kan inte läsas av skript på sidan. Ingen av kakorna innehåller ditt namn eller andra uppgifter som identifierar dig direkt.

| Lokal lagring | Ändamål |
|---|---|
| veriqall-theme | Färgtemat du har valt: system, ljust eller mörkt |
| veriqall-dismissed-announcements | Tillkännagivanden som du har stängt |
| veriqall.periode | Perioden du senast valde på dashboarden |
| veriqall.oversikt.niva | Fliken du senast såg på dashboarden |
| veriqall.okonomi | Underfliken du senast använde under Ekonomi (bara för våra administratörer) |
| veriqall.studio.languages | Språken du senast valde för ett samtal i Säljstudio |
| veriqall.studio.microphone | Mikrofonen du senast valde i Säljstudio |

Lokal lagring finns bara i din webbläsare och skickas inte till oss. Du kan radera både den och kakorna i webbläsarens inställningar, men utan vq_session kan du inte logga in.

När du loggar in eller bekräftar ett erbjudande skickas du till BankID (via Idura) eller Vipps på deras egna sidor, och de kan sätta egna kakor där enligt sina villkor. Typsnittet på våra sidor laddas från våra egna servrar, så att ingen typsnittsleverantör får veta att du är här.

## 5. AI och automatiserade bedömningar {#ki}

AI-kontrollen jämför transkriberingen av ett säljsamtal med produktmallen och sätter en flagga, grön, gul eller röd, med fynd, citat och tidpunkter. AI:n skriver också anteckningar, och den kan bedöma ett klagomål mot samtalet och föreslå ett svar. Resultaten är hjälpmedel: AI:n fattar inga beslut om kunden eller säljaren, och en person i callcentret bedömer flaggor och klagomål innan de får följder. Det finns därför inga automatiserade beslut enligt GDPR artikel 22. Callcentret ansvarar för hur resultaten används.

## 6. Dina rättigheter {#rettigheter}

Du har rätt att få tillgång till uppgifterna om dig, att få fel rättade, att få uppgifter raderade, att få behandlingen begränsad, att invända mot behandling som grundar sig på berättigat intresse, och att få ut uppgifter som du själv har lämnat, i ett maskinläsbart format. Rättigheterna har undantag, till exempel när uppgifterna måste behållas som dokumentation av en försäljning eller enligt bokföringslagen.

- Gäller det webbplatsen, kontaktformuläret eller kundrelationen med {{company}}, kontakta oss på {{email}}. Vi svarar inom en månad.
- Gäller det uppgifter som ett callcenter har registrerat om dig som kund eller anställd, kontakta callcentret. Vi hjälper callcentret att hitta uppgifterna.

Du kan klaga till den norska dataskyddsmyndigheten (Datatilsynet, [datatilsynet.no](https://www.datatilsynet.no)) om du anser att dina uppgifter behandlas i strid med lagen. Vi uppskattar om du kontaktar oss först, så att vi kan rätta till det.

## 7. Säkerhet {#sikkerhet}

- Allt är krypterat när det lagras, med egna nycklar per miljö, och när det skickas. Databasen och lagringen accepterar bara krypterade anslutningar.
- Varje callcenter ser bara sina egna data. Åtskillnaden upprätthålls i databasen, inte bara i applikationen.
- Inga lösenord: inloggning med Vipps, BankID eller passkey. Administrativ åtkomst kräver BankID eller passkey.
- Ljudfiler nås bara via kortlivade, signerade länkar.
- Alla ändringar skrivs till en revisionslogg som inte kan ändras, och varje visning och uppspelning av inspelningar och transkriberingar loggas.
- Kundens bekräftelse lagras med en kryptografisk kontrollsumma av dokumentet och kan inte ändras när den är avgjord.
- Databasen säkerhetskopieras löpande, och alla åtgärder i molnkontot loggas i en låst logg.
- Vid en personuppgiftsincident underrättar vi berörda callcenter utan onödigt dröjsmål och senast inom 48 timmar, och Datatilsynet inom 72 timmar när lagen kräver det.

## 8. Ändringar {#endringer}

Vi uppdaterar integritetspolicyn när tjänsten eller leverantörerna ändras. Datumet högst upp visar när den senast ändrades. Om väsentliga ändringar underrättar vi callcentren i förväg.

## 9. Kontakt {#kontakt}

- {{company}}, organisationsnummer {{orgNumber}}
- Adress: {{address}}
- E-post: {{email}}
- Eller använd [kontaktformuläret](/#kontakt).
`,
};

export default privacy;
