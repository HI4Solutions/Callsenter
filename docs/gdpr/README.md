# GDPR og juridiske dokumenter for VeriQall

> **Utkast, må gjennomgås av jurist før lansering.** Tekstene er skrevet 26. desember 2026 på grunnlag av [`docs/plan.md`](../plan.md), [`docs/auth.md`](../auth.md), `CLAUDE.md` og koden slik den er bygget (innlogging, lagringstider, leverandører og informasjonskapsler er sjekket mot koden). De publiserte sidene viser et utkastmerke så lenge `draft: true` står i `apps/web/src/legal/documents.ts`.

## Rollene

- **Hi4 Solutions AS** utvikler og drifter VeriQall. Selskapet er **behandlingsansvarlig** for nettstedet veriqall.no, kontaktskjemaet, kundeforholdet til callsentrene (fakturering), Hi4s egne administratorer og sikkerhets- og driftslogger, og **databehandler** for alt callsentrene legger inn i plattformen.
- **Hvert callsenter** er **behandlingsansvarlig** for opplysningene om sine kunder og sine ansatte i VeriQall: samtaleopptak, transkripsjoner, KI-kontroller, notater, kunder, salg, bekreftelser, klager og tall på dashboardet. Informasjon til kunden om opptak, og grunnlaget for opptaket, er callsenterets ansvar (besluttet 3. oktober 2026, `docs/plan.md` seksjon 8).

## De publiserte dokumentene

Personvernerklæringen, vilkårene og databehandleravtalen er sider på nettstedet, på alle fem språk. Norsk er kilden og gjelder ved motstrid; sidene sier det på de andre språkene.

| Side | Hva | Kilde |
|---|---|---|
| [`/personvern`](https://staging.veriqall.no/personvern) | Personvernerklæring for veriqall.no og VeriQall, med informasjonskapsler og lokal lagring (punkt 4) | `apps/web/src/legal/content/<språk>/privacy.ts` |
| [`/vilkar`](https://staging.veriqall.no/vilkar) | Vilkår for callsentre som bruker VeriQall (Hovedavtalen) | `apps/web/src/legal/content/<språk>/terms.ts` |
| [`/databehandleravtale`](https://staging.veriqall.no/databehandleravtale) | Databehandleravtale etter GDPR artikkel 28, med vedlegg A (behandlingen), B (underdatabehandlere) og C (tekniske og organisatoriske tiltak). Er en del av vilkårene | `apps/web/src/legal/content/<språk>/dpa.ts` |

De interne dokumentene ligger her:

| Fil | Hva |
|---|---|
| [`behandlingsprotokoll.md`](behandlingsprotokoll.md) | Hi4 Solutions AS' protokoll over behandlingsaktiviteter (artikkel 30 nr. 1 som behandlingsansvarlig og nr. 2 som databehandler). Legges fram for Datatilsynet på forespørsel |
| [`dpia.md`](dpia.md) | Personvernkonsekvensvurdering (artikkel 35) av plattformens del: risiko for kundene og selgerne og tiltakene i VeriQall. Grunnlaget for callsentrenes egen vurdering, som databehandleravtalen punkt 9.2 lover dem |

De tidligere utkastene til personvernerklæring, databehandleravtale og oversikt over informasjonskapsler (3. oktober) er erstattet av sidene over og fjernet fra mappen, så det bare finnes én versjon. De ligger i git-historikken.

### Slik endres en tekst

1. Endre den norske teksten i `apps/web/src/legal/content/nb/`, og oversett endringen i de fire andre språkenes filer i samme PR. Tekstene er Markdown i et lite, strengt utvalg (`apps/web/src/legal/markdown.ts`): `##` og `###` med fast id (`{#id}`, samme på alle språk), avsnitt, lister, tabeller, fet og kursiv skrift, og lenker til sider på nettstedet, `#avsnitt`, `https:` og `mailto:`.
2. Sett ny dato i `updated` i `apps/web/src/legal/documents.ts`. Datoen vises på siden og står i `sitemap.xml`.
3. Selskapsopplysningene (organisasjonsnummer, adresse og e-post for personvern) står ett sted, i `apps/web/src/lib/company.ts`, og fylles inn der tekstene har `{{orgNumber}}`, `{{address}}` og `{{email}}`. Så lenge de mangler, viser sidene en plassholder som «[organisasjonsnummer]».
4. Testene (`apps/web/src/legal/legal.test.ts`) krever at alle språk har samme oppbygning, de samme id-ene, lenkene og plassholderne som norsk, at lenkene peker til avsnitt som finnes, og at tittel og beskrivelse passer i søkeresultater.
5. Vesentlige endringer i vilkårene og databehandleravtalen skal varsles callsentrene 30 dager i forveien (vilkårene punkt 16, databehandleravtalen punkt 17), og nye underdatabehandlere 30 dager i forveien (databehandleravtalen punkt 11).

### Lagringstid og sletting

Det som slettes automatisk, og hvor det skjer:

| Hva | Når | Hvor |
|---|---|---|
| Opptak, transkripsjon, KI-kontroll, notater og KI-vurderinger av klager | Etter lagringstiden callsenteret har (3, 6, 9 eller 12 måneder), lydfiler uansett etter 400 dager | Workeren (`housekeeping` i `apps/api/src/calls/process.ts`) og regelen på lydbøtta (`infra/data.yml`) |
| IP-adresse og nettleser i kontakthenvendelser | Etter 30 dager | Morgenkjøringen, `app.purge_personal_data()` (`packages/db/migrations/0041_retention.sql`) |
| Korrespondanse med en e-postadresse (skjema og e-post begge veier) | 12 måneder etter siste melding | Samme |
| Innkommende e-post i sin opprinnelige form | Etter 30 dager | Regelen på e-postbøtta (`infra/app.yml`) |
| IP-adresse og nettleser i innloggingsloggen, og utløpte økter | Etter 12 måneder | Morgenkjøringen, `app.purge_personal_data()` |
| Påbegynte innlogginger og passkey-utfordringer | Etter en time | Workeren, `app.purge_login_states()` |

Revisjonsloggen kan bare skrives til, så det som skal slettes, må aldri havne der. Den tar ikke vare på det som ble sagt i samtalene (notater, tilleggsinformasjon, KI-vurderinger og lederens merknad på KI-kontrollen, `0028` og `0041`) eller det som ble skrevet i kontakthenvendelser og e-post (`0041`), bare hva som skjedde og hvem som gjorde det. Nye tabeller med slike opplysninger trenger en egen revisjonsfunksjon. Feiler slettingen, går alarmen `veriqall-<miljø>-retention` (`infra/README.md`, Overvåking).

### Søkemotorer

Sidene er åpne for alle, også utloggede. I produksjon (`https://veriqall.no`, når landingssiden er publisert) kan de indekseres og står i `sitemap.xml`; ellers holdes de ute som resten av nettstedet (`SEARCH_INDEXING` og `LEGAL_PATHS` i `apps/web/src/lib/site.ts`, `next.config.ts`).

### Lenker til dokumentene

- Bunnteksten på forsiden og innloggingssiden.
- Kontaktskjemaet sier hva opplysningene brukes til og lenker til personvernerklæringen (artikkel 13).
- Kundens bekreftelsesside sier at callsenteret er ansvarlig og at VeriQall behandler opplysningene på vegne av det, og lenker til punktet om kunder i personvernerklæringen.

## Det som fortsatt er åpent

1. **Juridisk gjennomgang.** Ingen av tekstene er gjennomgått av jurist. Rettsgrunnlagene, ansvarsfordelingen, ansvarsbegrensningen (vilkårene punkt 13 og databehandleravtalen punkt 15), revisjon, oppsigelse og verneting må vurderes. Fjern `draft: true` i `documents.ts` når de er godkjent.
2. **Selskapsopplysninger:** organisasjonsnummer, forretningsadresse og e-post for personvernhenvendelser må fylles inn i `apps/web/src/lib/company.ts`. Et personvernombud er trolig ikke pålagt for Hi4 Solutions AS, men vurderingen bør dokumenteres (artikkel 37).
3. **Elektronisk aksept** av vilkårene og databehandleravtalen per callsenter, med hvem som godtok og hvilken versjon, er ikke bygget ennå (kommer i neste PR). Vilkårene punkt 1.3 sier at avtalen også inngås når Kunden tar VeriQall i bruk etter å ha fått dem.
4. **Eksport og sletting** ved avtaleslutt (databehandleravtalen punkt 13 og vilkårene punkt 15: eksport innen 30 dager, sletting innen 90 dager) og sletting av én samtale på forespørsel før lagringstiden er ute, gjøres i dag av Hi4 for hånd og er ikke bygget som funksjoner. Revisjonsloggen beholder kunde- og salgsopplysninger slik de var ved hver endring, også etter at kunden er slettet; om sletting av en kunde også skal fjerne dem der, må vurderes (artikkel 17).
5. **Avtaler med underdatabehandlerne må samles inn og gjennomgås:**
   - **AWS** (Amazon Web Services EMEA SARL): AWS GDPR Data Processing Addendum, som er en del av AWS Service Terms. Regionen er `eu-north-1` (Stockholm). Bedrock bruker EU-inferensprofiler (`eu.anthropic.*`), som kan behandle i andre EU-regioner enn Stockholm; det står i teksten.
   - **Soniox** (transkripsjon): hvilken juridisk enhet som er avtalepart, hvor den er etablert, databehandleravtale, om EU-endepunktet garanterer behandling bare i EU/EØS, og at data ikke brukes til trening. Hvis selskapet er etablert utenfor EU/EØS, trengs et overføringsgrunnlag (GDPR kapittel V) selv om serverne står i EU. Ikke verifisert.
   - **Idura** (BankID-megler): juridisk enhet, databehandleravtale, eller avklaring av om Idura er selvstendig behandlingsansvarlig for selve identifiseringen. VeriQall bør få sitt eget Idura-domene før produksjon.
   - **Vipps MobilePay AS** (Vipps Logg inn): Vipps' vilkår for Logg inn og avklaring av rollefordelingen.
   - **Amazon SES** (e-post) dekkes av AWS-avtalen.
6. **KI-forordningen (AI Act).** KI-vurdering av ansattes arbeid (flagg per samtale, tall per selger og coaching) kan falle inn under vedlegg III punkt 4 b (høyrisiko: KI som brukes til å overvåke og vurdere ansattes prestasjoner og atferd). Det må vurderes før lansering hva det krever av Hi4 som leverandør og av callsentrene som brukere, og når reglene gjelder i Norge gjennom EØS-avtalen.
7. **Arbeidsrett.** Opptak av ansattes samtaler og KI-vurdering av arbeidsprestasjoner er kontrolltiltak som krever drøfting med og informasjon til de ansatte (arbeidsmiljøloven kapittel 9). Det er callsenterets ansvar (vilkårene punkt 4), men bør stå i en veiledning til callsentrene.
8. **Angrerettloven og aksepten:** om lenke med BankID eller Vipps oppfyller kravet til skriftlig aksept, og om Vipps Logg inn kan brukes til aksept, må vurderes før modulen Salgsverifisering tas i bruk (`docs/plan.md` seksjon 14).
9. **Rutiner som ikke er skrevet:** håndtering av sikkerhetsbrudd (varsel til callsentrene innen 48 timer, databehandleravtalen punkt 10, og til Datatilsynet innen 72 timer) og jevnlig gjennomgang av hvem som har tilgang.
10. **Oppbevaring av regnskap:** fem år etter bokføringsloven står i teksten og må bekreftes (reglene for oppbevaring av regnskapsmateriale er endret de siste årene).
11. **Produksjonsmiljøet** finnes ikke ennå, og godkjenningen i Environment `production` er ikke verifisert. Tekstene beskriver løsningen slik den er bygget og kjører i staging. Staging bruker ekte BankID og Vipps, så interne testere får navnet sitt lagret der.
