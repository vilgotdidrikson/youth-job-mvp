# MatchnWork gemensam åtgärdsplan

Gemensam arbetslista för de kommande två veckorna och återstående lanseringsarbete. Omfattningen är större än en garanterad tvåveckorsleverans; prioriteringen styr vad som ska göras först. Följ den globala ordningen nedan. P1 ska vara klara före skarp lansering. P2 förbättrar kärnflödena och P3 är senare puts. Den globala ordningen tar hänsyn till beroenden; slutverifiering och lansering sker efter implementation även om de är P1. F = befintlig funktionalitet, N = ny funktion, D = design och text. L = lansering, tidigare beslut och kompletterande verifiering. N11/N12 (video) och N14/N15 (flera adresser och annonskopior) samt N16–N21/F26 (förenklad annonslivscykel, gemensamma jobbtyper, relevans och profilhjälp) är nya högt prioriterade funktioner. Inspelning N13 följer efter fungerande uppladdning och delning.

Videobeslut 2026-10-18: permanent profilvideo ska tas bort (N22). Video behålls i chatt (N12/N13), och företag ska kunna be om en frivillig video i samband med ansökan (N23). Ungdomen får avstå och ansökan skickas ändå; ingen väntan på videosvar eller uppladdning. Beslutet ersätter tidigare instruktioner om profilvideo och obligatoriska videokrav. Video ska hjälpa ungdomen att presentera sig. Psykologiskt personlighetstest och automatisk analys av personlighet från video ingår inte i denna plan. Befintliga egna exempel och motivation behålls.

För L-punkter innebär Ej påbörjad att denna samlade inventering/verifiering inte är avklarad, inte att all berörd funktion saknas. Tidigare byggda delar ska återanvändas. Fortsatt kodarbete är godkänt enligt prioriteringslistan, i avgränsade leveranser med publicering och verifiering.


## Regler för kodändringar

- Ändra endast kod som berör det område du arbetar med för stunden.
- Skriv minsta nödvändiga mängd kod. Om samma problem kan lösas med 50 rader i stället för 200, välj lösningen med 50 rader, med bibehållen funktion och säkerhet.

## GDPR och personuppgifter – samlad avstämning 2026-11-09

Beställt av användaren: samordna nuvarande och framtida GDPR-beslut i denna arbetsplan, först efter kontroll av befintlig omfattning. Detta tillägg är planering, inte ny produktkod, juridiskt godkännande eller aktiverad gallring. Interna ägar-, vinst-, kodöverlåtelse- och utträdesavtal ingår inte. Befintliga uppgifter, ägare, statusar och reservationer bevaras.

| Kort | Ansvar i planen |
|---|---|
| [F20](#f20) och [L15](#l15) | Slutliga villkor/integritetsinformation vid registrering, AI och ansökan; artikel 26-sammanfattning och arbetsgivarens information. |
| [L15](#l15) – nytt | Företagets avtal/bilaga, aktiv accept, behörighetskontroll och åtkomstspärr; åldersgräns, minderåriga, grunder, behandlingsregister, DPIA och AI-klassificering. |
| [F26](#f26), [N19](#n19) och [L14](#l14) | AI-indata för CV och matchning, minimering före anrop, relevant bredd, rättelse och separat val för återanvändbara svar. |
| [L12](#l12) | Gallring och nya ärendefrister enligt nedan; konton/påminnelser, rapporter, övergivna rekryteringar, backup och cache. |
| [L13](#l13) och [L16](#l16) – nytt ärendeflöde | Återanvänd automatisk export/radering; komplettera med skyddad manuell hantering och fristbevakning. |
| [L05](#l05), [L06](#l06), [L14](#l14) och [L16](#l16) | Adminåtkomst efter behov, incidentrutin, gamla sessioner, loggminimering och borttagning av token i URL. L05:s redan verifierade omfattning återöppnas inte. |
| [L14](#l14), [L10](#l10) och [L12](#l12) | Faktiska leverantörskonton/avtal, överföringar, loggar och väntelista. Produktion kräver separat samordning. |
| [L07](#l07) och [L08](#l08) | Sammanhängande dev-flöden, negativa API-/RLS-/Storage-prov och verifierade rättelser/gallring. |

### Beslutade kompletteringar till L12

- Verifieringshandlingar raderas 30 dagar efter avslutad företagsgranskning/slutligt avslutad komplettering. Behåll minimal notering om vad som kontrollerades, resultat, datum och granskare; noteringens egen bevarandefrist återstår.
- Support- och personuppgiftsärenden: minimal ärendelogg, beslut och nödvändig korrespondens tolv månader efter avslut. Onödiga arbetskopior och exporter raderas inom 30 dagar efter avslut eller tidigare när de saknar behov. Privata bilagor och samma handläggarbehörighet enligt L16; spara inte hela CV/chattar rutinmässigt.
- Hanterade modereringsrapporter: behörigt adminarkiv, radering ett år efter avslutad hantering. Öppna ärenden och filundantag får inte medföra obestämd lagring utan behovsprövning.
- Företagskonton: samma 24 månaders inaktivitet och påminnelser 30/7 dagar före som ungdomskonton. Användarens egen inloggade aktivitet återställer klockan; bakgrundsjobb/mejl gör det inte.
- Rekrytering utan aktivitet stängs efter sex månader, därefter sex månaders ansökningsfrist. Textchatt raderas vid den tidigaste av ansökans gallringsdag och tolv månaders chattinaktivitet; skrivskydd efter sex månader kvarstår.
- Vanliga egna tekniska loggar: 30 dagar. Nödvändiga incidentutdrag får separat prövad frist. Dokumentera avvikelsen från äldre 90-dagars körningsloggar före aktivering i stället för att tyst ändra historik.

### Beslutad komplettering efter gemensam genomgång 2026-11-09

Följande är användarens önskade produktregler och interna rutiner, inte lagstadgade frister, slutligt juridiskt godkännande eller verifierad implementation. De ersätter äldre förslagsstatus i berörda kort. Ingen ny kortreservation eller ändring av befintliga ägare/statusar görs genom dokumentationen.

| Område | Beslut och avgränsning | Kort |
|---|---|---|
| Avtalsbevis | Avtalstext, bilaga, version, godkännare och tidpunkt under avtalsrelationen samt tre år efter avslut. Juridisk kontroll av ändamål, nödvändighet och eventuella avgränsade undantag kvarstår. Minimal verifieringsnoterings egen frist är fortfarande inte separat avgjord. | L12/L15 |
| Incidentdokumentation | Tolv månader efter avslut som önskad normalfrist. Dokumenterat, avgränsat undantag när underlaget fortfarande behövs; juridisk kontroll kvarstår. Ingen radering av pågående ärende/tillsyn enbart på grund av normalfristen. | L12/L16 |
| Säkerhetskopior | Mål: raderade uppgifter ska försvinna ur säkerhetskopior inom högst 30 dagar. Faktisk leverantörskapacitet och DB-/filkopior måste verifieras innan löftet används externt. Återställning ska åter genomföra tidigare raderingar innan uppgifterna blir tillgängliga. | L12/L14 |
| Exportfiler | Tillfälliga nedladdningsbara registerutdragsfiler raderas från servern efter en timme; en ny kan skapas. Alla leveransvägar/länkar ska respektera fristen. Redan hämtade externa kopior omfattas inte av serverraderingen. | L12/L13 |
| Intresselista | Högst tolv månader utan övergång till konto eller aktivt förnyat intresse; tidigare radering när ändamålet upphör. Avregistrering stoppar utskick direkt och kontaktuppgifter raderas ur listan inom 30 dagar. Ingen automatisk kandidatregistrering/annan marknadsföring. Eventuell minimal spärrpost behöver separat grund och frist. | L10/L12/L14 |
| Mejl och arbetskopior | Relevant ärendeinnehåll förs till skyddad adminhantering. Överflödiga mejl/bilagor raderas ur den gemensamma inkorgen inom 30 dagar efter överföring; nödvändig dokumentation följer ärendefristen. Arbetskopior omfattas också av tidigare beslut om radering inom 30 dagar efter avslut eller tidigare när obehövliga. | L12/L16 |
| Teamåtkomst | Alla fem får gemensam mejlåtkomst och varsitt personligt adminkonto samt uttrycklig behörighet för integritetsärenden och incidenter. Tvåfaktorsautentisering är obligatorisk för samtliga adminkonton. Det innebär inte generell läsrätt till kandidatunderlag. | L05/L14/L16 |
| Handläggning | Den som är tillgänglig tar ärendet och markerar ”Jag hanterar detta”; övertagande tillåts. Första återkoppling inom fem arbetsdagar är intern målsättning. Öppna integritetsärenden/incidenter följs upp minst var 30:e dag. Visa tillämpligt sista svarsdatum och skicka påminnelser innan dess; den månatliga uppföljningen förlänger inga externa frister. | L13/L16 |
| Identitet och meddelanden | Begäran normalt inloggad; mejlärenden kräver separat proportionerlig identitetskontroll, inte rutinmässig ID-kopia. Mejlnotiser om integritetsärenden innehåller endast ärendenummer och länk, inte ärendeinnehåll/personuppgifter/bilagor. Ärenden fungerar även för personer utan konto. | L13/L16 |
| Rättelser | Ungdomar kan anmäla fel i skickad ansökan eller AI-bedömning; rätta underlaget och underrätta berörda företag. Spårbar rättelse får inte skriva om ett tidigare avtalsbevis eller sprida andra ansökningars uppgifter. | F26/N19/L13/L16 |
| Incidentansvar | Misstänkta dataläckor/obehörig åtkomst rapporteras internt omedelbart till Vilgot och Max som samordnar. Någon av övriga tre kan ta över direkt om båda är frånvarande. Alla fem behåller beslutad ärendeåtkomst. | L16 |
| Företagsspärr och ändringar | Återkallad verifiering eller avslutat avtal spärrar kandidatåtkomst. Väsentliga avtalsändringar kräver ny accept före fortsatt användning av rekryteringsfunktionerna; tidigare godkända versioner bevaras som avtalsbevis. Detta är vald produktregel. | L15 |

### Senaste verksamhetsbeslut och återstående dokumentarbete 2026-11-09

Användaren har nu beställt att även besluten efter föregående sammanställning och det återstående GDPR-arbetet ska införas här. Uppdatera befintliga kort; inga nya parallella GDPR-kort eller ändrade ägare/statusar införs. Denna leverans omfattar endast planen, inte produktkod eller publicerade juridiska texter.

- Intresselistan används bara för lanseringsinformation och besked om att tjänsten är live, inte framtida erbjudanden/nyhetsbrev. Tidigare beslutade avregistrerings- och gallringsfrister gäller.
- Användningsstatistik är en möjlig framtida funktion som behöver egen prövning före införande; ingen statistikfunktion beställs nu.
- Verkliga CV:n, profilsvar och AI-bedömningar får inte återanvändas för att testa eller förbättra MatchnWorks AI. Använd fiktiva uppgifter; kontroll av leverantörens egna villkor/inställningar kvarstår.
- Företag får använda kandidatuppgifter endast för den aktuella rekryteringen, utan egen kandidatbank, marknadsföring eller överföring till externa AI-tjänster. Efter anställning medges bara nödvändiga uppgifter för anställningsavtal och personaladministration under företagets separata ansvar; undantaget ger inte generell export av CV, AI-bedömning eller hela kandidatunderlaget.
- Företagets vanliga kontaktmejl används om annan dataskyddsadress inte anges. Rekryteringsinformationen lämnas genom egen relevant länk eller ifylld mall hos MatchnWork och visas före ansökan. Inget separat krav på namngiven dataskyddsperson eller extern policysida införs; eventuellt dataskyddsombud anges där tillämpligt.
- Ungdomar uppmanas att undvika känsliga uppgifter och personnummer i CV/fritext. Företag får inte efterfråga hälsa, religion, politiska åsikter eller andra känsliga uppgifter och inte onödiga personnummer i plattformens frågor. Om uppgifter ändå lämnas begränsas åtkomst och innehållet tas bort/ersätts med ungdomens hjälp, utan onödiga kopior; redan delat underlag/mottagare ska följas upp.
- Återkallad ansökan spärrar företagets åtkomst till ansökans CV, svar och AI-bedömning direkt samt notifierar företaget neutralt utan underlagskopior. Textchatten skrivskyddas direkt för båda parter, tidigare meddelanden följer gallringsregeln i L12. Spärrat underlag får inte öppnas genom gamla chattbilagor/länkar. Ingen automatisk återöppning genom ett bakgrundsjobb.
- Kandidatåtkomst får tillfälligt pausas vid misstänkt personuppgiftsmissbruk under utredning enligt L15/L16. Återkallad verifiering/avslutat avtal och väsentligt ändrade villkor följer tidigare spärr-/omacceptbeslut.

| Befintligt kort | Det som ska göras härnäst | Läget och beroenden |
|---|---|---|
| F20/L15 | Förbered begriplig integritetsinformation för ungdomar och företagskontakter, kort information vid AI/ansökan samt väsentligt innehåll i artikel 26-fördelningen. | Kan skrivas med markerade öppna fält. Slutlig ansvarig, grund, minderårigflöde och faktisk leverantörsbehandling fastställs före publicering. |
| F20/L15 | Skriv företagets ifyllbara mall för information till sökande, med identitet/kontakt, behandling/ändamål, rättslig grund, mottagare/överföringar, lagring och rättigheter. | Företaget ansvarar för korrekta uppgifter om sin hantering; ingen malltext får påstå att alla företag har samma grunder, lagring eller leverantörer. Slutligt innehåll granskas före användning. |
| L15 | Färdigställ behandlingsförteckningen och samordna företagsavtal/dataskyddsbilaga med de nya besluten. | Förberedda arbetsdokument: Behandlingsförteckning v0.1, Företagsavtal v0.5, Bilaga A v0.2 och Leverantörer lagring och rutiner v0.3 samt Konsekvensbedömning v0.1, daterade 2026-11-09. De är inte signeringsklara eller intyg om faktisk drift. Chattskrivskyddsbeslutet ska föras in vid nästa dokumentrevidering. |
| L15/F26/N19 | Förbered DPIA med konkreta dataflöden, behov/alternativ, risker för ungdomar, planerade skydd och kvarstående risk. | Arbetsutkast Konsekvensbedömning v0.1 finns med R1–R8, alternativ, åtgärder och verifieringskrav. Juridisk klassificering, riskprövning, målgruppssynpunkter, verifierade skydd och ansvarigt slutbeslut återstår; utkastet är inte en avslutad konsekvensbedömning. |
| L14 | Kontrollera faktiska leverantörsavtal och datainställningar och koppla resultaten till register/integritetstext. | Inventeringen finns redan. Behåll bevis på kundpart, avtal/version/anslutning, länder/överföringar, datadelning, åtkomst och logg-/backup-/raderingsfrister. Offentliga standardvillkor räcker inte som kontokontroll. |
| L12/L13/L16/N19/L07 | Omsätt verksamhetsreglerna i befintliga åtkomst-, rättelse-, ärende- och gallringsflöden och verifiera hela kedjan senare. | Framtida implementation/verifiering; denna dokumentleverans bygger eller aktiverar inget. Bevara övriga pågående reservationer. |

Dokumentkontroll för denna leverans: avstämt mot aktuell dev och öppna PR:er samt de uttryckliga besluten i samtalet. Bara berörda plankort kompletteras; befintlig verifieringshistorik bevaras. Juridiska frågor och konto-/leverantörskontroller förblir öppna. Dokumentationsbranch: `codex/gdpr-remaining-plan-20261109`.

### Juridiska frågor och kontroller som återstår

- Faktura-/redovisningsfrist fastställs separat enligt tillämpliga krav; håll ekonomiskt underlag avskilt från kandidatdata. Fastställ även minimal verifieringsnoterings och eventuell spärrposts egen grund/frist före aktivering.
- Rådgivarens inskickade rollutlåtande pekar på artikel 26. Exakta gemensamma/separata moment, namngivna ansvariga inklusive extern medgrundares faktiska roll, rättsliga grunder, minderårigas flöde och AI-klassificering återstår. Fyra frågor har skickats till rådgivaren. Utkast är inte slutligt godkända texter.

### Genomförande efter besluten – 2026-11-09

Detta är en avgränsad ordning inom GDPR-arbetet, inte en ny global prioriteringslista eller ett övertagande av andras reservationer.

| Steg | Kan förberedas nu | Krävs före skarp användning |
|---|---|---|
| 1. Ärenden och åtkomst (L16/L13/L05) | Personliga adminbehörigheter/tvåfaktorsgräns, ärendestatus och övertagande, privata bilagor, identitetskontroll, fristfält/påminnelser, innehållsfria mejlnotiser och incidentrutin. Återanvänd export/radering. | Behörighet för alla fem individuellt, verifierad mejlåtkomst, server-/RLS-/Storage-prov och utbildad handläggning. Alla fems åtkomst ersätter inte ansvarsfördelningen som ska fastställas juridiskt. |
| 2. Gallring och återställning (L12/L13/L14) | Kategorier/startpunkter och beslutade frister, schemalagda återförsök, exportfrist, gallringsdagar för ärenden och separata dokumenterade undantag. Ta fram återställningsrutin för tidigare raderingar. | Rättsligt stöd/nödvändighet, verkliga leverantörsfrister och lyckade gräns-/fil-/återställningsprov. Aktivera inte destruktiv gallring genom dokumentändring. |
| 3. Företagsaccept och spärrar (L15) | Versionsmodell, låst avtalskopia, godkännandeflöde, granskningsstatus, återkallande och omaccept med fiktiv avtalstext/testföretag. | Fastställda parter/roller, slutligt avtal/artikel 26-bilaga och verifieringsmetod; positiva/negativa flöden innan kandidatåtkomst. |
| 4. Information och AI (F20/F26/N19/L14/L15) | Dataflödesinventering per funktion, minimeringskontroller för CV/matchning och rättelseväg. Strukturera integritetstext och behandlingsregister med öppna fält, utan att publicera juridiska antaganden som fakta. | Rådgivarens svar om grunder, 15–17-åringar, exakta roller, DPIA/AI-klassificering samt faktiska mottagare, leverantörsavtal och lagringsuppgifter. |
| 5. Slutverifiering (L07/L08) | Fiktiva testfall för personligt admin-/företags-/ungdomskonto, åtkomst, export, rättelse, radering, incident och avtal. | Verkliga dev-flöden inklusive negativt API-/Storage-prov, återförsök och tidsgränser; kvarstående juridiska/leverantörsblockerare lösta före skarp lansering. |

Minimikrav vid verifiering: samtliga fem behöriga konton och en obehörig admin, otillräcklig tvåfaktor, två samtidiga handläggare, korrekt övertagande, påminnelser före svarstid, neutral mejlnotis, identitetskontroll utan rutinmässig ID-kopia, fel ansöknings-/bilage-ID, utgången entimmesexport, avregistrering utan fler utskick, återkallad företagsverifiering och väsentligt ändrat avtal. Återställningsprov ska visa att redan raderade uppgifter inte åter exponeras.

Dokumentationsleverans: Vilgot / Codex, branch `codex/gdpr-decisions-consolidation-20261109`. Kontrollerat: aktuell dev och öppna PR:er, befintliga relevanta kort, överensstämmelse med samtalets beslut samt att övriga korts innehåll/ägare/status är bevarade. Ingen ny produktkod, konto-/leverantörskontroll, funktionsverifiering eller produktionsändring ingår.

### Avgränsad kontrollstatus

Dokumentationsleverans: Vilgot / Codex, branch codex/gdpr-plan-completion-20261109. Befintliga kort och öppna PR:er kontrollerades före tillägget. Den tidigare skrivskyddade kontrollen 2026-11-09 visade DevStaging i eu-central-1, Primary i eu-west-1 och separata Vercel-projekt. Kundpart/plan/DPA-anslutning och full backup-/regionkedja var inte verifierade. Vid kontrollen var ansöknings-/chattgallring och videoradering avstängda i konfigurationen; exportstädcron var inaktiv. Detta är en ögonblicksbild, inte påstående om framtida drift. Senare verifierad livekontroll har företräde. Ingen inställning, kodfunktion eller faktisk personuppgiftsbehandling ändras genom detta tillägg.

## Arbetssätt

- Läs AGENTS.md och denna fil före arbetet. Hämta aktuell dev och kontrollera pågående uppgifter och PR:er.
- Reservera en punkt med ansvarig och branch i en publicerad ändring innan kodarbete börjar. En reservation i en opushad lokal fil är inte en gemensam reservation.
- En ägare per punkt. Vid samtidiga reservationer avgör första publicerade reservationen; samordna manuellt innan fortsatt arbete. Filen är ingen automatisk låsmekanism.
- Status: Ej påbörjad → Pågår → För granskning → Klar. Blockerad används med konkret blockerare och nästa steg.
- Egna branches och små PR:er till dev. Ändra bara egna punkter och samordna gemensamma filer, API:er och migrationer.
- Klar kräver att ändringen är införd i dev och kriteriet Klar när är verifierat. Implementerad kod eller godkända lokala kontroller räcker inte ensamt.
- Efter varje arbetsinsats: ange ändringar, verkligt genomförd verifiering, återstående begränsningar och länk till PR/commit. Skriv inte att webbflöden verifierats om bara bygg/typecheck har körts.
- Beroenden har företräde: gemensamma profilfakta före förifyllning, strukturerade jobbuppgifter före detaljerade filter. Vid avsteg dokumenteras orsaken.

## Design inom varje leverans

Beslutat 2026-10-26: Följ auditens visuella målbild även när nya funktioner och knappar byggs. Återanvänd gemensamma komponenter/tokens och gör avgränsad designputs på det som berörs, enligt relevanta designkort. Den större designmigreringen följer befintlig ordning; inga nya vägledningskrav eller orelaterade ombyggnader införs. Se även AGENTS.md.

Precisering 2026-10-26: Den förenklade företagsdemon ska erbjuda färdiga annonser/rekryteringsdelar att öppna direkt och fri möjlighet att prova egna ändringar. Målbilden är fortsatt simplistisk: minska onödiga textelement, små etiketter, upprepad kontext och kontroller utan tydligt syfte. Detta preciserar designutförandet, inte befintliga produktregler eller övriga uppgifters status. Annonsbaserad kandidatvisning dokumenteras separat i [N25](#n25); produktbygget är pausat enligt användarens aktuella avgränsning.

## Gemensam prioriteringsordning

### Designreferens från företagsdemon – beställt 2026-10-26

- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch: `codex/design-demo-reference-20261026`.
- Omfattning: Dokumentera användarens önskade designriktning (stilren, clean och informativ) med företagsdemon som konkret referens. Endast dokumentation; befintlig prioritering, ägare och status för övriga punkter är oförändrade.
- Reserverat före ändringen: publicerad dokumentreservation `4b20447`; ingen frontendimplementation eller övertagning av D05, DA-04–DA-06 eller andra pågående punkter.
- Levererat: [Jämförelse och designriktning i auditplanen](DESIGN_AUDIT_2026-10-22_1.md#demo-design-direction), implementation av dokumenttillägget `35b2dd9`. Beskriver hierarki, neutrala arbetsytor med återhållna rosa accenter, typografi, luft, diskreta kanter/skuggor och hur detta samordnas med befintliga punkter. Företagsvyn är första referens inom DA-12 utan att ändra globala ordningen. Demons mindre text/tryckytor, kortare formulär och simulerade regler ska inte kopieras till produkten.
- Faktiskt kontrollerat: aktuell audit/åtgärdsplan och relevanta frontendfiler; driftsatt dev-startsida och /features visuellt; demo och dess tidigare webbtest i denna session. Dokumentkontroll bekräftar att allt ursprungligt auditinnehåll är oförändrat och att interna uppgiftslänkar/ankare är giltiga.
- Användarens precisering 2026-10-26: Det är demons visuella design som är referensen: layout, typografi, luft, gruppering, ytor och återhållna rosa accenter. Informativ betyder väl presenterad befintlig information. Tillägget inför inget krav på mer vägledning, förklaringspaneler eller guidade steg. Tidigare planerade hjälptexter, validering och tomvyer behåller sin ursprungliga omfattning.
- Förtydligande 2026-10-26: Designreferensen vägleder utförandet av befintliga uppgifter och ersätter ingen tidigare plan. Se [avstämningen mot befintliga mål](DESIGN_AUDIT_2026-10-22_1.md#demo-design-direction). Denna fil styr fortsatt global ordning, beroenden, ansvar, status och produktbeslut; auditens tekniska kriterier och tillgänglighetskrav gäller fortsatt. Inga nya lanseringskrav eller återöppnade klara funktionskort införs.
- Avstämt: DA-04–DA-06 (befintliga tokens/skalor/kontrast), DA-12 (företagsvyn först, en vy per leverans), D05/DA-15 (marknadsstruktur), D07/D08/F20 (text, tomvyer och hjälp), F04/F05/F26/N19 (navigation och underlag), N16/N23/N24/L04 (produktregler) samt DA-16/F23/L08 (mobil och tillgänglighet). Befintliga mål, ordningsnummer, ägare och status är bevarade.
- Begränsning: /company krävde inloggning; jämförelsen av inloggade produktvyer bygger på kod. Ingen ny inloggad visuell acceptans, inget produktbygge eller funktionstest påstås. Dokumentet är ett designunderlag, inte genomförd frontendmigrering.

- Infört i dev: [PR #114](https://github.com/vilgotdidrikson/youth-job-mvp/pull/114), merge `f041f38`. Visuell precisering och löpande designprincip införda; ingen frontendändring i den PR:n.

### Designunderlag MatchnWork leverans 1 – beställt 2026-12-02

- Status: För granskning
- Ansvarig: William / Claude
- Branch: `claude/design-handoff-leverans1`
- Omfattning: Första granskningsleveransen av designunderlaget i `docs/design/` (HANDOFF.md, design-system, frames). Gemensamma tokens och komponenter (`--color-border-control`, `--color-success-text`, StatusBadge, ikoner, formulärfält), navigationen, ungdomens Upptäck (U4) och företagets kandidatvy (F3/F4). Endast presentation; logik, API, validering och felmeddelanden ändras inte. Övriga vyer i HANDOFF §4 rullas ut först efter godkänd riktning.
- Verifierat lokalt: TypeScript, produktionsbygge, `check:design-tokens` (baslinjen sänkt till 135 textstorlekar), `test:job-search`, `test:discovery-filters`, `test:discovery-undo`, `test:job-discovery`, `test:ad-candidates`, `test:assessment-progress` (testets modulstubbar utökade för nya importer), `test:assessment-history`, `test:company-navigation`, `test:recruitment-review`, `test:recruitment`, `test:accessibility`, `test:platform-visuals`. Skärmbilder med fiktiv data i ett lokalt testskal (ej incheckat) vid 390, 768 och 1440 px, se `docs/design/leverans1/`.
- Infört i dev: [PR #268](https://github.com/vilgotdidrikson/youth-job-mvp/pull/268), merge `9351146`.
- Beslut 2026-12-02 (William): beslutsknapparna heter som i framen (*Intresserad – öppna chatt* / *Inte aktuell*, bekräftelsen behålls), matchningsunderlaget visar procent och kraven under en egen flik, övriga avvikelser i PR #268 godkända.
- Verifierat 2026-12-02 i driftsatt dev (efter #270) med Vilgots fiktiva QA-konton (Testforetag2, Testungdom), Chromium 1440/768/390 px: kandidatvyn med riktig ansökan (lista, profil, underlag, beslutsknappar, mobil listan/ansökan-växling med Tillbaka-post i adressen), Upptäck tom vy och Sparade med riktiga kort, tangentbordsfokus på kortet, ingen horisontell scroll och inga sidfel. Inte testat: själva swipe-besluten (kontot hade inga osedda jobb) och AI-bedömning med kriterier (ingen fanns för ansökan).

### DA-18 · Designfeedback inför release – 2026-12-07

- Status: För granskning
- Ansvarig: Codex
- Branch/PR: [`codex/da18-design-feedback-20261207`](https://github.com/vilgotdidrikson/youth-job-mvp/compare/dev...codex/da18-design-feedback-20261207)
- Ändrat: Inloggningsknappen på publika `/jobb`, födelsedatumfälten i kort onboarding och profil, praktiska förval för verktyg och kunskaper samt knappen Anmäl annons på jobbdetaljen.
- Verifierat: Produktionsbygge, TypeScript, riktad ESLint, profil-, jobb-, modererings- och tillgänglighetsprov, designtokens och lokalt HTTP-prov av startsidans länk och `/jobb`.
- Återstår: Visuell granskning av knapparna och tangentbordsprov av övergången från år till månad i svensk datumordning.

### Lanseringsfixar för Upptäck, kandidatvyn, annonsbyggaren och matchningen – 2026-12-09

- Status: För granskning. Ansvarig: Vilgot / Codex. Branch: [`codex/da18-f26-release-polish-20261209`](https://github.com/vilgotdidrikson/youth-job-mvp/compare/dev...codex/da18-f26-release-polish-20261209) från dev `7d377c6`.
- Omfattning: Tomt jobbflöde, annonsväljare och design i kandidatvyn, samlade annonskrav, språk utan obligatorisk nivå, matchningsunderlag från CV och jobbprofil samt automatiska kompletteringsfrågor. Samordnar DA-18, N25, F05/F26, N19 och N24. Öppna PR:er kontrollerade före byggstart.
- Ändrat: Annonsväljare direkt i Ansökningar, lanseringstext vid tomt jobbflöde, samlade absoluta krav som också syns i annonsen, borttagna paneler och snabbredigeringar samt bekräftad radering av lokalt utkast. Språk kan fyllas i utan nivå, matchningen läser CV och jobbprofil med befintliga delningsgränser, och kompletteringskön använder tidsstämpeln från uppdaterat underlag.
- Verifierat: Produktionsbygge, TypeScript och riktade tester för språk, helgtillgänglighet, matchningsunderlag, annonsbyte, utkast, annonsredigering och kompletteringar. SQL-migration `20261209120616` verifierad i DevStaging med befintliga och tomma språknivåer.
- Drift: DevStaging-arbetaren för matchning låg avstängd utan mål trots aktivt schema. Kopplas till dev efter att deployen är klar. Inloggad acceptans i dev återstår för företagets och ungdomens vyer.

### Kandidatvy, chattar och CV-länk inför lansering – 2026-12-09

- Status: För granskning. Ansvarig: Vilgot / Codex. Branch: [`codex/da18-candidate-chat-polish-20261209`](https://github.com/vilgotdidrikson/youth-job-mvp/compare/dev...codex/da18-candidate-chat-polish-20261209) från dev `6c0e83b`.
- Omfattning: Kandidatvyn efter #290, begripligt matchningsunderlag, samlade svar, CV-länk från ansökningar, ungdomens profil samt mobil- och datorlayout för chattar. Öppna PR:er kontrollerade före byggstart.
- Ändrat: Kandidatvyn har fyra fasta flikar, bred CV-yta och beslut nära kandidatens namn. Svar och kompletteringar ligger på ett ställe. Matchningsvyn visar kriterier med stöd, motsägelse och saknat underlag. Historiken har större mellanrum och tekniska CV-fält visas som läsbar text. Ungdomens ansökningar länkar direkt till det sparade CV:t. Panelen Bekräftad erfarenhet är borttagen från jobbprofilen. Chatthuvudet fungerar med långa namn på mobil och chattpanelen har mer utrymme på dator.
- Verifierat: Produktionsbygge med TypeScript, riktad ESLint, kandidat-, chatt-, historik-, fråge-, CV- och tillgänglighetsregressioner. Chromium med fiktiv API-data vid 320–1440 px, inklusive långt CV, beslut vid kandidatnamnet, komplett Svar-flik, långa chattnamn och CV-länken från ansökningar. Fysisk mobilkontroll återstår.

### DA-18/D02 · Högre chattvy på dator – 2026-12-09

- Status: För granskning. Ansvarig: Vilgot / Codex. Branch: [`codex/da18-desktop-chat-height-20261209`](https://github.com/vilgotdidrikson/youth-job-mvp/compare/dev...codex/da18-desktop-chat-height-20261209) från dev `62cf219`.
- Omfattning: Mer höjd för konversationen på dator, särskilt på lägre laptopskärmar. Öppna PR:er kontrollerade före byggstart.
- Ändrat: Chattrubriken ligger i inkorgen, konversationen använder den tillgängliga skärmhöjden och den öppna rekryteringspanelen får ett eget höjdtak på dator.
- Verifierat: Chromium före och efter med fiktiv API-data. Vid 1280 × 720 px växte konversationen från 530 till 598 px och meddelandeytan från 121 till 250 px med rekryteringsdetaljerna öppna. Skrivfältet syns vid 1280 × 600, 1280 × 720 och 1440 × 900. Mobilvyn och Tillbaka till inkorgen kontrollerades vid 375 px. Chattregressioner och riktad ESLint passerade.

### Pågående arbete 2026-12-09

- L04/N26 · Codex · `codex/l04-n26-hire-payment-20261209` · För granskning. Registrering utan obligatorisk första arbetsdag, separata dialoger och genväg från ungdomens notis. Företaget går från anställningen till rätt faktura och väljer kort eller faktura. Testverktyget använder aktiv admins sessionskontroll. Migration `20261209130713` är införd i DevStaging. Transaktionella prov för testfaktura och bankgiro passerar med rollback. Chromium har verifierat dialogerna i båda rollerna, rätt faktura, PDF och Checkout-omdirigering med simulerade HTTP-svar. Färsk exportkatalog visar oförändrad kolumntyp för startdatum och tidigare avvikelser i andra delar av registret. Kör ett nytt sandboxköp på dev efter driftsättning. Produktionsrelease kräver införande av migrationen och separat aktivering av Stripe.

### Reviderad produktinriktning – beställt 2026-10-18

- Beslutat dokumenttillägg: Ersätt Mer om kandidaten med jobbspecifikt ansökningsunderlag enligt F26/N19 och docs/PROFIL_OCH_RELEVANS.md. Visa granskat CV, relevanta direkt läsbara praktiska fakta, källgrundade kriterier/belägg och uttryckligen delade ansökningssvar/frivillig video. Ingen generell företagsåtkomst till jobbprofilen, inte heller via API/databas. Ungdomen får förhandsvisa delningen och matchningens uppgiftsunderlag. Exakt bostadsadress utesluts från strukturerat underlag; arbetsplatsens adresser i annons/karta bevaras. Kontaktuppgifter i original-CV måste uppmärksammas. Beslutet är inte implementerat eller säkerhetsverifierat genom denna dokumentuppdatering (`codex/f26-n19-application-plan-20261018`).

- Beslut och acceptanskriterier: `docs/PROFIL_OCH_RELEVANS.md`. Framtidsidéer finns i det befintliga dokumentet MatchnWork-Idebank.md; de aktiveras inte genom denna plan.
- N16 ersätter det gamla kravet på antal tjänster och automatiskt lyft. N17 → N18 ger gemensamma jobbtyper före relevans; F26 granskar kärnmatchningen; N19 → N20/N21 ger gemensam profilgrund före nya AI-ingångar. Delordning 13.1–13.6 läggs före återstående ordinarie lista enligt beställningen; övriga uppgifters status ändras inte.
- Reserverat före kodarbete 2026-10-20: F26/N19 avgränsad synlighetsändring, Codex, `codex/f26-public-job-information-20261020`, [PR #84](https://github.com/vilgotdidrikson/youth-job-mvp/pull/84). Ungdomsvyn visar enbart publicerat annonsinnehåll; interna kriterier/rollsammanfattningar/vikter förblir företags-/serverunderlag. Företaget får tydliga fasta avsnitt, inga synlighetsval per fält. Godkända egna källuppgifter och delningsförhandsvisning bevaras. Profil-/CV-utökning och nya AI-datafält inväntar separat GDPR-avstämning.

- Reserverat före kodarbete: N16, Vilgot / Codex, `codex/n16-annonsflode-20261018`. Första leveransen omfattar bara slopat platskrav; övriga nya punkter reserveras separat vid byggstart.

### Profilflöde och informationsöversyn – beställt 2026-10-14

- Status: Granskad 2026-12-02, Vilgot / Codex, `codex/profile-journey-20261014`, [PR #58](https://github.com/vilgotdidrikson/youth-job-mvp/pull/58), implementation `461476d`.
- Reserverat före kodarbete: F15/F16/F18/D02 och uppföljning N11/N13. Fast ordning CV → Video → övriga profildelar, stegantal och uttryckligt fortsätt/pausa. Profilen samlas i Översikt, Din jobbprofil och Inställningar, med öppningsbara CV-/video-/allmänprofilramar. Informationskällor, användning och sparning inventeras; överlapp förenklas utan dataförlust. Företagsdelarna av F10 ingår inte. Migrationshistorik och produktion ändras inte.
- Implementerat: Sex fasta steg med CV/video först, aktivt fortsätt/pausa efter sparning, stabil CV-bekräftelse utan timer, tre profilflikar och öppningsbara ramar. Kontaktuppdatering isolerad från CV, CV-ägda språk tydliggjorda och separat sparning av kompletterande delar. Chattens desktopnavigation och rubrik har komprimerats; meddelandeytan följer tillgänglig skärmhöjd. Se `docs/PROFILE_DATA_REVIEW.md` för datakällor, användning, avvägningar och acceptanstest.
- Verifierat lokalt: produktionsbygge med webpack och TypeScript, riktad ESLint, `test:profile-journey` inklusive profilhämtning, `test:profile-video`, `test:matching`, `test:application-supplement`, `test:recruitment`, CV-faktagranskning, CV-konsistens, godkänt CV-sparande och auth-route-kontrakt. Transport-/kameratester är simulerade.
- Återstår: användarens visuella acceptanstest i dev, fysisk kamera/mikrofon samt mobil med tangentbord. Autentiserad testwebbläsare blockerad av kvarvarande inloggningsskydd. Dessa kriterier markeras inte som verifierade.


### L11 OpenAI-modellmigrering – uttryckligt tillägg 2026-10-14

- [x] Klar
- Prioritet: P1, före fortsatt ordinarie lista enligt användarens beställning.
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/l11-openai-migration-20261014`, [PR #53](https://github.com/vilgotdidrikson/youth-job-mvp/pull/53), mergad till dev `ec287b7`.
- Åtgärd: Flytta återstående GPT-4-textmodeller till GPT-6 Luna och migrera pensionerade ljudmodeller med korrekta API-kontrakt. Bevara dold röstfunktion, behörigheter, kostnadsgränser och faktagranskning.
- Klar när: Kod införd i dev, regressioner och bygge passerar, aktiva CV-anrop verifierade och ljudmigreringens verifieringsnivå uttryckligen redovisad.
- Implementerat: CV/faktahämtning och röstbeslut använder GPT-6 Luna med Responses och uttrycklig reasoning none. Kända gamla GPT-4-överstyrningar mappas till Luna; separata arbetslastinställningar behålls. Färdig röstinspelning använder gpt-transcribe med languages-array. Generiska frågor läses via gpt-realtime-2.1-mini på serverns Realtime-WebSocket och returneras som begränsad WAV; timeout, fel, avbrott, cachenyckel och ljudversion hanteras. WebRTC-modellen är gpt-realtime-2.1. Röstfunktionen förblir dold/avstängd. Dokumentation, livekontrollskript och låst ws-beroende uppdaterade.
- Verifierat: Modell-/parameterregressioner, simulerade Realtime-händelser (framgång, timeout, fel, tomt/ofullständigt ljud, för stor utdata, avbrott), WAV-header och verklig OpenAI-SDK-serialisering av languages[] mot simulerad transport passerar. F02, F03, samlad CV-sparning, sync-API, CV-quality och matching passerar. TypeScript, riktad ESLint utan fel och fullständigt webpack-produktionsbygge passerar.
- Webbverifierat efter merge 2026-10-14: Inloggat fiktivt QA-konto i driftsatt dev kunde skriva om CV med AI utan API-fel. Redigering av svenska från Flytande till Grundläggande följt av Uppdatera profilfakta från texten gav motsvarande strukturerad språknivå. Godkännanderutan förblev avmarkerad och sparknappen spärrad. Inga CV-ändringar sparades till profilen under detta test. Dev-driftsättningen av merge-commit har godkänd byggstatus.
- Återstår / begränsning: Lokal OpenAI-nyckel saknas, därför har ljudets modellåtkomst och svenska uppspelning/transkribering inte liveverifierats. Röstfunktionen är fortsatt avstängd och får inte aktiveras utan sådan separat verifiering. L11:s kriterium kräver uttryckligt redovisad ljudverifieringsnivå, inte aktivering. Inga nycklar har extraherats eller exponerats. N11 har reserverats separat efter denna leverans.

### Statusavstämning 2026-11-12

Översikt och berörda kort har stämts av mot mergade leveranser till och med PR #200. N09/F19, kontoval N10, textarbete D07 och CV/PDF L09 är För granskning. F12/F20, L15:s dokumentunderlag och L16:s säkerhetsgrund är Pågår med kvarvarande implementation uttryckligen angiven. Ingen punkt kryssas Klar genom dokumentavstämningen. Tidigare delreservationer och andra ägares arbete bevaras; detta är ingen ny produktreservation.

Vid avstämningen: **31 Klar, 35 För granskning, 13 Pågår, 7 Ej påbörjad och 1 Blockerad** (87 kort). N11 är ett historikkort ersatt av N22 och ingår i översiktens 35 För granskning; aktiva återstående kort är därför 55. Pågår + Ej påbörjad är **20**, plus en separat blockerad punkt. Antalet öppna kort ändras inte av att byggda delar får rätt status. Ny status ersätter äldre statusbesked i historiska leveransanteckningar; respektive klart-kriterium och återstående acceptans gäller fortfarande.

### Releasegranskning 2026-12-02

Vilgot har godkänt avstämningen av de granskade punkterna och bekräftat fysiska tester samt separat test av personuppgiftsärenden. [N23](#n23) är granskat och ligger utanför releasen. Fyra underkända testfall återstår för omprov i dev. Se [granskningsprotokollet](REVIEW_F12_L07_L08_L17_DA04.md#releasegranskning-2026-12-02). Status i tabellen nedan avser aktuellt läge. Kvarvarande arbete inom bredare kort och separata lanseringsbeslut framgår av respektive kort.

| Ordning | ID | Prioritet | Åtgärd | Status | Ansvarig |
|---|---|---|---|---|---|
| 1 | [L01](#l01) | P1 | Återställ ett godkänt produktionsbygge | Klar | Vilgot / Codex |
| 2 | [F01](#f01) | P1 | Gör profilbyggaren tillgänglig | Klar | Vilgot / Codex |
| 3 | [F02](#f02) | P1 | Stoppa påhittade fakta i AI CV | Klar | Vilgot / Codex |
| 4 | [F03](#f03) | P1 | Samordna CV text och strukturerade profilfakta | Klar | Vilgot / Codex |
| 4.1 | [N22](#n22) | P1 | Ta bort permanent profilvideo | Klar | Vilgot / Codex |
| 5 | [N11](#n11) | P1 | Tidigare profilvideo – ersatt av N22, historik | Klar | Vilgot / Codex |
| 6 | [N12](#n12) | P1 | Video i chatten | Klar | Vilgot / Codex |
| 6.1 | [N23](#n23) | P2 | Frivillig videoförfrågan vid ansökan | Granskad (utanför releasen) | Vilgot / Codex |
| 7 | [N14](#n14) | P1 | Publicera samma annons på flera adresser | Klar | Vilgot / Codex |
| 8 | [N15](#n15) | P1 | Kopiera befintliga annonser till nya utkast | Klar | Vilgot / Codex |
| 9 | [F04](#f04) | P1 | Rätta företagets första navigation | Klar | Vilgot / Codex (kod), Max / Claude (verifiering) |
| 10 | [F05](#f05) | P1 | Gör matchningsanalysen begriplig och användbar | Klar | Vilgot / Codex |
| 11 | [F06](#f06) | P1 | Förklara pris och anställningsavgift | Klar | Vilgot / Codex |
| 12 | [L04](#l04) | P1 | Färdigställ och verifiera anställningsbekräftelsen | Klar | Vilgot / Codex |
| 13 | [N16](#n16) | P1 | Slopa obligatoriskt platsantal och behåll manuell annonsstatus | Klar | Vilgot / Codex |
| 13.1 | [N17](#n17) | P1 | Gemensamma jobbtyper med fria annonstitlar | Klar | Codex |
| 13.2 | [N18](#n18) | P2 | Relevant och varierat jobbflöde | Klar | Codex |
| 13.3 | [F26](#f26) | P1 | Granska matchningens rättvisa och faktaunderlag | Klar | Codex |
| 13.4 | [N19](#n19) | P2 | Samlad jobbprofil och ett kort grund-CV | Klar | Vilgot / Codex |
| 13.5 | [N20](#n20) | P2 | Bygg hela jobbprofilen med chatt eller formulär | Klar | Vilgot / Codex |
| 13.6 | [N21](#n21) | P2 | Valfri genomläsning av uppladdat CV | Klar | Vilgot / Claude |
| 14 | [L02](#l02) | P1 | SMTP och tillförlitliga e-postutskick | Klar | Vilgot / Codex |
| 15 | [L03](#l03) | P1 | Automatiserad fakturering vid bekräftad anställning | Klar | Vilgot / Codex |
| 15.1 | [N26](#n26) | P2 | Stripe Checkout och avstämning för testfakturor | Klar | Vilgot / Codex |
| 16 | [F08](#f08) | P2 | Tydliggör verifieringsunderlag och handläggning | Klar | Max / Claude |
| 17 | [F09](#f09) | P2 | Anpassa publicering till verifieringsstatus | Klar | Codex |
| 18 | [F07](#f07) | P1 | Bevara bilden i sparade annonsutkast | Klar | Codex |
| 19 | [N01](#n01) | P1 | Redigera hela publicerade annonsen | Klar | Max / Claude |
| 20 | [N02](#n02) | P1 | Återkalla ansökan och väntande intresse | Klar | Vilgot / Codex |
| 21 | [L05](#l05) | P1 | Säkerhet, blockering, rapportering och administration | Klar | Vilgot / Codex |
| 22 | [L06](#l06) | P1 | Verifiera kontots grundläggande fel- och återställningsvägar | Klar | Vilgot / Codex |
| 22.1 | [L12](#l12) | P1 | Inför beslutade lagringstider och automatisk gallring | Pågår | Codex – videodel |
| 22.2 | [L13](#l13) | P1 | Automatisk personuppgiftsexport och användarrättigheter | Pågår | Vilgot / Codex – rättelse |
| 22.3 | [L14](#l14) | P1 | Verifiera leverantörsavtal och produktionskonton | Pågår | Vilgot / Codex |
| 22.4 | [L15](#l15) | P1 | Avtal och rättsligt underlag för behandling på sidan | Pågår | Vilgot / Codex – underlag |
| 22.5 | [L16](#l16) | P1 | Skyddade personuppgiftsärenden och incidenthantering | Pågår | Vilgot / Codex – säkerhetsgrund |
| 23 | [F13](#f13) | P2 | Rätta status för väntande ansökningar | Klar | Max / Claude |
| 24 | [F14](#f14) | P2 | Gör notiser och lässtatus användbara | Klar | Max / Claude |
| 25 | [D02](#d02) | P2 | Håll chattens skrivfält inom vyn | För granskning | Vilgot / Codex |
| 26 | [N13](#n13) | P2 | Spela in presentationsvideo direkt | Klar | Vilgot / Codex |
| 27 | [F10](#f10) | P2 | Återanvänd redan sparade uppgifter | Klar | Max / Claude (företagsdelen) |
| 28 | [N08](#n08) | P2 | Erbjud CV utan obligatorisk AI | Klar | Vilgot / Codex |
| 29 | [F12](#f12) | P2 | Förbättra kompletteringsfrågornas innehåll | För granskning | Vilgot / Codex |
| 29.1 | [N24](#n24) | P2 | Företagets egna kompletteringsfrågor före matchning | För granskning | Vilgot / Codex |
| 30 | [F11](#f11) | P2 | Visa vad AI överför till annonsfälten | Klar | Max / Claude |
| 31 | [F22](#f22) | P2 | Validera inmatning nära fälten | Klar | Max / Claude (annonsbyggaren) |
| 32 | [N03](#n03) | P2 | Visa annonsutkast i översikten | Klar | Codex |
| 32.1 | [N25](#n25) | P2 | Välj annons före kandidatgranskning | Klar | Vilgot / Codex |
| 33 | [F20](#f20) | P2 | Gör integritet villkor och hjälp lätta att nå | Pågår | Vilgot / Codex |
| 34 | [F23](#f23) | P2 | Ge val och dialoger korrekt tillgänglighet | Klar | Max / Claude |
| 35 | [F15](#f15) | P2 | Förenkla ungdomens första steg | För granskning | Vilgot / Codex |
| 36 | [F16](#f16) | P2 | Ge ett stabilt nästa steg efter färdigt CV | Klar | Vilgot / Codex |
| 37 | [N04](#n04) | P2 | Öppna en läsbar företagsprofil från annonsen | Klar | Max / Claude |
| 38 | [N05](#n05) | P2 | Lägg till strukturerade praktiska jobbuppgifter | För granskning | Max / Claude |
| 39 | [F17](#f17) | P2 | Samla anställningsflödet i en tydlig ingång | Klar | Max / Claude |
| 40 | [N07](#n07) | P2 | Ångra det senaste bortvalet i swipe | Klar | Vilgot / Codex |
| 41 | [N06](#n06) | P2 | Utöka jobbsökningen med relevanta val | Klar | Vilgot / Codex |
| 42 | [F18](#f18) | P2 | Förbättra sparande i profilredigeringen | Klar | Vilgot / Codex |
| 43 | [F24](#f24) | P2 | Gör kartans reservvy användbar | Klar | Vilgot / Codex |
| 44 | [N09](#n09) | P2 | Spara CV utkast på kontot | Klar | Vilgot / Codex |
| 45 | [L09](#l09) | P2 | Verifiera CV-uppladdning och PDF-layout | Klar | Vilgot / Codex |
| 46 | [L08](#l08) | P1 | Verifiera mobil, tangentbord och kartinteraktion | Klar | Vilgot / Codex |
| 47 | [L07](#l07) | P1 | Verifiera hela rekryteringskedjan i driftsatt dev | För granskning | Vilgot / Codex |
| 47.1 | [L17](#l17) | P1 | Samlad inloggad acceptans av levererade punkter | För granskning | Vilgot / Codex |
| 48 | [D01](#d01) | P2 | Rätta knapparna i profilintroduktionen | Klar | Max / Claude |
| 49 | [D05](#d05) | P2 | Förklara produkten direkt på startsidan | Klar | Max / Claude |
| 50 | [D09](#d09) | P3 | Placera feedback vid rätt åtgärd | Klar | Max / Claude |
| 51 | [F25](#f25) | P3 | Slå samman likvärdiga förmåner | Klar | Max / Claude |
| 52 | [D03](#d03) | P3 | Ge kriteriernas textfält mer plats | Klar | Max / Claude |
| 53 | [D06](#d06) | P3 | Gör status och profilprogress begripliga | Klar | Max / Claude |
| 54 | [D04](#d04) | P3 | Öka padding på kartans kortknapp | Klar | Max / Claude |
| 55 | [D07](#d07) | P3 | Rätta mikrocopy och varumärkestext | Klar | Vilgot / Codex |
| 56 | [F21](#f21) | P3 | Förtydliga konto och företagsuppgifter | Klar | Max / Claude |
| 57 | [F19](#f19) | P3 | Gör filterdialogens beteende tydligt | Klar | Vilgot / Codex |
| 58 | [D08](#d08) | P3 | Gör tomvyer och sidbredder konsekventa | Klar | Max / Claude |
| 59 | [N10](#n10) | P3 | Ge grundläggande kontoval | Klar | Vilgot / Codex |
| 60 | [L10](#l10) | P1 | Lanseringsmiljö, domän och drift | För granskning | Vilgot / Codex |
| 61 | [DA-01](#da-01) | P1 | Landningssidans illustrationer är tomma under 1024px | Klar | Max / Claude |
| 62 | [DA-02](#da-02) | P1 | Favicon, appikoner, delningsbild och sidtitlar | Klar | Max / Claude |
| 63 | [DA-04](#da-04) | P2 | Samla färgtokens och ta bort hårdkodade och drivande färger | Klar | Max / Claude |
| 64 | [DA-05](#da-05) | P2 | Inför skala för typografi, vikter, radier och skuggor | Klar | Max / Claude |
| 65 | [DA-06](#da-06) | P2 | Rätta textfärger som inte klarar WCAG AA | Klar | Max / Claude |
| 66 | [DA-11](#da-11) | P2 | Serverrendera marknadssidorna och ladda Mapbox-CSS bara med karta | Klar | Max / Claude |
| 67 | [DA-12](#da-12) | P2 | Flytta äldre inline-stilar till CSS-moduler och ta bort överskrivningar | Klar | William / Claude |
| 68 | [DA-13](#da-13) | P3 | Gör prissidans huvudknapp till primär knapp | Klar | William / Claude |
| 69 | [DA-14](#da-14) | P3 | Rätta autentiseringssidornas kort, pil och textsymboler | Klar | William / Claude |
| 70 | [DA-15](#da-15) | P3 | Korta och variera funktionssidan | Klar | William / Claude |
| 71 | [DA-16](#da-16) | P3 | Större text och tryckytor på mobil | Klar | William / Claude |
| 72 | [DA-18](#da-18) | Beslut | Ska utloggade besökare kunna se publicerade jobb? | Ej påbörjad | — |
| 73 | [DA-19](#da-19) | P3 | Större tryckytor som hittades i webbläsargranskningen | Klar | William / Claude |
| 74 | [DA-20](#da-20) | P3 | Text under 12 px i inloggade företagsvyer och på kartan | Klar | William / Claude |
| 75 | [DA-21](#da-21) | P3 | Enhetliga fältetiketter i annonsbyggarens första steg | Klar | William / Claude |

Reserverat 2026-10-20: F07/N03 tillsammans för bild/text i lokala kontobundna annonsutkast och synlig återupptagning. Inga nya ungdomsuppgifter, AI-anrop, serverlagring eller publicering av utkast införs. Avsteg från mellanliggande punkter: profil/AI/data- och leverantörsbeslut inväntar separat GDPR-arbete; utkastets översikt är direkt beroende av F07.

Reserverat 2026-10-22: Profilbygget leverans 1 enligt `docs/profilbygget/SPEC.md` – gemensamma komponenter, StepHeader/StepRail och steg 2 (Vad jag söker) i ny design. Max / Claude, `claude/profilbygget-steg2-20261022`. Status: För granskning (ingen PR öppnad). Ändrar `components/recruitment-profile-editor.tsx` (section preferences), nya `components/profile-steps/` och `lib/profile-steps.ts`; `lib/recruitment-profile.ts`, `lib/job-categories.ts`, RPC och databas ändras inte. Samordning: profilflödet ägs av F15/F16/F18 (Vilgot / Codex); avstämning med Vilgot har inte gjorts av Claude och behöver ske innan merge.
  - Implementerat: `components/profile-steps/` med FormCard, ChipGroup (flerval `aria-pressed`, enval `role="radio"` med piltangenter), TagInput, SegmentedControl, NumberStepper, ChoiceTile, StickyActions, StepHeader, StepRail och sidlayouten, i en CSS-modul med SPEC:ens tokens. Steg 2 i resan: 15 jobbchips (korta etiketter, sparar kategorins fulla label i `roles`), egna formuleringar som egna chips, ”+ Eget jobb”, max 8; orter som taggar (max 8); resväg 15/30/45/60+ (60+ = ”60”) med ”Annat” för andra sparade värden; ”Vill lära mig” med förslagschips. Text som skrivits men inte lagts till i ort-/jobbfältet sparas också. ”Hoppa över”/”Avbryt” varnar vid osparade ändringar. Logik och konstanter i nya `lib/profile-steps.ts`. Ikonerna chevron-left, plus och lås tillagda. Ungdomens nederkantsmeny döljs på mobil i steg 2 i resan (stegets egen knapprad). Steg 2 i inbäddat läge och fristående sida använder samma nya fält. Spara-RPC, versionskontroll, felmeddelanden, `onDirtyChange`/`onBusyChange`, `ProfileStepComplete` och `lib/recruitment-profile.ts`/`lib/job-categories.ts` oförändrade.
  - Verifierat: Full `npm run lint` utan problem i ändrade filer (25 befintliga problem i andra filer), TypeScript, produktionsbygge, `test:profile-journey` och nya `test:profile-steps` (mot oförändrad validering och kategorilogik) samt övriga relevanta offline-tester. Chromium mot lokalt produktionsbygge kopplat till DevStaging med tillfälligt fiktivt QA-konto (raderat efteråt), 40/40: 375 px (rubrik, steg 2 av 5, paus- och tillbakalänk, ingen horisontell scroll, sparade data visas rätt inklusive eget jobb och resväg 10 som ”Annat”, chips med mus och tangentbord, spärr vid 8, taggar med Enter/komma/×, förslag, fast primärknapp 52 px, varning vid Hoppa över, sparning till ProfileStepComplete med kontrollerade värden i databasen) och 1280 px (stegmeny med aktuellt steg, ”Visa alla 15”, etiketter, h1 36 px/600, formulär ≤640 px) samt inbäddat läge på /profile med sparning.
  - Tillägg på användarens begäran: Stegmenyn (StepHeader på mobil, StepRail på desktop) används nu i alla steg 2–5 i resan och på mellanskärmen efter sparning, inte bara i steg 2. Även CV-steget (`/youth/cv?return=build`) har stegmenyn via `JourneyStepFrame`; CV-hubbens gamla rubriker är borttagna. Utanför resan (och med jobbkoppling) visas CV-sidan som tidigare. Steg 3–5 har fortfarande sina gamla formulär inuti. Kontrollerat med TypeScript, lint, produktionsbygge, `test:profile-journey` och `test:profile-steps`; inte webbtestat.
  - Rättat: ”Ja, fortsätt” på mellanskärmen bytte bara adress till nästa avsnitt på samma sida medan vyn låg kvar; redigeraren följer nu `section` i adressen. Webbtestat: sparat steg 2 → ”Ja, fortsätt” → steg 3 visas (Chromium, lokalt produktionsbygge, fiktivt QA-konto).
  - Ändrat på användarens begäran: I CV-stegets startval i resan visas ingen tillbakalänk och ingen tillbakapil i stegraden (steg 1 har inget tidigare steg); ”← Tillbaka” visas först efter ”Skapa med guidat formulär”. Utanför resan finns startsidans tillbakalänk kvar. Webbtestat vid 375 och 1280 px med fiktivt QA-konto, 11/11.
  - Rättat på användarens begäran 2026-10-23: CV-steget i resan (`/youth/cv?return=build`) saknade huvudnavigationen (Upptäck, Ansökningar …) även på desktop, eftersom hela `/youth/cv` var undantagen i `components/mobile-nav.tsx`. Nu visas den på desktop som i steg 2–5 och designen, och döljs på mobil som i steg 2. CV-sidan utanför resan eller med jobbkoppling är oförändrad (ingen navigation). Kontrollerat med TypeScript, riktad ESLint, produktionsbygge och `test:profile-journey`. Webbtestat i Chromium mot lokalt produktionsbygge kopplat till DevStaging med tillfälligt fiktivt QA-konto (raderat efteråt), 10/10: 1280 px (navigation med Upptäck/Ansökningar, stegmeny kvar, ingen överlappning, ingen horisontell scroll), 375 px (navigation dold, ingen horisontell scroll) samt oförändrat beteende för CV utanför resan och steg 2. Inte kontrollerat i driftsatt dev.
  - Fynd utanför leveransen: Versionskonflikt fungerar inte i DevStaging. En sparning med inaktuell version svarar efter 125 s med HTTP 504 ”upstream request timeout” i stället för 40001, så användaren ser ”Sparar…” i två minuter och sedan det generella felet. Gäller alla profilsteg och kräver databasändring (felkoden 40001 i `save_my_recruitment_profile`, sannolikt omförsök i API-lagret); inte ändrat här.
  - Återstår: Avstämning med Vilgot, PR och införande i dev, kontroll i driftsatt dev. Infoytan ”Redan i ditt CV” och grön bock för CV är inte webbtestade (QA-kontot saknade CV). Öppna beslut i SPEC: korta eller fulla jobbetiketter, förval för resväg, förslag för ”Vill lära mig”, och om ”Hoppa över” ska gå till nästa steg (nu som tidigare till profilbygget).

Reserverat 2026-10-25 (uttrycklig beställning): Profilbygget leverans 3 och 4 enligt `docs/profilbygget/SPEC.md` – steg 4 (Kunskaper) och steg 5 (Egna exempel) i ny design. Steg 3 (leverans 2) hoppas över på användarens begäran. Max / Claude, branch `Max`. Status: För granskning (inte committat, ingen PR). Ändrar `components/recruitment-profile-editor.tsx` (section qualifications och examples), nya stegkomponenter i `components/profile-steps/` och konstanter i `lib/profile-steps.ts`; `lib/recruitment-profile.ts`, RPC och databas ändras inte. Samordning: profilflödet ägs av F15/F16/F18 (Vilgot / Codex); avstämning behövs före merge, som för leverans 1.
  - Implementerat: Steg 4 (`components/profile-steps/qualifications-step.tsx`): rubrik ”Vad kan du?”, körkort/behörigheter och verktyg som TagInput med förslag och räknare (max 8 respektive 12, bredvid varandra på desktop), CV-språk skrivskyddat i rosa yta med ”Ändra i CV:t”, extra språk med nivå som enval-chips (tidigare fritextnivå behålls som eget chip), ”+ Ett språk till” inom max 8. Steg 5 (`examples-step.tsx`): tips med glödlampa (i stegmenyn på desktop i resan), sparade exempel som kompakt rad med ”Ändra”, nytt exempel i kort med brand-kant, styrka som enval-chips med ”+ Eget” (max 30 tecken), situation och egen insats med hjälptext, ”+ Ett exempel till (X av 5)”, primärknapp ”Spara och bli klar”. Text kvar i taggfälten sparas, tomma exempelkort och tomma språkrader sparas inte, påbörjat exempel utan styrka ger ”Välj vad exemplet visar.”. Konstanter och hjälpfunktioner i `lib/profile-steps.ts`, ikonen `bulb` i `ui-icon.tsx`, valfritt `tip` i `ProfileStepPage`. Nederkantsmenyn döljs nu på mobil även i steg 4 och 5 i resan (den täckte stegets fasta knapprad). Rättat i delade komponenter: förslagschips i TagInput saknade chip-stil, och formuläret sträcktes ut vertikalt när stegmenyn var högre än innehållet.
  - Verifierat: TypeScript, produktionsbygge, `test:profile-steps` (utökat med steg 4/5 och sparkontraktet), `test:profile-journey` och `test:accessibility`. Riktad ESLint utan nya problem (ett befintligt fel om setState i effekt på rad 87 i redigeraren finns redan i dev). Playwright/Chromium mot lokal dev-server kopplad till DevStaging med tillfälligt fiktivt QA-konto med CV-språk (raderat efteråt), 31/31: 375 px (rubrik, CV-språk, ingen horisontell scroll, förslag och Enter blir taggar, räknare, nivå med piltangent, fast primärknapp 52 px, varning vid Hoppa över, sparning till mellanskärmen med kontrollerade värden i databasen inklusive text kvar i verktygsfältet; tips och tomt kort, felmeddelande för påbörjat exempel, eget val, räknare, borttaget kort, sparat exempel i databasen), 1280 px (taggkort bredvid varandra, förslag med chip-ram, sparade värden, stegmeny, ingen horisontell scroll, sparat exempel som rad, tips bara i stegmenyn, Ändra öppnar kortet) och utanför resan (rubrik som h2, Avbryt/”Spara den här delen”, tips i formuläret, sparning). Inga konsolfel.
  - Återstår: Commit, PR och införande i dev, kontroll i driftsatt dev. Inbäddat läge på `/profile` är inte klickat igenom (samma formulärväg som fristående sidan, som är testad). Versionskonflikt inte testad (känt DevStaging-fel, se leverans 1). Öppet beslut i SPEC: vilka förslag som ska finnas för behörigheter och verktyg (nu designfilernas exempel).

Reserverat 2026-11-08: Statussynk och verifiering i driftsatt dev av egna kort D01, F17 och DA-05 (kod redan införd i dev), samt rättning av översiktstabellens inaktuella rader DA-11, DA-15 och DA-16 (korten är redan Klar). Max / Claude, branch `Max`. Endast dokumentation; inga andras kort ändras.

Reserverat 2026-10-22: DA-01 enligt `docs/DESIGN_AUDIT_2026-10-22_1.md` (landningssidans plattformsillustrationer är tomma under 1024px), Max / Claude, `claude/da01-platform-visuals-20261022`, [PR #95](https://github.com/vilgotdidrikson/youth-job-mvp/pull/95), mergad till dev `50d6a49`. Status: Klar. Övriga DA-punkter är förslag och inte reserverade om inget annat anges nedan.
  - Reproducerat: I webbläsare vid 375 och 800px var alla sex gradient-id dubblerade och samtliga fem synliga mobilillustrationer pekade på gradienter i den dolda desktopkolumnen; illustrationerna visades som tomma mörka rutor.
  - Implementerat: `components/ui/platform-visuals.tsx` ger varje SVG-instans egna gradient-id via `useId()`. `platform-showcase.tsx`, text, logik och databas oförändrade. Nytt `test:platform-visuals` renderar alla fem illustrationer två gånger i samma dokument och kräver unika, URL-säkra id som bara refereras inom egen kopia.
  - Verifierat: Testet passerar och fallerar på gamla koden. TypeScript, ESLint och produktionsbygge med webpack passerar. Chromium mot lokal dev-server vid 375, 800 och 1280px: inga dubblerade id, alla referenser lösta, inga synliga illustrationer med dold gradient, inga konsolfel; skärmbilder visar rosa gradienter i alla fem mobilillustrationer och oförändrad desktopvy.
  - Verifierat i driftsatt dev 2026-10-22: Samma Chromium-kontroll mot https://youth-job-mvp-dev.vercel.app vid 375, 800 och 1280px – inga dubblerade id, alla referenser lösta, inga synliga illustrationer med dold gradient; skärmbild vid 375px visar rosa gradient.
  - Begränsning: Ej provat i Safari/Firefox eller på fysisk mobil.

Reserverat 2026-10-22 (uttrycklig beställning, utanför global ordning): CV-hubbens erfarenhetssteg – ”Jag har ingen erfarenhet ännu” ska inte vara förvald, och det ska framgå att inget behöver skrivas när rutan är ikryssad. Max / Claude, branch `Max`. Status: För granskning. Endast `components/youth-cv-hub.tsx` och tillhörande CSS; ingen databasändring.
  - Reproducerat (kod): rutan härleddes som ikryssad när ingen erfarenhet fanns sparad, alltså alltid för nya ungdomar och för sparade CV utan erfarenhet.
  - Implementerat: Rutan kryssas bara i av personen själv. Den ligger nu före textfältet; ikryssad döljs instruktion och textfält och en notis visar ”Du behöver inte skriva något här.” Har personen redan skrivit något står det att texten inte sparas så länge rutan är ikryssad; texten finns kvar om rutan avmarkeras. Sparad data och spara-logik oförändrade. Exempeltexten ”Skriv när, var, vad och hur länge …” borttagen på användarens begäran; textfältets platshållare finns kvar. Kontrollerat i Chromium mot lokal dev-server att exempeltexten inte visas och att övriga kontroller fortsatt passerar.
  - Verifierat: TypeScript, riktad ESLint och produktionsbygge passerar; `test:profile-journey`, `test:accessibility`, `test:video-retirement`, `test:recruitment` och CV-faktagranskningen passerar. Chromium (390px) mot lokalt produktionsbygge kopplat till DevStaging med tillfälligt fiktivt QA-konto (raderat efteråt), utan att spara CV: ny ungdom får ej ikryssad ruta och synligt textfält; ikryssad döljer textfält/instruktion och visar formaterad notis; varning om skriven text; text kvar efter avmarkering – 9/9.
  - Begränsning: Ett CV-utkast som redan sparats lokalt i webbläsaren före ändringen kan fortfarande öppnas med rutan ikryssad. Ett sparat CV utan erfarenhet visar nu ”Inte ifyllt ännu” i sammanfattningen tills rutan kryssas i igen. Ej kontrollerat i driftsatt dev eller på fysisk mobil.

Reserverat 2026-10-22: DA-02 enligt `docs/DESIGN_AUDIT_2026-10-22_1.md` (standardfavicon, appikoner, manifest, delningsbild och sidtitlar), Max / Claude, branch `Max`. Status: För granskning. Sidtitlar för klientrenderade sidor sätts via segmentlayouter i stället för att vänta på DA-11. Ingen text på sidorna, logik eller databas ändras.
  - Implementerat: M-märket i landningslogotypens form på `--color-brand` som `app/icon.svg`, `app/favicon.ico` (16/32/48), `app/apple-icon.png` (180) och manifestikoner i `public/icons/` (192, 512, maskable 512), alla genererade av `scripts/generate-brand-icons.mjs`. `app/manifest.ts` med namn, `theme_color` `#b84164` och `background_color` `#fffafb`; `viewport.themeColor` `#fffafb`. `app/opengraph-image.tsx` (1200×630) med befintlig text (”Ditt första jobb börjar här.” och sidfotens tagline). Titelmall `%s · MatchnWork` och egna titlar för Funktioner, Priser, Logga in, Skapa konto, Återställ lösenord, Välj nytt lösenord och Integritet och AI. Fem oanvända startfiler i `public/` borttagna.
  - Verifierat: TypeScript, riktad ESLint och produktionsbygge med webpack passerar. Chromium mot lokal dev-server: alla åtta publika sidor har rätt titel; ikon-, apple-touch-icon- och manifestlänkar, theme-color, og:/twitter:-taggar med 1200×630-bild och rätt innehållstyp för alla ikoner, manifest och delningsbild; `/file.svg` ger 404. Ikonerna och delningsbilden granskade visuellt.
  - Återstår / begränsning: Kontroll i driftsatt dev efter merge, inklusive att `og:image` pekar på en publikt nåbar adress (lokalt byggvarning för `metadataBase`; Vercel använder distributionens adress om `NEXT_PUBLIC_SITE_URL` saknas). Länkförhandsvisning i en riktig delningstjänst och ”Lägg till på hemskärmen” på fysisk mobil ej provade. Delningsbilden använder next/og:s inbyggda typsnitt (en vikt), inte Inter.

## Nya funktioner

<a id="n11"></a>
### N11 Presentationsvideo i ungdomens profil – historik

**Ersatt beslut 2026-10-18:** Profilvideo ska inte längre erbjudas. N22 styr borttagningen; N23 styr frivillig video vid ansökan. Nedanstående beskriver tidigare implementation och verifiering, inte ett fortsatt uppdrag att lansera profilvideo. N11 markeras inte Klar genom detta beslut.

- [x] Klar
- Prioritet: P1
- Global ordning: 5
- Typ: Ny funktion
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/n11-profile-video-20261014`, [PR #54](https://github.com/vilgotdidrikson/youth-job-mvp/pull/54).
- Tidigare åtgärd: Låt ungdomen frivilligt ladda upp en kort presentationsvideo, förhandsvisa, ersätta och radera den. Ge enkla stödfrågor och tydliga gränser för längd, storlek och format; sikta på 30–60 sekunder. Visa videon i kandidatprofilen för behöriga företag. Lagra privat och kontrollera åtkomst som för övriga kandidatunderlag. Videon ska inte krävas för att ansöka och ska inte användas för automatisk personlighetsbedömning.
- Tidigare kriterium: En ungdom kan hantera sin video på mobil och dator, och endast behöriga mottagare kan spela upp den. Felaktigt format, avbruten uppladdning och radering hanteras begripligt.
- Implementerat: Frivillig videokort i ungdomens profil, filkontroll och lokal förhandsvisning, uttrycklig spara/ersätt/radera, avbrytbar uppladdning och återhämtningsbara fel. Privat bucket med 30 MB och MIME-allowlist; immutabla objekt, metadata med ägarkontroll, profilpekare, signerad uppspelning fem minuter. Behöriga företag kan spela upp videon i kandidatvyn. Säker återförsökshantering och jämförelse mot föregående profilpekare. Kontoradering inkluderar videofiler. Migration införd enbart i DevStaging.
- Verifierat: Validering och klientkontrakt tester passerar, inklusive gränser, CAS, förlorat skrivsvar, avbrott och städningsfel. `scripts/test-video-rls.sql` passerar i staging: ägare, mottagare, utomstående, ofärdig uppladdning, oföränderliga objekt, blockering, återkallande och anonym nekad åtkomst; samtliga testskrivningar rullades tillbaka. TypeScript och produktionsbygge passerar. Säkerhetsrådgivaren flaggar inga nya videoobjekt; befintliga projektanmärkningar lämnas orörda.
- Återstår / begränsningar: Driftsatt webbtest och manuella mobil-/datorfall enligt `docs/VIDEO_TESTGUIDE.md` återstår innan Klar. Den verkliga filens längd/playbarhet kontrolleras i webbläsaren; databasens längd är deklarerad metadata, inte serveravkodad media. Signerade länkar kan fungera tills de löper ut (högst fem minuter); redan nedladdade kopior kan inte återkallas. Vid avbrott kan privat, återkallad restfil kräva senare städning; kontoradering tar även sådana filer. Produktionsdatabasen har inte ändrats.
- Infört: PR #54 mergad till dev `c0c0d4e` 2026-10-14. Driftsatt autentiserat webbtest kunde inte genomföras på grund av kvarvarande inloggningsskydd i testwebbläsaren; inga verkliga uppladdningar eller kamerainspelningar påstås vara godkända. N11–N13 står kvar För granskning inför användarens acceptanstest.
- Migrationsavstämning: DevStaging registrerade samma namngivna migration som version `20261014171758`, medan CLI-skapade repofilen har version `20261014171115`. Föreslaget namnbyte stoppades av säkerhetskontrollen; varken repomigrationen eller fjärrhistoriken har skrivits om. Kör inte automatisk `db push`/migrationsreplay förrän historiken stämts av med uttryckligt godkännande. Den redan applicerade staging-DDL:n är verifierad och ska inte köras igen.
- Designuppföljning reserverad 2026-10-14 före kodarbete: Vilgot / Codex, `codex/video-chat-design-20261014`. Användaren har provat videoflödet och bekräftat att det fungerar. N11/N12/N13 följs nu upp med separat inspelningssida, förhandsvisning före uttrycklig inspelningsstart, speglad kameravy, mindre text och tydliga videoåtgärder i omarbetad chattfrontend. Ingen migrations-/databasändring ingår.
- Designuppföljning implementerad: separat `/video/record` för profil och chatt med korta stödfrågor, Öppna kamera → redo utan inspelning → Starta inspelning → granska → uttryckligt spara/skicka. Speglad egen kameravy, normalt orienterad film för mottagaren. Profilkortet har kort huvudtext och utfällbar åtkomstinformation. Chattens videoåtgärder är synliga vid skrivfältet; filvideo förhandsvisas i modal. Ny sammanhållen chattlayout med ljusa bubblor, tydlig inkorg, kompakt jobbpanel och enklare medieåtgärder. Samma befintliga lagrings-/RLS-kontrakt används.
- Designverifiering: uppdaterade tester av faktiska inspelningscallbacks med simulerade media-API:er passerar, inklusive bevis att Öppna kamera inte konstruerar/startar MediaRecorder, separat start, stängning före inspelning, speglad kameravy, avbrott och sena händelser. Fil-/klientregressioner, TypeScript, riktad ESLint utan fel och fullt produktionsbygge passerar. Visuell kontroll i driftsatt autentiserad webbläsare är fortfarande blockerad av dess inloggningsskydd; den nya layouten och fysisk kamera behöver användarens prov. Inga databas- eller migrationsändringar.
- Designleverans: [PR #56](https://github.com/vilgotdidrikson/youth-job-mvp/pull/56) mergad till dev `7cd4b566` 2026-10-14. Den nya sidan är `/video/record`; i ungdomens chatt nås inspelning och filval direkt vid skrivfältet. Befintlig textdraft bevaras i sessionen när användaren går till inspelningssidan. Testguiden är uppdaterad för två separata kamera-/inspelningssteg. Checklistan förblir För granskning inför prov av den nya designen.

<a id="n12"></a>
### N12 Video i chatten

- Granskningsuppföljning 2026-11-17, Vilgot / Codex, [PR #218](https://github.com/vilgotdidrikson/youth-job-mvp/pull/218): N12:s avbrytbara metadata-/bytehämtning och återförsök är granskade mot aktuell dev inklusive Max senaste färgtokenändringar, utan konflikt eller ändrad delnings-/gallringsregel. N13:s inspelnings-/studioprov samt L12:s utgångs-/frigörings-/arbetarprov passerar. Samtliga fem videosviter, TypeScript och riktad lint passerar. Produktionsbygget på den lokalt sammanslagna koden och Linux-kontrollen av designtokens (309 färgliteraler, baslinje 309) passerar. Inga ytterligare produktändringar behövdes i granskningen. Simulerade hooks/HTTP/media är inte fysisk kamera, inloggad browser eller live-RLS; dessa och full acceptans ligger kvar. Huvudkortets status och övriga ägare bevaras.


- Leverans 2026-11-16, Vilgot / Codex, `codex/n12-playback-recovery-20261116`, kodcommit `eb351d0`, [PR #218](https://github.com/vilgotdidrikson/youth-job-mvp/pull/218): reproducerat att sent metadatasvar efter avmontering startade videohämtning. Spelaren har nu avbrytbar läsning, eget tillstånd per video, 45 sekunders total tidsgräns, nytt försök, synkront dubbelklickslås och frigör sena lokala videoadresser. Befintlig privat uppspelning/RLS/gallring bevaras; ingen migration eller CSS-ändring. Komponent-/SDK-/klientprov med simulerad transport, fem videoregressioner, TypeScript, riktad ESLint, diffkontroll och slutligt produktionsbygge passerar. Designkontrollen fallerar på befintlig Windows-sökvägshantering. Publicerad för granskning, inte införd i dev. Inloggad browser/mobil, fysisk uppspelning och live-RLS återstår. Se `docs/N12_PLAYBACK_RECOVERY.md`. Status För granskning bevaras.

- Fortsättning reserverad före kodarbete 2026-11-16: Vilgot / Codex, `codex/n12-playback-recovery-20261116`, från aktuell dev `890675e`. Avgränsad återhämtning i videospelaren: stoppa fortsatta hämtningar efter byte/stängning, avbryt gamla läsningar, begränsa väntetid och möjliggör nytt försök. Återanvänd privat uppspelning och befintliga komponenter; inga schema-, behörighets-, gallrings- eller produktionsändringar. Öppna PR:er kontrollerade (endast äldre #40 till master); inga överlappande reservationer. Huvudstatus och övriga ägare bevaras. Simulerade komponent-/transportprov skiljs från återstående browser-, Storage- och fysisk kameraacceptans.

- [x] Klar
- Prioritet: P1
- Global ordning: 6
- Typ: Ny funktion
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/n11-profile-video-20261014`, PR #54; gemensam videoleverans uttryckligen beställd 2026-10-14.
- Fortsättning 2026-11-09, Vilgot / Codex, `codex/n12-n13-video-recovery-20261109`, PR #183: konto-/samtalsisolerade videovyer, gemensam begränsad överföring, bevarad uppladdning/UUID vid osäkert sändningssvar, stoppade frikopplade callbacks och återkallelse även i studion. Nya SDK-/komponentprov, fem berörda regressioner, TypeScript, riktad lint och bygge passerade; ingen live-/kameraverifiering påstås. Generella `test:accessibility` stannar på befintlig företagsfliksförväntan (oförändrade filer). Se `docs/N12_N13_VIDEO_RECOVERY.md`. Status kvar För granskning; fysisk kamera/mobil och verklig Storage/RLS återstår.
- Åtgärd (reviderad 2026-10-18): Låt ungdomen spela in eller ladda upp en separat frivillig video i en befintlig chatt. Visa förhandsvisning, uppladdningsstatus, hanterbara fel och uppspelning. Behåll privat mediehantering, deltagarbehörighet, blockering och rapportering. Ta bort valet att dela profilvideo enligt N22; befintliga profilvideodelningar hanteras enligt avvecklingsplanen utan att skada separata chattvideor.
- Klar när: Båda deltagarna kan spela upp skickad video på mobil och dator. Utomstående nekas åtkomst och fel kan återhämtas utan dubbletter.
- Implementerat: Ungdomen kan dela aktuell profilvideo eller ladda upp/spela in en separat video i en matchad chatt. Explicit skicka efter förhandsvisning, avbrott, retry med deterministiskt meddelande-ID, borttagning av egen separat video och anmälan per videomeddelande. Båda deltagarna får signerad uppspelning. Profilvideodelningar följer aktuell profilpekare; byte byter innehållet och borttagning gör delningen otillgänglig. Separata meddelanden har egna immutabla filer och påverkas inte av profilbyten. Rapporter sparar videoreferensen vid anmälan för behörig admin; borttagna videobytes arkiveras inte i en dold kopia.
- Verifierat: Klienttester för idempotenta skickförsök och fel; staging-RLS testar chattscope, utomstående, blockerade deltagare, ungdomsägarskap, ofärdig uppladdning, rapportreferens och återkallande. Alla testskrivningar återställda.
- Återstår / begränsningar: Driftsatt webbflöde och användarens mobil-/datoracceptans enligt testguiden. Inspelning och delning kräver inte AI. Kontrollera rapporterat innehåll före eventuell borttagning; metadatareferens bevarar inte raderade videobytes.

<a id="n14"></a>
### N14 Publicera samma annons på flera adresser

- Fortsättning 2026-11-08: [PR #180](https://github.com/vilgotdidrikson/youth-job-mvp/pull/180), `codex/n14-n15-drafts-20261108`, Vilgot / Codex. Versionsskydd för lokala bild-/textutkast, kopiering/publiceringsstädning och arbetsplatsredigering; konto-/jobbskydd för arbetsplatsval. Riktade regressioner, bygge och 35 riktiga DevStaging-kontroller passerar. Inloggad browseracceptans samt blockerad preferensfördjupning/teststädning återstår. Se [N14_N15_DRAFT_ACCEPTANCE.md](N14_N15_DRAFT_ACCEPTANCE.md) för faktisk evidens, PR/commit och begränsningar. Huvudstatus bevaras.

- [x] Klar
- Prioritet: P1
- Global ordning: 7
- Typ: Ny uttryckligen beställd funktion
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/n14-multiple-locations-20261014`, [PR #59](https://github.com/vilgotdidrikson/youth-job-mvp/pull/59), mergad till dev `ba847e5`. Webbverifiering och liten knappjustering reserverad på `codex/n14-web-verification-20261015` 2026-10-15.
- Åtgärd: Låt företaget lägga till, redigera och ta bort flera namngivna arbetsplatser med adress och ort i en och samma annons. Visa samtliga arbetsplatser i annonsen och kartan; listan ska visa annonsen en gång och närhetsfilter ska använda relevanta arbetsplatser. Ansökningar hör till den gemensamma annonsen och företaget kan se eventuell vald arbetsplats. Ungdomen ska kunna ange arbetsplatspreferens utan obligatoriskt stopp i swipeflödet. Bevara platsreferenser för befintliga ansökningar när en adress ändras eller tas bort. Samordna platsinformation med N05/N16; första versionen har gemensam annonsstatus utan obligatoriskt platsantal.
- Klar när: En annons med minst två adresser kan sparas, återupptas, publiceras och redigeras. Båda adresserna visas korrekt på kartan och fungerar i geografiska filter, utan dubbla listposter eller ansökningar.
- Implementerat: Upp till tio namngivna arbetsplatser i en gemensam annons, beständiga plats-ID, validerad JSON och primäradress synkroniserad för äldre flöden. Arbetsplatser sparas i kontobundet annonsutkast och kan redigeras separat på befintliga annonser. Alla orter omfattas av upptäcktsfilter och varje arbetsplats får en kartposition. Frivilligt arbetsplatsval efter skickat eller sparat intresse; företaget ser valet. Databasen sparar adressögonblicksbild vid valet, oberoende av senare annonsändringar.
- Verifierat: `test:job-workplaces` testar validering, geokodning, create/update, ägarkontroll, äldre annonser och ortsfilter. Matching- och application-supplement-regressioner samt fullständigt webpack-produktionsbygge passerar 2026-10-15. Staging-RLS-test med återställda fiktiva data: ägarredigering, dubletter/format/koordinater/sista arbetsplats, serverskapad adressögonblicksbild, kandidatens skrivning, företagets läsning utan ändring, borttagen arbetsplats och nekad utomstående/anonym.
- Webbverifierat 2026-10-15: QA-företaget sparade/återupptog två adresser efter omladdning, förhandsvisade, publicerade och redigerade samma annons. QA-ungdomen Alex Testsson hittade exakt en annons via Göteborg som andra ort, skickade ansökan utan stopp och sparade frivilligt Göteborg; både ansökan och val kvar efter omladdning. Kartlistan gav en annons och databasen två distinkta koordinater samt exakt en QA-ansökan. Se `docs/N14_WEB_VERIFICATION.md` för bevis, testdata och begränsningar.
- Återstår / blockerare: Testwebbläsaren saknar WebGL; faktiska kartnålar, zoom och klick måste verifieras i en webbläsare med WebGL före Klar. Företagets preferensläsning är RLS-testad, inte separat webbtestad. Migrationerna 20261014215942 och 20261014220115 matchar DevStaging. Produktion och tidigare videomigrationshistorik är orörda.

<a id="n15"></a>
### N15 Kopiera befintliga annonser till nya utkast

- Fortsättning 2026-11-08: [PR #180](https://github.com/vilgotdidrikson/youth-job-mvp/pull/180), `codex/n14-n15-drafts-20261108`, Vilgot / Codex. Versionsskydd för lokala bild-/textutkast, kopiering/publiceringsstädning och arbetsplatsredigering; konto-/jobbskydd för arbetsplatsval. Riktade regressioner, bygge och 35 riktiga DevStaging-kontroller passerar. Inloggad browseracceptans samt blockerad preferensfördjupning/teststädning återstår. Se [N14_N15_DRAFT_ACCEPTANCE.md](N14_N15_DRAFT_ACCEPTANCE.md) för faktisk evidens, PR/commit och begränsningar. Huvudstatus bevaras.

- [x] Klar
- Prioritet: P1
- Global ordning: 8
- Typ: Ny uttryckligen beställd funktion
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/n15-copy-job-20261015`, [PR #61](https://github.com/vilgotdidrikson/youth-job-mvp/pull/61), mergad till dev `26a71a1394eeb5895671a1f718817778e5687390`. Statusavstämning 2026-10-20: `codex/n15-status-review-20261020`.
- Åtgärd: Lägg Kopiera annons i företagets annonsöversikt. Kopiera titel, text, bild, praktiska uppgifter, arbetsplatser och matchkriterier till ett nytt redigerbart utkast som öppnas i befintliga annonsbyggaren. Originalet ändras inte. Ansökningar, matchningar, chattar, anställningar, publiceringsstatus och gammal statistik ska inte följa med. Markera datum och tidsberoende uppgifter för ny granskning. Ny publicering följer vanlig verifiering och eventuella faktiska kontogränser.
- Klar när: Företaget kan kopiera en egen aktiv, pausad eller stängd annons, granska/redigera och publicera kopian som en separat rekrytering utan att ändra originalet eller dess kandidater.
- Implementerat: Kopiera annons från egen aktiv, pausad eller stängd annons till ett nytt redigerbart utkast. Text, bildreferenser, exakt lönetext, arbetsplatser med nya ID och matchkriterier följer med. Kandidater, chattar, statistik och originalets status följer inte med. Befintligt utkast skyddas med bekräftelse; tidsberoende villkor kräver ny granskning. Se docs/N15.md.
- Verifierat: PR #61 är mergad och funktionen finns i aktuell dev. Förnyat 2026-10-20: `test:job-copy` och `test:job-workplaces` passerar, inklusive främmande ägare och kontobyte, gransknings-/bildspärr, originalets oföränderlighet och nya arbetsplats-ID. Tidigare leverans har dokumenterat godkänt TypeScript och produktionsbygge; de kördes inte om i denna dokumentationsavstämning.
- Återstår / blockerare: Inloggat driftsatt webbtest av kopiering, återläsning och separat publicering samt fysisk mobilkontroll återstår. Ingen sådan kontroll påstås utförd. Tidigare status Ej påbörjad var inaktuell; ingen ny produktkod behövdes vid denna avstämning.

<a id="n16"></a>
### N16 Slopa obligatoriskt platsantal och behåll manuell annonsstatus

- [x] Klar
- Prioritet: P1
- Global ordning: 13
- Typ: Reviderat användarbeslut 2026-10-18, ersätter tidigare minskning av platsantal och lyft vid anställning.
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/n16-annonsflode-20261018`, [PR #68](https://github.com/vilgotdidrikson/youth-job-mvp/pull/68), implementation `d916552`; reservation publicerad före kodändring i `5da009b`.
- Åtgärd: Ta bort obligatoriskt antal tjänster från skapande, kopiering och publiceringskontroll. Företaget pausar/stänger när rekryteringen är färdig. En registrerad/bekräftad anställning ändrar inte automatiskt annonsstatus eller flödesdatum. Bevara befintliga annonser, ansökningar, chattar och äldre databasfält utan att framställa ett tekniskt standardvärde som ett faktiskt rekryteringsbehov. Ingen destruktiv datamigrering.
- Klar när: Ny annons och annonskopia kan publiceras utan platsantal; gamla utkast med platsantal kan fortsättas utan detta krav. Originalets uppgifter ändras inte av en kopia. Befintlig manuell paus/stängning och anställningsbekräftelse fungerar separat och historiken bevaras.
- Implementerat: Platsfält och publiceringskrav borttagna från annonsbyggaren och kopior. Gamla utkast återställs med nuvarande redigerbara fält så att ett övergivet/ogiltigt platsantal inte blockerar. Befintliga databasfält och annonser lämnas kvar; ingen migration eller automatisk annonsstatus/lyft har lagts till.
- Verifierat: test:job-copy (inklusive äldre utkast och originalisolering), test:job-workplaces, test:recruitment, test:recruitment-review och test:company-navigation passerar. TypeScript och fullständigt webpack-bygge passerar med 50 sidor. Riktad ESLint: 0 fel, 1 befintlig img-varning i företagssidan. Dokumentlänkar/uppgifts-ID:n kontrollerade.
- Återstår / blockerare: Driftsatt inloggat webbtest av ny annons, gammalt utkast och kopia återstår; ingen sådan verifiering påstås. Befintlig manuell paus/stängning och anställning har inte liveomtestats i denna insats. Se docs/N16.md. N17 byggs i en separat reserverad leverans.

<a id="n01"></a>
### N01 Redigera hela publicerade annonsen

- [x] Klar
- Prioritet: P1
- Global ordning: 19
- Status: Klar
- Ansvarig: Max / Claude
- Branch/PR: `claude/n01-edit-published-job-20261020`; reserverad före kodarbete 2026-10-20. Återanvänder annonsbyggaren och befintliga separata redigerare (jobbtyp, arbetsplatser, matchkriterier). Ingen databasändring.
- Åtgärd: Ge en tydlig Redigera annons-ingång för titel, publik text, bild, lön och praktiska uppgifter. Återanvänd annonsbyggaren. Håll den publika informationen och matchkriterierna samordnade och förklara konsekvenser för befintliga ansökningar.
- Klar när: Företaget kan korrigera annonsen utan att radera och skapa om den.
- Implementerat: Redigera annons på varje annonskort öppnar en adressstyrd redigeringsvy (`view=redigera&edit=<id>`). Den använder annonsbyggaren i alla tre delar, med fri navigering, förhandsvisning och sparning från valfri del. Redigeringen hålls i minnet, åtskild från det lokala annonsutkastet, och varnar för osparade ändringar. Endast ändrade publika fält sparas via befintliga updateJob (ägarkontroll, ingen ny geokodning av oförändrad plats, varken status- eller publiceringsfält). Matchkriterier sparas bara vid faktisk ändring, med versionskontroll. Arbetsplats-ID behålls. Om bara annonsen sparas visas det tydligt och nästa försök skickar endast det som återstår. Konsekvenser för synlighet, ansökningar, chattar, omgjord matchningsanalys, nya frågor och valda arbetsplatser visas i formuläret. Mappningen delas med N15:s kopiering, som behåller nya ID. Ingen migration. Se docs/N01.md.
- Verifierat: test:job-edit (ändringsdiff, publik/intern separation, kriterieändring, nytt försök efter delvis sparning, texter, verklig updateJob-väg mot simulerad databas, nekat fel företag eller kontobyte samt isolerad koppling) och regressionerna test:job-copy, test:job-drafts, test:job-publication, test:job-workplaces, test:job-categories, test:company-navigation, test:company-verification, test:recruitment och test:recruitment-review passerar. TypeScript och produktionsbygge passerar. Riktad ESLint: 0 fel, befintliga img-varningar. Verifierat i driftsatt dev 2026-10-26 (Max / Claude): Playwright/Chromium mot https://youth-job-mvp-dev.vercel.app (DevStaging) med tillfälliga fiktiva QA-konton och QA-annonser (alla raderade efteråt, kontrollerat: 0 kvar), vid 375 och 1280 px, 21/21: Redigera annons öppnar `view=redigera&edit=<id>` med vilken annons som redigeras och konsekvenser; byggaren är förifylld; ändrad titel (dator och mobil) och tillagd arbetstid sparas; status, publicering, beskrivning, ort och arbetsplats-ID är oförändrade; ungdomen ser ändringarna på annonssidan; inga sidfel. Iakttagelser: på mobil har stegknapparna bara 1/2/3 som tillgängligt namn, och konsekvensrutan fyller hela första skärmen.
- Återstår / blockerare: Annonsfälten saknar versionskontroll (den senaste sparningen vinner); ersatta bilder tas inte bort från lagringen.

<a id="n02"></a>
### N02 Återkalla ansökan och väntande intresse

- Leveransavstämning 2026-11-12: PR #192 förstärker kompletteringar med kontobundna svar och skydd efter återkallad ansökan. SDK-/callbackregressioner och bygge passerade; full inloggad webb-/mobilacceptans återstår. Se `docs/F12_N24_N02_SUPPLEMENT_RECOVERY.md`. Status För granskning bevaras.

- [x] Klar
- Prioritet: P1
- Global ordning: 20
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/n02-withdraw-application-20261025`; [PR #102](https://github.com/vilgotdidrikson/youth-job-mvp/pull/102), implementation `d295dd27`. Reserverad före kodarbete 2026-10-25. Återkallelse av väntande intresse och skickad ansökan; GDPR-/AI-utbyggnad och gallring ingår inte.
- Åtgärd: Ge ungdomar möjlighet att ta bort väntande intresse innan automatisk sändning och återkalla en skickad ansökan med tydlig status. Visa vad som händer med en eventuell match eller chatt.
- Klar när: Användaren kan ändra sig och får ingen oavsiktligt skickad ansökan.
- Implementerat: Bekräftad återkallelse av privat intresse eller skickad ansökan i Ansökningar, tydlig Återkallad-historik och korrekta räknare. Transaktionell ägarkontrollerad RPC samt databasguard för gamla utkast-/ansöknings-/matchskrivningar; återkallat skickas inte igen automatiskt. Aktivt intresse tas bort, företagets nya underlagsåtkomst upphör via befintliga regler, match avslutas och chatthistorik blir skrivskyddad. Företaget får återkallelsenotis endast för redan skickat. Registrerad anställning skyddas och hanteras via rättelseflödet. Migration 20261025123102 införd enbart i DevStaging. Se docs/N02.md.
- Verifierat: 38 transaktionella DevStaging-kontroller före/efter införande, med rollback av QA-data: roll/ägarskap, privat/skickat/pausat, gamla klienter och CV-sändning, statuskonflikt, idempotens, kandidatåtkomst, avslutad match, läsbar historik och nekad sändning i båda rollerna, analyskö och anställningsskydd. test:application-withdrawal (verklig UI-handler och API med simulerad transport) samt application-overview, application-disclosure, application-supplement, recruitment-review, notifications, job-discovery, matching, recruitment och profile-journey passerar. TypeScript, riktad ESLint och webpack-produktionsbygge passerar. Säkerhetsrådgivaren har oförändrade fynd.
- Återstår / blockerare: Inloggat visuellt dev-prov på dator/mobil, native dialog/fokus, flera öppna flikar och verkligt samtidiga transaktioner är inte slutverifierade. Ingen ny betald webbläsarkörning gjord. Ny aktiv ansökan efter återkallelse ingår inte; gammal begäran/CV-sparande får inte återaktivera. Redan hämtade underlag/fillänkar kan inte tas tillbaka. Ingen GDPR-/AI-utbyggnad, gallring eller produktionsändring.

<a id="n13"></a>
### N13 Spela in presentationsvideo direkt

- Granskningsuppföljning 2026-11-17, Vilgot / Codex, [PR #218](https://github.com/vilgotdidrikson/youth-job-mvp/pull/218): N12:s avbrytbara metadata-/bytehämtning och återförsök är granskade mot aktuell dev inklusive Max senaste färgtokenändringar, utan konflikt eller ändrad delnings-/gallringsregel. N13:s inspelnings-/studioprov samt L12:s utgångs-/frigörings-/arbetarprov passerar. Samtliga fem videosviter, TypeScript och riktad lint passerar. Produktionsbygget på den lokalt sammanslagna koden och Linux-kontrollen av designtokens (309 färgliteraler, baslinje 309) passerar. Inga ytterligare produktändringar behövdes i granskningen. Simulerade hooks/HTTP/media är inte fysisk kamera, inloggad browser eller live-RLS; dessa och full acceptans ligger kvar. Huvudkortets status och övriga ägare bevaras.


- [x] Klar
- Prioritet: P2
- Global ordning: 26
- Typ: Ny funktion
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/n11-profile-video-20261014`, PR #54; reserverad före kodarbete efter uttrycklig beställning om hela videoflödet. Implementeras efter N11/N12:s grund.
- Fortsättning 2026-11-09, Vilgot / Codex, `codex/n12-n13-video-recovery-20261109`, PR #183: konto-/samtalsisolerade videovyer, gemensam begränsad överföring, bevarad uppladdning/UUID vid osäkert sändningssvar, stoppade frikopplade callbacks och återkallelse även i studion. Nya SDK-/komponentprov, fem berörda regressioner, TypeScript, riktad lint och bygge passerade; ingen live-/kameraverifiering påstås. Generella `test:accessibility` stannar på befintlig företagsfliksförväntan (oförändrade filer). Se `docs/N12_N13_VIDEO_RECOVERY.md`. Status kvar För granskning; fysisk kamera/mobil och verklig Storage/RLS återstår.
- Åtgärd: Komplettera uppladdningen med inspelning via kamera och mikrofon. Ge förhandsvisning, ta om och uttryckligt spara/skicka. Hantera nekad behörighet och använd uppladdning som alternativ när inspelning inte stöds. Återanvänd N11/N12; inspelning publicerar inte automatiskt.
- Klar när: Inspelning fungerar i avsedda mobil- och datorwebbläsare, kan tas om och går att avbryta utan att video publiceras.
- Implementerat: Gemensam MediaRecorder-komponent i profil och chatt med användarinitierad kamera/mikrofon, lokal kameraförhandsvisning, stoppa/ta om/avbryt, automatstopp vid 60 sekunder och bytegräns. Ingen automatisk publicering. Spår stängs vid stopp, avbrott, navigering och sent behörighetssvar. Nekad/ej stödd inspelning visar filuppladdning som alternativ. MP4 väljs när stödet finns, annars WebM.
- Verifierat: Faktiska komponentcallbacks körda med simulerade media-API:er: förhandsvisning utan publicering, avbrott, avmontering, sent behörighetssvar, 60-sekundersstopp, för stor inspelning, nekad behörighet och stängda mediespår. TypeScript och riktad ESLint passerar.
- Återstår / begränsningar: Fysisk kamera/mikrofon samt avsedda mobil-/datorwebbläsare måste provas av användaren före Klar. Simulerade media-API:er är inte ett sådant acceptanstest. N13 genomförs före ordinarie senare punkter enligt uttrycklig beställning 2026-10-14.

<a id="n08"></a>
### N08 Erbjud CV utan obligatorisk AI
- Reserverad före verifieringsarbete 2026-11-18. Vilgot / Codex på `codex/n08-n09-l09-live-acceptance-20261118` från dev `122eac2`. Prova manuellt CV utan AI, privat kontoutkast i separata webbläsarsessioner och faktiskt genererad och uppladdad PDF med fiktivt ungdomskonto i driftsatt dev. Tidigare delningsprov ingår som befintlig evidens. Inga öppna PR:er.

- Leveransavstämning 2026-11-12: PR #196 förstärker det manuella CV-flödet med kontobundet sparande, synkront dubbelklickslås och skydd mot sena svar. Det gamla dubbelklicksfelet reproduceras; rättningen ger ett sparförsök. Regressioner/bygge passerar; full inloggad webb-/mobilacceptans återstår. Se `docs/L09_F18_N08_CV_RECOVERY.md`. Status För granskning bevaras.

- [x] Klar
- Prioritet: P2
- Global ordning: 28
- Status: Klar
- Slutverifierat 2026-11-18 i driftsatt dev `122eac2`. Det fiktiva ungdomskontot valde Skriv själv, fyllde i formuläret, öppnade manuell förhandsvisning, godkände uppgifterna och sparade CV:t till sin riktiga dev-profil. Inget anrop för AI-generering gjordes. Tidigare manuella regressioner täcker ändring och metodbyte. [PR #229](https://github.com/vilgotdidrikson/youth-job-mvp/pull/229)
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/n08-manual-cv-20261027`, reservation före kodarbete från dev `d52f5d2`. Avgränsad manuell CV-väg med befintliga profilfakta, granskning och sparning. Tidigare obesvarade profil-/AI-beslut, e-post/pris/leverantörsberoenden samt slutverifiering bevaras; inga nya AI-dataflöden införs. Öppna PR:er kontrollerade.
- Åtgärd: Visa Skriv själv som ett tydligt val från början, med samma sparade fakta och redigering som AI-guiden. AI ska vara en valfri hjälp och PDF-uppladdning ett separat alternativ.
- Klar när: Ungdomen kan skapa och färdigställa CV utan att generera AI-text.
- Kodreferens: `abbaa9bdf4899acbac23e14dc7b790823115eb3a`, målbranch `dev`; källträdet matchar det verifierade lokala bygget.
- Implementerat 2026-10-27: Tydliga val Skriv själv, Ta hjälp av AI och Ladda upp ett CV. Manuellt och AI använder samma formulär/faktamodell/granskning/sparfunktion. Manuell förhandsvisning renderas lokalt utan CV-generation eller AI-synk. Texten ändras genom samma formulär-/faktaredigering så text och profilfakta hålls ihop. Metodval sparas i enhetens befintliga utkast; äldre utkast väljer inte AI automatiskt. Kontobyte monterar om arbetsytan. PDF och befintlig profil-/ansökningslogik bevaras; ingen AI-chatt enligt N20 byggs här. Se [N08.md](N08.md).
- Verifierat: `test:manual-cv` kör faktiska komponentcallbacks för metodval, metodbyte, återöppnat utkast, formulär → förhandsvisning → rättelse → godkännande → sparning, befintliga strukturerade fakta, kontonycklar och spärrad AI-synk; ingen nätverksbegäran för CV-generation/synk i den manuella vägen. Explicit AI-fel kan följas av manuell förhandsvisning med bevarade svar utan nytt AI-anrop. Spartransporten är simulerad. F02/F03-, profilflödes-/profilhämtningstester, riktad ESLint och produktionsbygge med TypeScript/56 routes passerar.
- Fortsatt verifiering i andra kort. Fysisk mobil och webbläsaracceptans följs upp i [L08](#l08) och [L17](#l17). Ansökningskedjan verifieras i [L07](#l07).

<a id="n03"></a>
### N03 Visa annonsutkast i översikten
- Reserverad före verifieringsarbete 2026-11-18. Vilgot / Codex, `codex/f07-n03-f09-acceptance-20261118` från dev `5a3431d`. Samlad slutverifiering av de tre huvudpunkterna F07, N03 och F09 med fiktiva företagskonton i driftsatt dev. Test av bildbevarande, återupptagning och väntande publicering vid olika vybredder. Inga öppna PR:er vid start.

- Fortsättning 2026-11-08: [PR #180](https://github.com/vilgotdidrikson/youth-job-mvp/pull/180), `codex/n14-n15-drafts-20261108`, Vilgot / Codex. Versionsskydd för lokala bild-/textutkast, kopiering/publiceringsstädning och arbetsplatsredigering; konto-/jobbskydd för arbetsplatsval. Riktade regressioner, bygge och 35 riktiga DevStaging-kontroller passerar. Inloggad browseracceptans samt blockerad preferensfördjupning/teststädning återstår. Se [N14_N15_DRAFT_ACCEPTANCE.md](N14_N15_DRAFT_ACCEPTANCE.md) för faktisk evidens, PR/commit och begränsningar. Huvudstatus bevaras.

- [x] Klar
- Prioritet: P2
- Global ordning: 32
- Status: Klar
- Ansvarig: Codex
- Branch/PR: `codex/f07-n03-durable-job-drafts-20261020`, reserverad före kodarbete 2026-10-20, [PR #85](https://github.com/vilgotdidrikson/youth-job-mvp/pull/85).
- Åtgärd: Lägg en synlig Återuppta utkast-post bland företagets annonser med titel, aktuell del och senast sparat. Skilj utkast från publicerade, pausade och stängda annonser. Koppla till bildsparandet i F07.
- Klar när: Ett sparat utkast går att hitta utan att välja Ny annons.
- Implementerat: Separat utkastskort bland företagets annonser med titel, aktuellt steg, sparstatus, verkligt sparat datum och Återuppta utkast. Tydligt märkt inte publicerat och endast på denna enhet/webbläsare. Se docs/F07_N03.md.
- Verifierat 2026-11-18 i driftsatt dev `5a3431d`, Chromium vid 1280 och 375 px. Det sparade utkastet hittades och återupptogs från Mina annonser utan att välja Ny annons. Rätt steg och bild återställdes. 41 kontroller per körning. Båda fiktiva kontona, annonserna och bilderna är borttagna och efterkontrollerade i DevStaging. [PR #228](https://github.com/vilgotdidrikson/youth-job-mvp/pull/228)
- Tidigare verifierat: test:job-drafts med IndexedDB-emulator och hookens faktiska callbacks, test:company-navigation (inklusive återupptagning), test:job-copy, test:job-workplaces och test:job-categories. Produktionsbygge/TypeScript (51 routes) och riktad ESLint passerar; en befintlig img-varning kvarstår.
- Återstår inom kortet: —. Fysisk mobil och Safari följs upp i [L08](#l08).

<a id="n04"></a>
### N04 Öppna en läsbar företagsprofil från annonsen

- [x] Klar
- Prioritet: P2
- Global ordning: 37
- Status: Klar
- Ansvarig: Max / Claude
- Branch/PR: branch `Max`; reserverad före kodarbete 2026-10-25. Avsteg från global ordning enligt användarens avgränsning (inga GDPR-, domän- eller betalningsberoende punkter): samma överhoppade punkter som F14 och F23 (N23, L03, N02, L05, L06, L12–L14, N08, F12, F20). Planerad migration (godkänd av användaren): säker läsfunktion med utvalda publika företagsfält för företag med synlig annons; RLS på `company_profiles` öppnas inte.
- Åtgärd: Gör företagskortet öppningsbart och visa verksamhetsbeskrivning, ort, verifiering och relevant arbetsplatsinformation. Ge en tydlig väg tillbaka till jobbet. Återanvänd uppgifter företaget redan fyllt i.
- Klar när: Ungdomen kan bedöma arbetsgivaren innan den visar intresse.
- Implementerat: Migration `20261025120000_n04_job_company_profile.sql`: `private.get_job_company_profile` (security definer, `search_path=''`) med publik invoker-wrapper `public.get_job_company_profile`, bara för inloggade. Den speglar annonsens synlighetsregel (ägaren eller aktiv publicerad annons), respekterar blockeringar och lämnar bara ut namn, bransch, beskrivning, ort, storlek, logga, webbplats, verifiering och antal öppna jobb. Administratör, organisationsnummer, adress, sociala länkar och matchprofil (internt bedömningsstöd) lämnas aldrig ut; RLS och tabeller oförändrade. Logik och säker länkhantering (bara http/https) i `lib/company-public-profile.ts`. Annonssidan har ett företagskort direkt under rubriken (`components/job-company-card.tsx`) med Om företaget som öppnar en dialog med beskrivning, verifiering, öppna jobb och webbplats och knappen Tillbaka till jobbet; det gamla statiska företagskortet (bara desktop) är ersatt. Kortet visas för inloggade; utan profil visas bara namnet.
- Införd i DevStaging: migrationen kördes av användaren i SQL Editor 2026-10-25 (inte i CLI-historiken).
- Verifierat: TypeScript, produktionsbygge, riktad ESLint, nytt `test:company-public-profile` (länkar, publik form, migrationens fält, synlighet, blockering, inga RLS-ändringar), `test:accessibility` och `test:job-discovery`. Mot DevStaging med fiktiva konton och annonser (raderade efteråt), 28/28: ungdom läser publik profil med exakt de publika fälten och utan skyddade värden; stängd annons ger ingen profil; ägaren kan läsa via egen stängd annons; utloggad nekas; ungdom kan fortfarande inte läsa `company_profiles` direkt; blockerat företag visas inte. Chromium vid 375 och 1280 px: kortet före Om jobbet, ingen horisontell scroll, dialog med beskrivning, webbplats och öppna jobb, inga skyddade uppgifter i sidan, Tillbaka till jobbet och Escape stänger och fokus återgår, inga sidfel. Verifierat i driftsatt dev 2026-10-26 (Max / Claude): Playwright/Chromium mot https://youth-job-mvp-dev.vercel.app (DevStaging) med tillfälliga fiktiva QA-konton och QA-annonser (alla raderade efteråt, kontrollerat: 0 kvar), vid 375 och 1280 px, 2×10: företagskortet visas under rubriken; Om företaget öppnar en dialog med namn, bransch, ort, storlek, verifiering, beskrivning, 1 öppet jobb och https-länk till webbplatsen (ny flik, noopener); organisationsnummer och kontaktperson visas inte; Tillbaka till jobbet stänger dialogen och återför fokus; inga sidfel.
- Återstår / blockerare: Migrationen ska köras i master-projektet före release (samordnas). Logga ej provad med riktig bild.

<a id="n05"></a>
### N05 Lägg till strukturerade praktiska jobbuppgifter

- [ ] Klar
- Prioritet: P2
- Global ordning: 38
- Status: För granskning
- Granskning 2026-12-02: Underkänd för förhandsvisning av 30–10 tim/vecka. Ett omvänt intervall döljs i annonsfakta och befintlig formulärvalidering stoppar publicering. Inloggat omprov på dev återstår.
- Ansvarig: Max / Claude
- Branch/PR: branch `Max`; reserverad före kodarbete 2026-10-25. Avsteg från global ordning som för N04. Planerad migration (godkänd av användaren i samma insats): ny kolumn `jobs.practical_details jsonb` med objektkontroll; inga RLS-ändringar. Samordning: annonsbyggaren och redigeringen (N01/F10/F22, Max / Claude) och N17 (Codex) berörs; matchningens jobbkontext (F26, Codex) ändras inte.
- Åtgärd: Komplettera annonsen med start eller flexibelt startläge, schema eller omfattning, anställningsperiod, sista ansökningsdag utan krav på platsantal enligt det reviderade N16-beslutet. Håll det enkelt och tillåt Ej bestämt där det är rimligt.
- Klar när: Ungdomen kan jämföra arbetstid och tidsram utan att leta i fri text.
- Implementerat: Migration `20261025140000_n05_job_practical_details.sql`: kolumn `jobs.practical_details jsonb not null default '{}'` med objekt- och storlekskontroll; inga RLS- eller dataändringar. Regler, tolerant inläsning, utkaståterställning och visningstext i `lib/job-practical.ts`. Annonsbyggarens steg 3 har rutan Tid och period (`components/job-practical-fields.tsx`): start (så snart som möjligt, datum, flexibel, Ej bestämt), timmar per vecka från–till, när på veckan (vardagar dagtid, kvällar, helger), anställningsperiod (tills vidare, tidsbegränsad till datum, Ej bestämt) och sista ansökningsdag. Allt är valfritt; Ej bestämt visas inte. Ofullständiga datum, timmar utanför 1–60, slut före start och en ny sista ansökningsdag som passerat stoppar publicering/sparning med fokus på fältet; vid redigering behålls en redan passerad dag. Uppgifterna följer med i förhandsvisning, kopiering, redigering (bara vid ändring) och lokala utkast, och visas i Snabb överblick på annonssidan (passerad sista dag markeras). Annonsen pausas inte automatiskt. `createJob` skickar fältet bara när det har innehåll, så annonser utan uppgifter fungerar även innan migrationen finns i en miljö.
- Införd i DevStaging: migrationen kördes av användaren i SQL Editor 2026-10-25 (inte i CLI-historiken).
- Verifierat: TypeScript, produktionsbygge, riktad ESLint (inga nya problem), nytt `test:job-practical` samt `test:job-fields`, `test:job-copy`, `test:job-edit`, `test:job-workplaces`, `test:recruitment`, `test:job-discovery`, `test:company-navigation` och `test:accessibility`. Playwright/Chromium mot lokal dev-server kopplad till DevStaging med fiktivt verifierat företag och fiktiv ungdom (raderade efteråt), 15/15: Ej bestämt förvalt, saknat startdatum stoppar publicering med fokus, förhandsvisningen visar uppgifterna, publicerad annons har exakt rätt `practical_details` i databasen, redigering förifyller och sparar ändrade timmar, inga sidfel; ungdom ser Start, Omfattning, Anställningsperiod och Sista ansökningsdag i Snabb överblick vid 375 och 1280 px utan horisontell scroll. Två fel hittades och rättades under verifieringen: fältet saknades i insert-/uppdateringsobjektet i `lib/jobs.ts`, och datumetiketterna flöt på samma rad. Verifierat i driftsatt dev 2026-10-26 (Max / Claude): Playwright/Chromium mot https://youth-job-mvp-dev.vercel.app (DevStaging) med tillfälliga fiktiva QA-konton och QA-annonser (alla raderade efteråt, kontrollerat: 0 kvar), vid 375 och 1280 px: annonsbyggarens Tid och period stoppar timmar till < från, över 60 timmar och passerad sista ansökningsdag vid fältet; publicerad annons sparar start, timmar, helger, tills vidare och sista dag i `practical_details` (dator och mobil); Snabb överblick på annonssidan visar uppgifterna; tillagd kvällstid via redigering syns för ungdomen.
- Återstår / blockerare: Migrationen ska köras i master-projektet före release (samordnas). Uppgifterna används inte av matchningen (F26) eller i swipekortet.

<a id="n07"></a>
### N07 Ångra det senaste bortvalet i swipe

- [x] Klar
- Prioritet: P2
- Global ordning: 40
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/n07-undo-discovery-20261025`; [PR #103](https://github.com/vilgotdidrikson/youth-job-mvp/pull/103), implementation `74f30c6f`. Reserverad före kodarbete 2026-10-25. Avsteg: kvarstående profil-/AI-/GDPR-punkter inväntar avstämning, SMTP/fakturering och F17 inväntar domän-/prisberoenden; inga andra ägares uppgifter tas över.
- Åtgärd: Lägg en diskret Ångra efter Inte nu så att ett oavsiktligt bortval kan tas tillbaka utan att lämna upptäcktsflödet.
- Klar när: Ett feltryck döljer inte ett intressant jobb utan enkel återväg.
- Implementerat: Diskret Ångra efter bekräftat Inte nu; samma privata historik med/utan CV. Senaste val i aktuell vy, skrivkö i klickordning, versions-/dubbelklicksskydd och ny behörighetsstyrd flödeshämtning före återställt kort. Bevarar filter, visningshistorik och bokmärken. Ändrar aldrig ansökningar, återkallelser eller matchningar. Migration 20261025201656 införd endast i DevStaging; publik invoker-wrapper och ägarkontrollerad privat funktion. Se docs/N07.md.
- Verifierat: 33 transaktionella SQL-kontroller före/efter införande med återställda testdata. test:discovery-undo kör verklig hook, transport och sidhandlers med simulerad miljö (kö, sena svar, dubbelklick, skrivfel och läsfel efter lyckad ångring). test:job-discovery, test:application-withdrawal, test:application-overview, TypeScript, riktad ESLint och webpack-bygge passerar. Säkerhetsrådgivarens fynd/antal oförändrade.
- Återstår / blockerare: Inloggad visuell acceptans på dator/mobil, tangentbord, sista kortet, sidgräns och annan öppen flik. Inga verkligt samtidiga databasanslutningar eller betald TinyFish-körning.

<a id="n06"></a>
### N06 Utöka jobbsökningen med relevanta val

- [x] Klar
- Prioritet: P2
- Global ordning: 41
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/n06-discovery-filters-20261025`; [PR #104](https://github.com/vilgotdidrikson/youth-job-mvp/pull/104), implementation `12cd8052`. Reserverad före kodarbete 2026-10-25. Fritext, N05-arbetstid och lokalt uppskattat avstånd från vald orts centrum; inga bostads-/GPS-/AI-data eller databasändringar. Kvarstående profil/GDPR/SMTP/prisberoenden och andra ägares uppgifter hoppas över enligt tidigare avgränsning.
- Leverans 2026-11-09, Vilgot / Codex, `codex/n06-f19-n18-discovery-20261109`, PR #184: tre sammanhängande funktionsdelar – jämförbart lönefilter (N06), lokala filterval med atomär tillämpning/avbryt (F19), strukturerad arbetstidsrelevans och direkt fortsatt kortflöde efter första sidans beslut (N18). Före/efter-prov reproducerar tom lista efter 20 val. Nya faktiska domän-/callbackprov, sju regressioner, TypeScript, riktad lint och bygge passerade. Ingen ny lagring/AI/RLS eller visuell ombyggnad. Se `docs/N06_F19_N18_DISCOVERY.md`; inloggad browser/mobil och faktisk kart-/fokusverifiering återstår. Inte Klar.
- Åtgärd: Börja med textsökning och ett användbart val för närhet eller pendling samt arbetstid. Lägg därefter till lön och ålder om underlaget stödjer pålitlig filtrering. Koppla arbetstidsfilter till N05 och behåll lätt återställning.
- Klar när: Ungdomen hittar relevanta jobb utan att behöva öppna varje annons; okända uppgifter hanteras tydligt.
- Implementerat: Sökfält med synonym-/flerordssökning, N05-arbetstider och lokalt uppskattad fågelväg från vald orts centrum (12 referensorter, 5/10/25/50 km). Jobb med okänd vald uppgift kan behållas och märks, flera arbetsplatser hanteras utan dubblett. Filter före paginering, totalräknare, tydlig rensning och bibehållna sökval mellan kort/karta. Ångra behåller filtren. Inga nya profil-/GPS-/AI-data, databas- eller behörighetsändringar. Se docs/N06.md.
- Verifierat: test:job-search kör verklig filterlogik/avstånd/URL och renderar faktisk filterkomponent med simulerad React. Synonymer, extra ord, svenska tecken, okända uppgifter, fleradresser, koordinatgränser, direktlänk, 45 resultat över sidgränser och rensning. test:job-discovery, test:discovery-undo, test:job-practical, test:job-workplaces och test:job-categories passerar, liksom TypeScript, riktad ESLint och webpack-bygge.
- Återstår / blockerare: Inloggad visuell dator-/mobilacceptans, tangentbord/dialog, tomt resultat, sidgräns och växling kort–karta med sökval. Lön/ålder enligt planens därefter-del inväntar pålitligt strukturerat underlag och produktavstämning. Avstånd är en uppskattning från centrum, inte faktisk pendlingstid; inga nya platsdata samlas in.
- Granskning 2026-11-23 (Max / Claude, L17): Underkänt för ”sökval kvarstår efter navigation”. Textsökningen fungerar, men filter och sökning finns inte i URL:en och försvinner med Tillbaka och vid omladdning. Ägare och status är oförändrade. Se [granskningsprotokollet](REVIEW_F12_L07_L08_L17_DA04.md#inloggad-webbgranskning-2026-11-23-max--claude).

<a id="n09"></a>
### N09 Spara CV utkast på kontot
- Reserverad före verifieringsarbete 2026-11-18. Vilgot / Codex på `codex/n08-n09-l09-live-acceptance-20261118` från dev `122eac2`. Prova manuellt CV utan AI, privat kontoutkast i separata webbläsarsessioner och faktiskt genererad och uppladdad PDF med fiktivt ungdomskonto i driftsatt dev. Tidigare delningsprov ingår som befintlig evidens. Inga öppna PR:er.

- [x] Klar
- Prioritet: P2
- Global ordning: 44
- Status: Klar
- Slutverifierat 2026-11-18 i driftsatt dev `122eac2`. Utkastet sparades vid 375 px. En separat inloggad Chromium-process på 1280 px återställde steg och uppgifter, sparade en ny version och den första sessionen återupptog den senare versionen i rätt steg. Det färdiga CV:t påverkades inte av utkastssparningen. Tidigare prov verifierar samtidiga revisioner, behörighetsgränser och avslutade sessioner. [PR #229](https://github.com/vilgotdidrikson/youth-job-mvp/pull/229)
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/n09-account-cv-drafts-20261110`, [PR #197](https://github.com/vilgotdidrikson/youth-job-mvp/pull/197); backendacceptans i [PR #199](https://github.com/vilgotdidrikson/youth-job-mvp/pull/199).
- Åtgärd: Låt CV-utkast fortsätta mellan mobil och dator med synlig sparstatus. Skydda utkastet som övriga privata profiluppgifter och behåll platsen i guiden.
- Klar när: Ungdomen kan återuppta samma utkast på en annan enhet.
- Implementerat: Privata kontoutkast med metod, steg, text och förhandsvisning; explicit öppning med ny granskning, versionskonflikter och läskontroll före nytt skrivförsök. Infört i dev via PR #197.
- Verifierat: Migrationens behörighets-/versionsprov, lokala SDK-/komponent-/exportregressioner och bygge enligt `docs/N09_ACCOUNT_CV_DRAFTS.md`. PR #199 verifierar separata riktiga Auth-sessioner och samtidiga sparningar; 43 faktiska kontroller för hela N09/L09/L06-paketet, inte 43 separata N09-prov. QA-städning verifierad.
- Fortsatt verifiering i andra kort. Fysisk mobil i [L08](#l08). Fullständig återställningskedja för session ligger i [L06](#l06).

<a id="n10"></a>
### N10 Ge grundläggande kontoval

- Leverans 2026-11-12, Vilgot / Codex, `codex/n10-l06-l13-indicator-preferences-20261111`: kontosparade olästmarkeringar (N10), kontobunden sparning och återläsning efter osäkert svar (L06), egen sluten inställningsprojektion i exporten (L13). Lokala regressioner, TypeScript, lint, bygge och 23 faktiska DevStaging-kontroller passerar. Se `docs/N10_L06_L13_INDICATOR_PREFERENCES.md`. Inloggad browser/fysisk mobil och övriga kortkriterier återstår; inte Klar.

- [x] Klar
- Prioritet: P3
- Global ordning: 59
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: [PR #186](https://github.com/vilgotdidrikson/youth-job-mvp/pull/186) e-post/lösenord, [PR #189](https://github.com/vilgotdidrikson/youth-job-mvp/pull/189) autentiseringsapp och [PR #200](https://github.com/vilgotdidrikson/youth-job-mvp/pull/200) kontosparade olästmarkeringar; samtliga införda i dev.
- Leverans 2026-11-09, Vilgot / Codex, `codex/n10-l02-l06-account-settings-20261109`, PR #186: tre kontodelar – lösenordsverifierat e-postbyte (N10), miljöriktig retur/väntande kontra serverläst e-poststatus och återförsöksspärr (L02), ägar-/avbrottskontroller och städning av isolerad verifieringssession utan upprepad ändring (L06). Nya faktiska SDK-/komponentprov, fem regressioner, TypeScript, riktad lint och bygge passerade. Före/efter-provet visar saknad lokal logout i tidigare lösenordsbyte. Ingen hosted konfiguration eller live-mejl ändrades/testades. Se `docs/N10_L02_L06_ACCOUNT_SETTINGS.md`. Notispreferenser, verklig bekräftelsekedja och övrig acceptans kvarstår; inte Klar.
- Åtgärd: Gör det möjligt att ändra e-post genom säker verifiering och välja de notispreferenser som motsvarar fungerande kanaler. Lägg inte val för ännu otillgängliga mailutskick.
- Klar när: Användaren kan hålla sin kontaktuppgift aktuell och styra befintliga notiser.
- Tillägg 2026-10-19: Integritetssektionens export/rättelse/radering hanteras separat som P1 i L13 och ska inte skjutas till denna P3-punkt.
- Implementerat: Lösenordsverifierat e-postbyte med aktuell/väntande status, autentiseringsapp och kontosparade val för meddelande-, fråge- och notismarkeringar. Valen styr presentation och inga ännu otillgängliga mejlkanaler.
- Verifierat: Kontobundna SDK-/komponent-/serverprov, kontobyte, dubbelklick, avbrott och osäkert resultat; TypeScript, lint och byggen. PR #200: 23 faktiska DevStaging-kontroller inklusive separat session och ZIP; separat efterkontroll visar inga QA-konton/sessioner/profiler kvar. Dev-alias READY på merge `f5f3f4815f15676cc0ba140baf267ce6e17629ee`.
- Återstår / blockerare: Verklig mejlbekräftelsekedja enligt L02, fysisk autentiseringsapp samt sammanhängande inloggad webb-/mobilacceptans. Se `docs/N10_L02_L06_ACCOUNT_SETTINGS.md`, `docs/N10_L06_L16_TOTP.md` och `docs/N10_L06_L13_INDICATOR_PREFERENCES.md`.

## Förbättringar av befintlig funktionalitet

<a id="f01"></a>
### F01 Gör profilbyggaren tillgänglig

- [x] Klar
- Prioritet: P1
- Global ordning: 2
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: [PR #47](https://github.com/vilgotdidrikson/youth-job-mvp/pull/47), `fix/f01-profile-builder-20261013`
- Åtgärd: Åtgärda hämtningen i profilbyggaren så att tillgänglighet, kunskaper och egna exempel går att öppna. Ge fungerande återförsök och en väg tillbaka vid fel.
- Klar när: Profilbyggaren öppnas utan hämtningsfel och ett tillfälligt fel går att återhämta utan dataförlust.
- Implementerat: Införd i dev genom PR #47. Borttagen fråga efter saknade kolumnen `working_time`. Gemensam hämtning för första laddning och återförsök, tidsgräns och skydd mot inaktuella svar. Knappar för återförsök och tillbaka till profilen; sparade data behålls vid tillfälliga fel.
- Verifierat: Riktad ESLint och regressionstest med riktig Supabase-klient mot simulerad stagingstruktur godkända. Sparade delar, version, CV-fakta, nätverks-/serverfel, nekad/saknad profil och återförsök kontrollerade automatiserat. Tidigare även samma kolumner lästa i staging under testkontots authenticated/RLS-kontext utan dataändring. Kombinerat produktionsbygge med L01 passerar och Vercel dev success. Säker inloggning lyckades. I driftsatt webbläsare öppnar `/profile/build?welcome=1` → Bygg din profil samtliga fem delar utan hämtningsfel. Tillgänglighet, kunskaper/språk och egna exempel öppnas; återgång och full omladdning behåller synlig sparad CV-status. Inga profiluppgifter ändrades i webbtestet.
- Återstår / blockerare: Ingen blockerare för F01. Återförsök efter nätverksfel är automatiserat verifierat, inte framkallat i den driftsatta webbläsaren. Bredare mobil-/tillgänglighetstest och profilsparande hör till L08/F18.

<a id="f02"></a>
### F02 Stoppa påhittade fakta i AI CV

- [x] Klar
- Prioritet: P1
- Global ordning: 3
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: [PR #49](https://github.com/vilgotdidrikson/youth-job-mvp/pull/49), `codex/f02-cv-fact-review-20261013`, mergad till dev 2026-10-13
- Åtgärd: AI får inte göra våren 2026 till exakta månader, ändra flytande svenska till modersmål eller lägga till en obekräftad yrkestitel. Bevara osäkerhet och använd bara uppgifter som ungdomen lämnat.
- Klar när: CV och profil innehåller inga nya sakuppgifter utan användarens uttryckliga godkännande.
- Implementerat: Gemensam faktagranskning i CV-hubben och äldre onboarding. Alla profilfakta visas och kan rättas före uttryckligt godkännande. Godkännande gäller exakt aktuell CV-text och strukturerade fakta och återanvänds inte efter redigering, ny generation eller omladdning. Sparfunktionerna avvisar ogranskade förslag. AI-instruktioner för bevarad osäkerhet; serverkontroll tar bort datum/perioder och språknivåer utan uttryckligt stöd i underlaget. Logiken ligger i lib/cv-fact-review.ts för framtida mobilåteranvändning.
- Verifierat: F02-regression, CV-quality, auth-route och TypeScript passerar. Fullt produktionsbygge av sammanslagen dev passerar, inklusive 49 genererade sidor; båda Vercel-kontrollerna success för dev-commit 8eab8f7. Riktad ESLint: 0 fel, 8 tidigare onboardingvarningar. I driftsatt dev med fiktivt Alex-QA-konto: ny faktahämtning tog bort gamla exakta månader och ersatte modersmål med Flytande enligt texten. Våren/hösten 2026 bevarades utan specifika månader. En verklig ny AI-CV-version höll Flytande och vag period; den var spärrad för sparning tills uttryckligt godkännande. Godkännandet återställs efter text-/faktaredigering, ny generation och återöppning. Granskade uppgifter sparades och lästes tillbaka efter omladdning. Kompletterande webbtest: praktik i den fiktiva Testbutiken våren 2026 gav tom yrkestitel och tomma start-/slutmånader; Svenska Flytande och Engelska Grundläggande bevarades. AI föreslog obestyrkt kundkontakt i ett kompetensbelägg som rättades i faktapanelen före godkännande. Sparknappen aktiverades efter godkännande och spärrades igen efter faktarättning. Korrigerad version sparades och återlästa separata profilfält visade rätt period, tom yrkestitel och språk. Inga nya ansökningar eller anställningar skapades.
- Återstår / blockerare: Ingen blockerare för granskningskravet. AI är ingen fullständig faktakontroll och kan fortfarande föreslå exempelvis en titel eller ett obestyrkt belägg; det syns i granskningen och får inte sparas utan godkännande. Ett granskat språkfält används för matchning; råa belägg/anteckningar utesluts enligt F03. Äldre onboardingvägen är automatiserat verifierad, inte separat inloggat webbtestad. PR-förhandsvisningens saknade miljövariabler kvarstår som miljöfråga; driftsatt dev fungerar. Produktionsdatabasen orörd.

<a id="f03"></a>
### F03 Samordna CV text och strukturerade profilfakta

- [x] Klar
- Prioritet: P1
- Global ordning: 4
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: [PR #50](https://github.com/vilgotdidrikson/youth-job-mvp/pull/50), `codex/f03-cv-consistency-20261013`, mergad till dev 2026-10-13
- Åtgärd: Låt användaren granska och rätta både CV-text och profilfakta i samma flöde. En rättad text får inte lämna motsägande datum eller språknivåer i profilen som används för matchning.
- Klar när: Samma faktauppgifter används i CV, profil och matchningsunderlag; fria formuleringar kan fortfarande redigeras.
- Implementerat: Fri CV-text behålls exakt och måste synkas till nya profilfakta före godkännande. Gemensam granskning i CV-hubben, profilens textredigering och äldre onboarding. Endast aktuell text skickas till faktahämtning; tidigare borttagna fakta återanvänds inte. Äldre profilfält härleds från rättade fakta, aldrig intervjuanteckningar. CV, strukturerade fakta, profilfält, dokumentreferenser och berörda språk i rekryteringsprofilen sparas tillsammans. Saknat schema eller misslyckad skrivning avbryter hela uppdateringen. Föråldrade anteckningar/belägg utesluts ur matchningsunderlaget. Gemensam logik kan återanvändas i mobilappen.
- Verifierat: F03-regression, profilerad sparning med simulerad Supabase-klient och sync-API-test passerar: ägarfilter, kvot/roll, samlad uppdatering, borttagna fakta, källisolering, fel utan delvis sparning och rekryteringsspråk. F02, CV-quality, matching, application-supplement, profilhämtning och auth-route passerar. TypeScript och fullt produktionsbygge av sammanslagen dev passerar; Vercel success. Inloggat driftsatt dev: fri text ändrades från våren/Flytande till hösten/Grundläggande, synkades och behölls exakt före sparning och efter återöppning. Gamla exakta datum/modersmål fanns inte kvar i granskade sparade fakta. Direkt ändring av språk och period byggde om CV-texten och krävde nytt godkännande. Ny AI-version fungerade och krävde godkännande. Både CV-hubbens och profilens alternativa sparning fungerade; profilens sparning gav CV och profilfakta sparade och en ny PDF-referens. Full omladdning visade det nya språket och perioden.
- Återstår / blockerare: Ingen blockerare för F03. Faktahämtning kräver fortsatt användargranskning; faktapanelen bygger om CV-texten och kan ersätta fria formuleringar enligt informationen i vyn. Fel/nekad åtkomst och äldre onboarding är automatiserat testade, inte framkallade i driftsatt webb. Företagets fullständiga matchningsflöde ligger i L07; samordnat payload och källunderlag verifierades automatiserat här. PDF-referensens sparning verifierades, men fysisk PDF-layout hör till L09. Separat uppladdad PDF kan ha eget innehåll. Ingen schema- eller produktionsdataändring. Nästa punkt påbörjas inte i denna insats enligt användarens besked 2026-10-13.

<a id="f04"></a>
### F04 Rätta företagets första navigation

- [x] Klar
- Prioritet: P1
- Global ordning: 9
- Status: Klar
- Ansvarig: Vilgot / Codex (kod, commits `8a1bdf2` och `e1db40a` i dev 2026-10-15, se `docs/F04.md`); Max / Claude (verifiering, reserverad 2026-10-25)
- Branch/PR: verifiering på branch `Max`. Koden är redan införd i dev men kortet uppdaterades aldrig. Ingen ny kod planeras om inte verifieringen hittar fel.
- Åtgärd: Säkerställ att Gå till mitt konto går till kontot och att Skapa din första annons samt Ny annons öppnar annonsbyggaren direkt. Rätt destination ska fungera även efter nyregistrering utan omladdning.
- Klar när: Varje startknapp leder till den vy som etiketten utlovar.
- Implementerat: Knapparnas destinationer infördes av Vilgot / Codex 2026-10-15 (`8a1bdf2`, `e1db40a`). Rättat vid verifieringen 2026-10-25 (Max / Claude): företagets onboarding läser in sparade företagsuppgifter igen när sessionen uppdateras, och skrev då över det som redan skrivits med tomma värden. Organisationsnumret försvann efter ifyllning och nyregistrerade företag kom inte vidare till startknapparna. Inlästa värden fyller nu bara tomma fält (`app/company/onboarding/page.tsx`). Rättat vid verifieringen i driftsatt dev 2026-10-26 (Max / Claude): efter inloggning via `/login` fastnade företagets (och ungdomens) målsida på Kontrollerar session... tills sidan laddades om. `refresh()` i `hooks/use-session.ts` delar en pågående körning via en referens, men en körning utan `await` (utloggad startsession) rensade referensen innan den sattes, så ett avslutat löfte låg kvar och refresh efter `SIGNED_IN` hämtade aldrig profilen. Referensen rensas nu i en senare mikrouppgift. Felet fanns sedan `d41bd1b` (2026-09-29); registrering påverkades inte eftersom den gör en full navigering.
- Verifierat: `test:company-navigation`, TypeScript och riktad ESLint (inga nya problem). Playwright/Chromium mot lokal dev-server kopplad till DevStaging med fiktiva företagskonton registrerade via formuläret `/signup?role=company` och påhittade organisationsnummer (raderade efteråt), vid 1280 och 375 px, 14/14 två körningar i rad: registrering leder till onboarding; efter onboarding öppnar Gå till mitt konto kontot (`/profile?tab=settings`, ”Ditt konto”), Fortsätt skapa min jobbannons, Skapa din första annons och Ny annons öppnar annonsbyggaren (”Berätta om jobbet”), alla utan omladdning (markör i `window` kvar); inga sidfel. Före rättningen föll samma test på organisationsnumret i båda körningarna. Driftsatt dev 2026-10-26 (Max / Claude), Playwright/Chromium med sex fiktiva företag registrerade via `/signup?role=company` (raderade efteråt), vid 375 och 1280 px: registrering leder till onboarding; namn, bransch, organisationsnummer och kontaktperson sparas; Fortsätt skapa min jobbannons, Skapa din första annons och Ny annons öppnar annonsbyggaren, Gå till mitt konto öppnar Ditt konto, utan omladdning och utan sidfel. Inloggning via `/login` fastnade däremot på Kontrollerar session... för både företag och ungdom tills omladdning; reproducerat lokalt, rättat på branch `Max` (`efc34fd`) och provat lokalt mot DevStaging: företag landar i annonsvyn, ungdom med CV i Upptäck och ungdom utan CV i onboarding, utan omladdning. `test:session-events`, TypeScript och ESLint utan fel. Efter merge till dev ([PR #118](https://github.com/vilgotdidrikson/youth-job-mvp/pull/118), `1e4f49d`), driftsatt dev 2026-10-26, nya fiktiva QA-konton (raderade): inloggning via `/login` utan omladdning och utan sidfel, 9/9 – godkänt företag och företag som ska komplettera landar färdigladdade i annonsvyn, ungdom med CV i Upptäck och ungdom utan CV i onboarding (laddar klart), vid 375 och 1280 px.
- Återstår / blockerare: —

<a id="f05"></a>
### F05 Gör matchningsanalysen begriplig och användbar

- [x] Klar
- Prioritet: P1
- Global ordning: 10
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/f05-match-analysis-20261015`, [PR #64](https://github.com/vilgotdidrikson/youth-job-mvp/pull/64), mergad till dev `e292a12`.
- Åtgärd: Utred varför bedömningen inte blir läsbar och säkerställ att beräkningen slutförs eller visar ett hanterbart fel. Visa Beräknar, Klart eller Kunde inte uppdateras, senaste uppdatering och återförsök.
- Klar när: Företaget kan läsa ett färdigt underlag eller förstå och återhämta ett fel; en avstängd knapp blir inte ett oklart slutläge.
- Implementerat: Tydliga lägen Beräknar/Klart/Kunde inte uppdateras, tid för färdigt underlag, synliga hämtningsfel, begränsad väntan och direkt återförsök via befintligt behörighetskontrollerat API. Tidigare underlag bevaras vid fel och tillstånd isoleras vid kandidatbyte.
- Verifierat: Lokalt test:assessment-progress (observer och faktiska komponentcallbacks), test:matching och test:company-navigation passerar. TypeScript passerar. Kompletteringsregression, riktad ESLint utan varningar och webpack-produktionsbygge passerar. Autentiserad QA-ansökan i driftsatt dev går från väntande kö till direkt Beräknar → Klart med läsbart underlag och tidpunkt. Upprepad uppdatering fungerar och bevarar cachetid. Se docs/F05.md.
- Återstår / begränsningar: Inga blockerare för F05:s kriterium. Timeout/nätverksfel är simulerade regressioner. QA-annonsen saknar bedömbara kriterier; inget nytt live-OpenAI-resultat påstås verifierat. Fysisk mobilkontroll ligger kvar under L08. Ingen databasändring.

<a id="f06"></a>
### F06 Förklara pris och anställningsavgift
- Reserverad 2026-11-18 före kodarbete. Vilgot / Codex på `codex/f06-l03-hire-invoice-20261118` från dev `ccacdac`. Användaren beslutade 500 kr vid lansering och planerar 1 000 kr senare. F06 flyttas till Pågår. Arbetet omfattar introduktionspris, avgränsad testfakturering efter bekräftelse från båda parter och manuell betalningsavstämning i dev. Inga öppna PR:er.

- [x] Klar
- Prioritet: P1
- Global ordning: 11
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/l04-recruitment-20261018`, reserverad före kodarbete 2026-10-18. L04: status, rättelse, samtidighet och båda rollerna. F06: korrekt information om nuvarande kostnadsfria läge; framtida avgiftsbeslut återstår.
- Åtgärd: Beskriv den avsedda avgiften, vad som utlöser den, vem som faktureras och när. Gör gratis konto och eventuell avgift vid anställning begripliga på prissidan och före anställningsregistrering. Förklara också en aktiv rekrytering och 20 kandidater, inklusive vad som händer vid gränsen.
- Klar när: Företaget kan förstå hela prismodellen innan ett avgiftsutlösande steg. Visa bara gränser som faktiskt gäller.
- Implementerat: Aktuell kostnadsfri version tydliggörs på prissidan och före registrering av anställning. Delad pristext anger att registreringen inte skapar en avgift/faktura nu. Inaktiva gränser för en rekrytering/20 kandidater borttagna från priskortet.
- Verifierat: test:recruitment-review, TypeScript, riktad ESLint och fullständigt produktionsbygge passerar. PR #66 införd i dev med godkänd driftsättning. Publicerad företagsprissida verifierad i webbläsaren: korrekt kostnadsfri information och inga inaktiva gränser. Se docs/L04_F06_REVIEW.md.
- Statusavstämning 2026-11-19: Gemensam pris- och fakturaleverans på `codex/f06-l03-invoice-review-20261119`. Prissidan anger att arbetsgivaren faktureras först efter kandidatens bekräftelse, med 500 kr som beslutat lanseringspris och 1 000 kr som planerat senare pris. Formuläret visar kostnadsfritt läge, testvillkor eller bankgirovillkor för rätt konto. Vid läsfel kan företaget försöka igen med inmatade uppgifter kvar.
- Återstår / blockerare: Inloggad webbläsargranskning av prissidan och förregistreringen. Skarp avgift kräver separat skattebesked, godkända villkor och konfiguration enligt [L03.md](L03.md).

<a id="f08"></a>
### F08 Tydliggör verifieringsunderlag och handläggning

- [x] Klar
- Prioritet: P2
- Global ordning: 16
- Status: Klar
- Ansvarig: Max / Claude
- Branch/PR: `claude/f08-verification-status-20261020`, [PR #87](https://github.com/vilgotdidrikson/youth-job-mvp/pull/87), mergad till dev `52ed570` 2026-10-20; reserverad före kodarbete 2026-10-20. Bygger på F09 i dev (Codex lämnade F08:s underlag, handläggning och organisationsnummervalidering separat). Användarbeslut 2026-10-20: ingen fast handläggningstid utlovas, hjälpvägen är vägledning i appen tills en kontaktadress finns, och UF-företag behöver eget organisationsnummer (ingen databasändring).
- Åtgärd: Skilj Uppgifter saknas, Inskickat, Under granskning, Godkänt och Behöver kompletteras. Visa obligatoriska uppgifter, uppskattad handläggning och hjälpväg. Validera organisationsnummer på ett sätt som stödjer UF och hindrar uppenbart orimliga nummer från att framstå som giltiga.
- Klar när: Företaget vet vad det behöver göra och om underlaget faktiskt är inskickat.
- Implementerat: Gemensam, ramverksfri verifieringslogik med lägena Uppgifter saknas, Inskickat – under granskning, Behöver kompletteras och Godkänt (samt okänd status), härledda från sparade uppgifter. Ett statuskort med steg, obligatoriska uppgifter som saknas och hjälptext visas i företagsvyn, profilöversikten och Företagsuppgifter. Organisationsnumret kontrolleras med kontrollsiffra och rimliga siffergrupper; föreningar i 8-serien (UF-enheter) och enskild firma godkänns, och felet visas vid fältet. Kontaktperson kan redigeras i profilen. Godkända företag varnas innan ett ändrat nummer leder till ny granskning, och en ändring som bara gäller bindestreck startar ingen ny granskning. Profilen läser tillbaka lagrad status efter sparning och adminvyn flaggar nummer med fel kontrollsiffra. Ingen migration. Se docs/F08.md.
- Verifierat: test:company-verification (validering, statuslägen, ingen utlovad handläggningstid, varning om ny granskning, serverrenderat statuskort) samt regressionerna test:job-publication, test:company-navigation, test:job-copy, test:job-drafts, test:job-workplaces, test:recruitment, test:recruitment-review och test:profile-journey passerar. TypeScript och produktionsbygge passerar. Riktad ESLint: 0 fel, 2 befintliga img-varningar. Verifierat i driftsatt dev 2026-10-26 (Max / Claude): Playwright/Chromium mot https://youth-job-mvp-dev.vercel.app (DevStaging) med tillfälliga fiktiva QA-konton och QA-annonser (alla raderade efteråt, kontrollerat: 0 kvar), vid 375 och 1280 px, 26/26: företagsvyn visar Uppgifter saknas, Inskickat – under granskning (med datum) och Behöver kompletteras (med adminens skäl) med länk till Företagsuppgifter; godkänt företag ser inget statuskort; för kort nummer och fel kontrollsiffra ger fel vid fältet (aria-invalid) och sparas inte; UF-nummer i 8-serien godtas; komplett sparning ger Inskickat – under granskning, kvar efter omladdning; ingen horisontell scroll. Iakttagelser (inte blockerande): statuskortet i företagsvyn säger ”Fyll i uppgifterna nedan” fast fälten finns under Företagsuppgifter, och stegindikatorn ser ut som radioknappar.
- Återstår / blockerare: Kontaktadress och eventuell handläggningstid är öppna produktbeslut. Kontrollsiffran kontrolleras inte av databasen (kräver samordnad migration).

<a id="f09"></a>
### F09 Anpassa publicering till verifieringsstatus
- Reserverad före verifieringsarbete 2026-11-18. Vilgot / Codex, `codex/f07-n03-f09-acceptance-20261118` från dev `5a3431d`. Samlad slutverifiering av de tre huvudpunkterna F07, N03 och F09 med fiktiva företagskonton i driftsatt dev. Test av bildbevarande, återupptagning och väntande publicering vid olika vybredder. Inga öppna PR:er vid start.

- [x] Klar
- Prioritet: P2
- Global ordning: 17
- Status: Klar
- Ansvarig: Codex
- Branch/PR: `codex/f09-verification-publication-20261020`, reserverad före kodarbete 2026-10-20, [PR #86](https://github.com/vilgotdidrikson/youth-job-mvp/pull/86).
- Åtgärd: Anpassa knapp, förhandsvisning och bekräftelse till om företaget är godkänt. Före godkännande ska det framgå om annonsen sparas eller väntar på publicering och om den publiceras automatiskt efter beslut.
- Klar när: Ingen vy lovar omedelbar publicering när annonsen fortfarande väntar på verifiering.
- Implementerat: Gemensamma verifieringsanpassade knappar, väntetexter och förhandsvisning i båda annonsvägarna. Bekräftelse i översikten utifrån faktisk serverstatus för den egna annonsen. Automatisk publicering efter godkännande förklaras med bevarad paus/stängning; lokala utkast skiljs från sparade väntande annonser. Okänd status framställs inte som publicerad. Se docs/F09.md.
- Verifierat 2026-11-18 i driftsatt dev `5a3431d`, Chromium vid 1280 och 375 px. Förhandsvisningen uppgav att företagsgodkännande krävs. Formuläret visade Spara inför publicering och saknade en direkt publiceringsknapp. Sparbesked och annonsöversikt visade samma väntande status som DevStaging. Tidigare rollbackprov täcker publicering vid godkännande och att pausade eller stängda annonser förblir dolda. 41 kontroller per körning. Båda fiktiva kontona, annonserna och bilderna är borttagna och efterkontrollerade i DevStaging. [PR #228](https://github.com/vilgotdidrikson/youth-job-mvp/pull/228)
- Tidigare verifierat: test:job-publication med verklig rendering, test:company-navigation, test:job-copy, test:job-drafts, test:job-workplaces samt produktionsbygge/TypeScript (51 routes) passerar. Riktad ESLint utan fel, tre befintliga img-varningar. Verkligt rollbackprov i DevStaging verifierar publiceringsspärr, egen verifiering nekad, dold väntande annons, automatisk publicering vid adminbeslut och fortsatt dold paus/stängning.
- Återstår inom kortet: —. Fysisk mobil och Safari följs upp i [L08](#l08).

<a id="f07"></a>
### F07 Bevara bilden i sparade annonsutkast
- Reserverad före verifieringsarbete 2026-11-18. Vilgot / Codex, `codex/f07-n03-f09-acceptance-20261118` från dev `5a3431d`. Samlad slutverifiering av de tre huvudpunkterna F07, N03 och F09 med fiktiva företagskonton i driftsatt dev. Test av bildbevarande, återupptagning och väntande publicering vid olika vybredder. Inga öppna PR:er vid start.

- Fortsättning 2026-11-08: [PR #180](https://github.com/vilgotdidrikson/youth-job-mvp/pull/180), `codex/n14-n15-drafts-20261108`, Vilgot / Codex. Versionsskydd för lokala bild-/textutkast, kopiering/publiceringsstädning och arbetsplatsredigering; konto-/jobbskydd för arbetsplatsval. Riktade regressioner, bygge och 35 riktiga DevStaging-kontroller passerar. Inloggad browseracceptans samt blockerad preferensfördjupning/teststädning återstår. Se [N14_N15_DRAFT_ACCEPTANCE.md](N14_N15_DRAFT_ACCEPTANCE.md) för faktisk evidens, PR/commit och begränsningar. Huvudstatus bevaras.

- [x] Klar
- Prioritet: P1
- Global ordning: 18
- Status: Klar
- Ansvarig: Codex
- Branch/PR: `codex/f07-n03-durable-job-drafts-20261020`, reserverad före kodarbete 2026-10-20, [PR #85](https://github.com/vilgotdidrikson/youth-job-mvp/pull/85).
- Åtgärd: Spara omslagsbilden och beskärningen tillsammans med resten av annonsutkastet. Använd inte en generell Utkast sparat-bekräftelse om någon del saknas; ange då exakt vad som återstår att spara.
- Klar när: Bild, text och praktiska uppgifter finns kvar när utkastet återöppnas efter omladdning.
- Implementerat: Bildens beskurna bytes, text och steg sparas atomärt i ett lokalt kontobundet IndexedDB-utkast; autosparning, uttrycklig sparning, tydliga fel och bakåtkompatibel återläsning. Kopiering/publicering använder ordnad sparning/rensning. Se docs/F07_N03.md.
- Verifierat 2026-11-18 i driftsatt dev `5a3431d`, Chromium vid 1280 och 375 px. Beskuren bild återlästes med samma SHA-256 efter omladdning och visades i utkastet. Titel, steg, båda adresserna och lön bevarades. Bilden i Storage matchade den beskurna bilden. Flikkonflikt bevarade den nyare lagrade revisionen. 41 kontroller per körning. Båda fiktiva kontona, annonserna och bilderna är borttagna och efterkontrollerade i DevStaging. [PR #228](https://github.com/vilgotdidrikson/youth-job-mvp/pull/228)
- Tidigare verifierat: test:job-drafts med IndexedDB-emulator och hookens faktiska callbacks, test:company-navigation (inklusive återupptagning), test:job-copy, test:job-workplaces och test:job-categories. Produktionsbygge/TypeScript (51 routes) och riktad ESLint passerar; en befintlig img-varning kvarstår.
- Återstår inom kortet: —. Fysisk mobil och Safari följs upp i [L08](#l08).

<a id="f13"></a>
### F13 Rätta status för väntande ansökningar

- [x] Klar
- Prioritet: P2
- Global ordning: 23
- Status: Klar
- Ansvarig: Max / Claude
- Branch/PR: `claude/f13-pending-applications-20261020`; reserverad före kodarbete 2026-10-20. Avsteg från global ordning enligt användarens avgränsning 2026-10-20 (inga GDPR- eller domänberoende punkter): N02 (återkallad delning av ansökningsunderlag), L05 (GDPR-åtkomstkontroller) och L06 (e-post kräver SMTP/domän) hoppas över. Ingen databasändring planerad.
- Åtgärd: Räkna väntande intresse konsekvent i Alla eller ge det en tydlig egen kategori. Visa Inte skickad ännu och vad som krävs för sändning. Ge annonslänk och korrekt knappstatus även innan CV är färdigt.
- Klar när: En synlig väntande ansökan motsäger inte räknaren eller texten om redan skickade ansökningar.
- Implementerat: Räknaren Alla omfattar varje visat kort, inklusive sparade intressen. Ny flik Inte skickade. Kortet för sparat intresse har företagsruta, status Inte skickad ännu, förklaring att intresset inte är skickat och skickas automatiskt när CV:t sparas så länge annonsen är öppen, länken Visa annons och knappen Gör klart CV:t (med jobbet förvalt). Om CV:t redan är klart visas Skicka ansökan för just det jobbet via befintliga prepareApplication. Pausade och stängda annonser visas som Tar inte emot ansökningar, utan CV-uppmaning. Annonssidan erbjuder inte längre Jag är intresserad igen vid sparat intresse. Logiken ligger i lib/application-overview.ts. Ingen migration. Se docs/F13.md.
- Verifierat: test:application-overview (räknare, kategori, texter, stängd annons, skickaknapp, tillgänglighet via simulerad klient och koppling) samt regressionerna test:application-supplement, test:application-disclosure, test:followup-batch, test:job-discovery, test:matching, test:recruitment, test:recruitment-review, test:profile-journey, test:job-edit och test:company-navigation passerar. TypeScript och produktionsbygge passerar. Riktad ESLint utan fel. Verifierat i driftsatt dev 2026-10-26 (Max / Claude): Playwright/Chromium mot https://youth-job-mvp-dev.vercel.app (DevStaging) med tillfälliga fiktiva QA-konton och QA-annonser (alla raderade efteråt, kontrollerat: 0 kvar), vid 375 och 1280 px, 22/22: ungdom utan CV med sparat intresse (öppen och pausad annons) ser Alla 2 och Inte skickade 2; öppen annons visar Inte skickad ännu, förklaring, Visa annons och Gör klart CV:t (länk med jobbet förvalt); pausad visar Tar inte emot ansökningar utan CV-uppmaning; inget kort säger Skickad; annonssidan erbjuder inte Jag är intresserad igen utan förklarar att intresset är sparat; inga sidfel.
- Återstår / blockerare: Titeln på en dold annons visas som Jobbannons (RLS). Skicka ansökan för ungdom med klart CV och sparat intresse provades inte i webbläsaren.

<a id="f14"></a>
### F14 Gör notiser och lässtatus användbara

- [x] Klar
- Prioritet: P2
- Global ordning: 24
- Status: Klar
- Ansvarig: Max / Claude
- Branch/PR: `claude/f14-notifications-20261021`; reserverad före kodarbete 2026-10-21. Avsteg från global ordning enligt användarens avgränsning (inga GDPR- eller domänberoende punkter): N23 (väntar på L12-gallring), F04 (redan införd i dev av Vilgot / Codex, kortet ej uppdaterat; tas inte över), L03 (pris/villkor blockerade via F06 samt e-post), N02, L05, L06 och L12–L14. Planerad migration: notisernas innehåll, länk till exakt matchning och en oläst meddelandenotis per samtal.
- Åtgärd: Skriv person eller företag och jobb i match- och meddelandenotiser. Öppna rätt konversation direkt. Återställ lässtatus och badges när motsvarande händelse är hanterad; skilj historiska händelser från kvarvarande uppgifter. Ge diskret CV-påminnelse för väntande intresse.
- Klar när: Notiser leder till rätt ärende och signalerar bara det som fortfarande behöver uppmärksamhet.
- Implementerat: Migration `20261021090000_f14_notification_context.sql`: `notifications.match_id` och ny trigger. Match- och meddelandenotiser namnger motparten och jobbet och öppnar exakt samtal (`/chats?match=`, `/chats?conversation=`). En matchning har högst en oläst meddelandenotis per mottagare. Statusnotisen anger företag, jobb och status. Kandidatintresset anger jobbet. Meddelandetext kopieras inte. Chatten markerar matchningens notiser som lästa när samtalet visas och sidan är synlig, och uppdaterar klockan och märket på Meddelanden. Notissidan delar upp Olästa och Tidigare, har Markera alla som lästa och typikoner. CV-påminnelsen anger antalet sparade intressen för öppna annonser, utan ny notis eller prick. Logiken ligger i lib/notifications.ts, lib/youth-activity.ts och lib/application-overview.ts. Ingen RLS-ändring. Se docs/F14.md.
- Verifierat: test:notifications. Triggern körd på isolerad Postgres (PGlite) med fiktiva data: namn, länkar, en oläst meddelandenotis, statustext, reservord, kaskad och idempotent migration. Regressionerna test:application-overview, test:company-navigation, test:job-discovery, test:matching, test:recruitment, test:recruitment-review, test:application-supplement, test:application-disclosure, test:followup-batch, test:profile-journey och test:job-edit passerar. TypeScript och produktionsbygge passerar. Riktad ESLint utan fel. Verifierat i driftsatt dev 2026-10-26 (Max / Claude): Playwright/Chromium mot https://youth-job-mvp-dev.vercel.app (DevStaging) med tillfälliga fiktiva QA-konton och QA-annonser (alla raderade efteråt, kontrollerat: 0 kvar), vid 375 och 1280 px, 15/15: meddelande- och matchnotiser namnger företag och jobb; klick på meddelandenotisen öppnar exakt samtal (`/chats?conversation=`) med meddelandet; notiserna markeras lästa i databasen och märket på Meddelanden försvinner; notislistan har inga olästa kvar; CV-påminnelsen för ungdom utan CV anger 1 sparat intresse (bara öppna annonser); inga sidfel.
- Verifierat i dev 2026-10-21 (efter merge #92): `test:notifications:staging` mot DevStaging med tillfälliga, fiktiva QA-konton (företag, ungdom, admin) som raderas efteråt; inga rester kvar. 21/21 kontroller passerar med verkliga triggrar, RLS och sessioner:
  - Kandidatintresset nämner jobbet.
  - Matchnotiserna namnger motparten och jobbet och länkar till exakt matchning.
  - Meddelandenotisen namnger avsändaren och jobbet och länkar till exakt samtal.
  - Avsändaren får ingen notis för eget meddelande, och två meddelanden ger en oläst notis.
  - Den verkliga `markMatchNotificationsRead` med ungdomens session släcker matchningens notiser och ändrar inte andras.
  - Ett nytt meddelande efter läsning ger en ny notis, och svaret namnger ungdomen.
  - Statusnotisen nämner företag, jobb och status.
  - Markera alla fungerar, och meddelandetext kopieras aldrig in i notiser.
  - Driftsatt dev (youth-job-mvp-dev.vercel.app) levererar nya notissidan och chattens läsmarkering.
- Återstår / blockerare: —

<a id="f10"></a>
### F10 Återanvänd redan sparade uppgifter

- [x] Klar
- Prioritet: P2
- Global ordning: 27
- Status: Klar
- Ansvarig: Max / Claude – företagsdelen (stad från företaget, överföring av angiven lön). Ungdomsdelen (CV-guiden) tas inte: överlappar N19 och väntar på profil-/GDPR-avstämning.
- Branch/PR: `claude/f10-f22-job-builder-fields-20261021`; reserverad före kodarbete 2026-10-21. Samlad leverans F10 (företagsdel) + F22 (annonsbyggaren): samma ålders- och lönefält. Avsteg från global ordning: F11 tas som egen leverans eftersom den ändrar AI-routen; N08, F12 och ungdomsdelen av F10 överlappar N19 (Codex, Pågår) och väntande profil-/GDPR-beslut. Ingen databasändring planerad.
- Åtgärd: Förifyll CV-guiden med erfarenhet, utbildning och språk från profilen. Förifyll annonsens stad från företaget och erbjud överföring av uttryckligt angiven lön till lönefälten. Alla förslag ska kunna rättas.
- Klar när: Användaren slipper skriva samma fakta två gånger och motstridiga värden blir synliga.
- Implementerat: Företagsdelen: en ny annons får ort från företagsprofilen när den når steg 3, med synlig förklaring. Redigerade och kopierade annonser, ifylld ort och tillagda arbetsplatser skrivs aldrig över. Sparad lönetext som anger belopp och enhet uttryckligen (till exempel 120–145 kr/tim, Från 130 kr/h eller 25 000 kr/mån) kan föras över till lönefälten med Fyll i lönefälten efter en förhandsvisning. Vag text lämnas orörd. Samma belopp visas som 130 kr/tim. Logiken ligger i lib/job-fields.ts. Ingen migration. Se docs/F10-F22.md.
- Verifierat: test:job-fields. Regressionerna test:job-copy, test:job-edit, test:job-drafts, test:job-publication, test:job-workplaces, test:job-categories, test:company-navigation, test:company-verification, test:application-overview och test:matching passerar. TypeScript och produktionsbygge passerar. Riktad ESLint utan fel. Inget webbtest har körts. Verifierat i driftsatt dev 2026-10-26 (Max / Claude): Playwright/Chromium mot https://youth-job-mvp-dev.vercel.app (DevStaging) med tillfälliga fiktiva QA-konton och QA-annonser (alla raderade efteråt, kontrollerat: 0 kvar), vid 375 och 1280 px (företagsdelen): ny annons får ort Stockholm från företagsprofilen med förklaringen; vid redigering skrivs orten inte över och förklaringen visas inte; sparad lönetext 130–150 kr/tim förs till lönefälten (130/150) med Fyll i lönefälten.
- Återstår / blockerare: Ungdomsdelen (förifylld CV-guide) är inte gjord: den överlappar N19 och väntar på profil-/GDPR-avstämning. Företagsdelen är verifierad i driftsatt dev.
- Granskat i driftsatt dev 2026-11-23 (Max / Claude): Företagsdelen godkänd igen i inloggad webb: ny annons får orten från företagsprofilen med förklaringen. Ungdomsdelen är fortfarande inte gjord, så kortet förblir För granskning. Se [granskningsprotokollet](REVIEW_F12_L07_L08_L17_DA04.md#inloggad-webbgranskning-2026-11-23-max--claude).

<a id="f12"></a>
### F12 Förbättra kompletteringsfrågornas innehåll

- Uppföljning 2026-12-07 · Design i Ansökningar. Status: För granskning. Vilgot / Codex, [`codex/f12-applications-design-20261207`](https://github.com/vilgotdidrikson/youth-job-mvp/compare/dev...codex/f12-applications-design-20261207). Ansökningskorten samlar Visa annons och Delat underlag. Kravpanelen visas i delningsvyn, där layout, uppdatering och rättelse också har förtydligats. För redan skickade ansökningar finns Stäng av AI-analys för den här ansökan under AI-analys i delningsvyn. Profilvalet gäller nya ansökningar.
- Verifierat i Chromium vid 360 och 1380 px med fiktiv data och simulerade tjänster: kortlänkar, frivillig fråga, kravpanelen med tangentbord, val av delade fakta, återkallad AI-analys för rätt ansökan och ingen horisontell skroll. Produktionsbygge med TypeScript, riktad ESLint, designtokens och regressioner för ansökningsöversikt, kompletteringar, kravhämtning, delning, återkallelse och tillgänglighet passerade. Inloggad verifiering mot driftsatt Supabase återstår.

- Fortsättning reserverad före kodarbete 2026-11-12: Vilgot / Claude, `claude/f12-n19-saved-answers-20261112`. Avgränsad leverans av beslutet 2026-10-20/2026-11-09: uttryckligt val efter kompletteringssvar (Ja, spara i min profil / Nej, bara för den här ansökan), granskning/rättelse före sparning samt översikt, ändring och borttagning i profilen. Sparade uppgifter läggs som valfri del i befintlig jobbprofil och följer befintlig versionskontroll, matchningsminimering och N19:s jobbspecifika delningsval; ingen generell företagsåtkomst, ingen tyst ändring av skickade ansökningar eller grund-CV. Migrationsfil skrivs i repot och införs i DevStaging av Vilgot. Aktuell dev `6179fb7` och öppna PR:er kontrollerade (endast äldre #40). Huvudkortets status och ägare bevaras.
- Leverans för granskning 2026-11-12, Vilgot / Claude, `claude/f12-n19-saved-answers-20261112`, kod `fbeced8`: val efter besvarat kompletteringssvar (Ja, spara i min profil / Nej, bara för den här ansökan, inget förvalt), granskning och rättelse före sparning, avsnittet Sparade svar i Din jobbprofil med Ändra/Ta bort, högst åtta svar. Tids- och startdatumsvar erbjuds inte. Sparad text ingår i matchningsunderlaget och är ett valbart tillägg i delningsförhandsvisningen; fråga och källa delas aldrig. Migration `20261112150000_f12_n19_saved_profile_answers.sql` infördes i DevStaging av Vilgot 2026-11-12; nio verkliga kontroller med tillfälligt fiktivt ungdomskonto passerade därefter (`test:live-saved-answers`, kontot raderat). [PR #210](https://github.com/vilgotdidrikson/youth-job-mvp/pull/210). Kört: 39 kontroller i lokal PostgreSQL (PGlite) mot repots funktionsdefinitioner, 36 kontroller av delade moduler med kontrollerad transport, elva regressioner, TypeScript, riktad ESLint och standardbygge. Inte gjort: inloggad webb/mobil, delningsval med QA-företag och verklig modellkörning; det ingår i [L17](#l17). Se `docs/F12_N19_SAVED_ANSWERS.md`. F12 låg då kvar på Pågår.

- [ ] Klar
- Prioritet: P2
- Global ordning: 29
- Status: För granskning
- Granskning 2026-12-02: Underkänd på dev när samma kompletteringssvar visades i både ansökningsunderlaget och matchningspanelen. Företagsvyn visar frågan och svaret i en sektion. Inloggat omprov på dev återstår.
- Ansvarig: Vilgot / Codex
- Branch/PR: [PR #192](https://github.com/vilgotdidrikson/youth-job-mvp/pull/192), `codex/f12-n24-n02-supplement-recovery-20261109`; [PR #198](https://github.com/vilgotdidrikson/youth-job-mvp/pull/198), `codex/f12-f20-d07-help-20261111`. Båda införda i dev.
- Åtgärd: Skilj språk och nivå från fri kravtext så att Svenska behövs för kundkontakt inte blir ett språknamn. Använd kända profilfakta och undvik att fråga igen om uppgifter som redan är tydliga. Behåll frågor frivilliga efter skickad ansökan.
- Klar när: Frågorna är grammatiskt riktiga, relevanta och kompletterar faktiskt saknat underlag.
- Beslut 2026-10-19 – kravinformation för ungdomen: Lägg till frivillig öppningsbar vy ”Se vad företaget söker” vid ansökan/kompletteringsfrågor. Visa relevanta bedömningsområden och konkreta avgörande jobbkrav, inte personens exakta AI-bedömning, poäng, procent, vikter eller interna trösklar. Förklara saknade uppgifter med neutrala jobbspecifika frågor; lova inte bättre matchning eller högre poäng. Undvik upprepning av kända svar. Låt ungdomen svara, rätta egna uppgifter eller avstå utan att blockera skickad ansökan/swipe. Fullständig specifikation: ”Ungdomens kravinformation och kompletteringar” i `docs/PROFIL_OCH_RELEVANS.md`.
- Tillkommande klart-kriterium: Verifiera rätt annons/kravområden, synliga avgörande krav, neutrala frågor utan poänglöften, inga upprepade kända svar och frivillig komplettering utan spärr. Den vanliga vyn visar inte individuella AI-omdömen/poäng; delningsförhandsvisning och L13:s tillgång/rättelse bevaras.
- Dokumentleverans: Vilgot / Codex, `codex/f12-criteria-insight-plan-20261019`. Endast plan/specifikation ändrade och genomlästa; ingen produktkod eller webbverifiering. Befintlig status och ansvar för implementation bevaras.

- Beslut 2026-10-20 – återanvändbara kompletteringssvar (F12/N19): Relevanta generella fakta i ungdomens svar på kompletteringsfrågor ska kunna stärka den egna jobbprofilen och återanvändas vid senare ansökningar. Matchningen ska använda aktuella godkända svar även när nästa fråga är annorlunda formulerad, så att samma sak inte behöver kompletteras varje gång. Behåll originalsvaret, frågans sammanhang och källa; tillskriv inte ungdomen nya egenskaper eller verifierad kompetens.
- Profilflöde – uttryckligt val efter svar: När ungdomen har svarat på en kompletteringsfråga ska de få frågan **Vill du spara det här svaret i din profil så att det kan återanvändas i framtida ansökningar?**, med tydliga val **Ja, spara i min profil** och **Nej, bara för den här ansökan**. Inget ja får vara förvalt; ett obesvarat val innebär ingen profilsparning. Ett nej eller avstående får inte stoppa att svaret skickas för den aktuella ansökan. Visa valet diskret i det befintliga svarsflödet, utan en onödig kedja av popuper. Låt ungdomen granska den uppgift som ska sparas, rätta den och senare ändra/ta bort den. Ett tidigare godkännande av en annan uppgift ersätter inte detta val för ett nytt svar; samma redan sparade och oförändrade profilfakta behöver däremot inte godkännas om vid varje senare ansökan. Skilj generella profilfakta från svar som bara gäller ett visst jobb; ett visst startdatum eller vissa arbetstider ska inte behandlas som permanenta utan aktualitetskontroll.
- Delning och versioner: Att ett svar stärker den egna profilen innebär inte generell företagsåtkomst eller automatisk delning till andra företag. Följ N19:s jobbspecifika delning och förhandsvisning. Uppdatera inte tyst redan skickade ansökningsunderlag eller grund-CV:t. Den ursprungliga ansökans svar och källsammanhang ska fortsatt kunna skiljas från en senare rättad profiluppgift.
- Verifiering för återanvändning: Svara i ansökan A och kontrollera att godkänd generell fakta kan användas i ansökan B utan samma följdfråga, även med synonym formulering. Verifiera att Ja sparar först efter granskning, att Nej/obesvarat val inte sparar i profilen men låter den aktuella ansökans svar skickas, och att valet inte är förvalt. Testa rättelse/borttagning, motstridiga uppgifter, ändrad tillgänglighet, jobbspecifika svar, avstådd profilsparning och att ett annat företag inte får ospecificerad åtkomst till svar från A. Svar eller avstående får inte blockera ansökan.
- Implementation av denna profilåteranvändning samordnas med den pausade profil-/AI-utvecklingen och pågående GDPR-/databeslut. Detta tillägg är ett beslutat produktkrav, inte en uppgift om genomförd funktion eller verifiering. Befintlig status och implementationsägare bevaras.
- Dokumenttillägg 2026-10-20: `codex/f12-n19-reusable-followup-answers-20261020`, [PR #90](https://github.com/vilgotdidrikson/youth-job-mvp/pull/90). Krav och acceptanstest genomlästa; endast dokumentation ändrad, ingen funktion byggd eller aktiverad.
- Implementerat: Begripliga automatiska språkfrågor med bevarad historik/företagstext samt annons-/kontobunden kravinformation med timeout, återförsök och explicit uppdatering efter nätverksfel. Frågorna är fortsatt frivilliga.
- Verifierat: PR #192: faktiska service-/SDK-/komponentfunktioner med simulerad transport, regressioner och bygge. PR #198: reproducerat laddningsfel, 15 modell-/SDK-prov och komponentcallbacks, regressioner och bygge; båda leveranserna mergade i dev. Se `docs/F12_N24_N02_SUPPLEMENT_RECOVERY.md` och `docs/F12_F20_D07_HELP.md`.
- Återstår / blockerare: Bredare godkänd profilåteranvändning mellan ansökningar enligt N19, kontroller mot upprepade kända fakta samt full inloggad webb-/mobilacceptans. Detta var kvar vid den tidigare delleveransen.
- För granskning 2026-11-22: Godkända sparade svar om B-körkort och truckkort kan fylla kända krav i en senare ansökan. Synonymer ger ingen dubbel fråga, motstridiga uppgifter blir okända och äldre arbetstider används inte som aktuell tillgänglighet. Lokal matchning, delning och frivilliga kompletteringar verifierade. Webbacceptans och verklig modellkörning redovisas i L17. Se `docs/REVIEW_F12_L07_L08_L17_DA04.md`.

<a id="f11"></a>
### F11 Visa vad AI överför till annonsfälten

- [x] Klar
- Prioritet: P2
- Global ordning: 30
- Status: Klar
- Ansvarig: Max / Claude
- Branch/PR: `claude/f11-ai-job-fields-20261021`; reserverad före kodarbete 2026-10-21. Bygger på `claude/f10-f22-job-builder-fields-20261021` (återanvänder lönetolkning och fältregler i lib/job-fields.ts) och ska granskas och mergas efter den. Planerat: uttryckliga ålders- och löneuppgifter förs till fälten eller markeras för granskning, en sammanfattning av AI:s ändringar, AI-krav som arbetsgivaren inte angett blir förslag, och en vald anställningsform skrivs aldrig över. Ingen databasändring planerad.
- Åtgärd: Överför uttryckliga ålders- och löneuppgifter till rätt fält eller markera att de behöver granskas. Sammanfatta AI:s ändringar och skilj arbetsform från absoluta krav; gör inte automatiskt varje önskemål till ett måste.
- Klar när: Företaget kan se vilka fakta som används i text och matchning innan publicering.
- Implementerat: Uttrycklig ålder och lön läses enbart ur arbetsgivarens egen text, aldrig ur AI-texten, och förs till tomma fält. Ifyllda fält och kopierad lön skrivs aldrig över. Oklara uppgifter och avvikelser markeras som Behöver granskas. Bara krav som arbetsgivaren angett blir absoluta matchkrav; övriga AI-krav blir förslag med Lägg till som krav, som läggs till både i annonsen och i matchningen. En vald anställningsform skrivs aldrig över, och utan AI sätts inte längre Deltid. Prompten skiljer arbetsform och arbetstider från absoluta krav och behandlar inte önskemål som krav. Panelen Granska AI-förslaget före publicering delar upp ändringarna i annonsen (syns för sökande), överförda fält, matchningen (internt), föreslagna krav och sådant som behöver granskas. Logiken ligger i lib/job-ai-review.ts. Ingen migration och inga nya AI-anrop. Se docs/F11.md.
- Verifierat: test:job-ai-review, som kör den verkliga apply-funktionen och routens normalizeResult och fallback. Regressionerna test:job-fields, test:job-categories, test:job-copy, test:job-edit, test:job-drafts, test:job-publication, test:job-workplaces, test:company-navigation, test:matching och test:matching-fairness passerar. TypeScript och produktionsbygge passerar. Riktad ESLint utan fel. test:openai-migration misslyckas redan i dev på lib/application-analysis-worker.ts (senast ändrad i F26/N19 #82); generate-routen uppfyller testets krav. Verifierat i driftsatt dev 2026-10-26 (Max / Claude): Playwright/Chromium mot https://youth-job-mvp-dev.vercel.app (DevStaging) med tillfälliga fiktiva QA-konton och QA-annonser (alla raderade efteråt, kontrollerat: 0 kvar), vid 375 och 1280 px, ett riktigt AI-anrop: panelen Granska AI-förslaget före publicering delar upp I annonsen, Överfört till fälten från er egen text (ålder 16–19, lön 135 kr/tim) och I matchningen; åldersfälten fylldes; vald anställningsform (Heltid) behölls; meriterande butikserfarenhet blev inget krav; inga sidfel. Iakttagelse: arbetsgivarens ”Du måste kunna jobba helger” blev en frivillig kompletteringsfråga, inte ett matchkrav, i linje med att prompten skiljer arbetstider från absoluta krav; värt ett produktbeslut.
- Återstår / blockerare: Faktaläsningen täcker vanliga svenska formuleringar; andra skrivsätt förs inte över.

<a id="f22"></a>
### F22 Validera inmatning nära fälten

- [x] Klar
- Prioritet: P2
- Global ordning: 31
- Status: Klar
- Ansvarig: Max / Claude – annonsbyggaren (lön, ålder, svenska fältfel). Datumhjälpen ligger i ungdomens onboarding/profil (F15/F18/N19) och rekryteringspanelen (L04) och samordnas separat.
- Branch/PR: `claude/f10-f22-job-builder-fields-20261021`; reserverad före kodarbete 2026-10-21. Samlad leverans F10 (företagsdel) + F22 (annonsbyggaren): samma ålders- och lönefält. Avsteg från global ordning: F11 tas som egen leverans eftersom den ändrar AI-routen; N08, F12 och ungdomsdelen av F10 överlappar N19 (Codex, Pågår) och väntande profil-/GDPR-beslut. Ingen databasändring planerad.
- Åtgärd: Hindra omvända löneintervall och orimliga åldersspann innan förhandsvisning och sparande. Ge begripliga svenska feltexter där appen styr dem och tydlig datumhjälp utan att förutsätta webbläsarens lokala format.
- Klar när: Fel kan rättas vid rätt fält utan att en missvisande annons visas.
- Implementerat: Annonsbyggaren: ålder 13–30 år och lön i hela kronor kontrolleras, liksom omvända intervall och orimlig tim- eller månadslön. Svenska fel visas vid fältet med aria-invalid och role=alert. Förhandsvisa, nästa steg, publicering och sparade ändringar stoppas, och formuläret går till fältet med felet. Åldersfälten använder appens text i stället för webbläsarens felbubbla. Logiken ligger i lib/job-fields.ts. Ingen migration. Se docs/F10-F22.md.
- Verifierat: test:job-fields. Regressionerna test:job-copy, test:job-edit, test:job-drafts, test:job-publication, test:job-workplaces, test:job-categories, test:company-navigation, test:company-verification, test:application-overview och test:matching passerar. TypeScript och produktionsbygge passerar. Riktad ESLint utan fel. Inget webbtest har körts. Verifierat i driftsatt dev 2026-10-26 (Max / Claude): Playwright/Chromium mot https://youth-job-mvp-dev.vercel.app (DevStaging) med tillfälliga fiktiva QA-konton och QA-annonser (alla raderade efteråt, kontrollerat: 0 kvar), vid 375 och 1280 px, annonsbyggaren: ålder under 13 och omvänt åldersspann stoppas vid fältet med svensk text, aria-invalid och fokus på fältet; omvänd lön stoppar förhandsvisningen; för hög timlön (2 500 kr) stoppas; fel annons publiceras inte; korrekt annons publiceras med ålder 16–20. Iakttagelse: en orimligt låg lön (5 kr/tim) godtas och publicerades i provet (raderad direkt); reglerna har bara en övre gräns.
- Återstår / blockerare: Datumhjälpen är inte gjord (datumfälten ägs av F15/F18/N19 och L04). Besluta om en nedre lönegräns. Annonsbyggarens del är verifierad i driftsatt dev.
- Granskat i driftsatt dev 2026-11-23 (Max / Claude): I inloggad annonsbyggare vid 375 px ger omvänd ålder och omvänd lön svensk feltext vid fältet, fältet markeras, förhandsvisningen öppnas inte och felet försvinner när värdet rättas. Ogiltigt organisationsnummer ger svensk feltext. Datumhjälpen och beslutet om nedre lönegräns återstår, så kortet förblir För granskning. Se [granskningsprotokollet](REVIEW_F12_L07_L08_L17_DA04.md#inloggad-webbgranskning-2026-11-23-max--claude).

<a id="f20"></a>
### F20 Gör integritet villkor och hjälp lätta att nå
- För granskning 2026-11-22: Tydligare text om vem som hanterar ansökan, återkallelse, lagring, kontakt och granskat utdrag. Frivilligt AI-val testat lokalt. Granskningsunderlag för saktext och villkor i docs/F12_F20_D07_HELP.md; fastställelse enligt L14/L15 krävs före skarp publicering.
- Beslut 2026-11-22: Arbetssökande väljer frivilligt med en tom kryssruta om framtida ansökningar får AI-bedömas. Ansökan kan skickas direkt utan AI-val, som kan återkallas i profilinställningarna. I lokal kod spärras automatiska, manuella och kompletterande AI-anrop utan aktivt samtycke för ansökan. Slutlig ansvarsfördelning, villkor, verifierad lagring samt katalogkontroll i DevStaging återstår.
- Tillägg 2026-12-02 (William, godkänt av Vilgot): AI-valet görs vid kontoskapandet i stället för vid varje ansökan, med neutral information om att det kan underlätta arbetsgivarens rekrytering. Rutan är tom som standard och valet kan ändras under Profil > Inställningar. Valet sparas i användarens metadata (`application_ai_consent`) utan schemaändring och fylls i som ansökans befintliga AI-samtycke när ansökan skickas. William / Claude, `claude/ai-val-vid-konto`. Samordnad med #254 i dev; servern kontrollerar kontovalet. Export- och webbläsaracceptans återstår.
- Fortsättning för granskning 2026-11-17: [PR #223](https://github.com/vilgotdidrikson/youth-job-mvp/pull/223), `codex/l16-email-case-intake-20261117`. Tre delar byggda: manuellt mejlintag utan konto med fryst idempotent återhämtning; skyddad mejlkö/kontakt och ursprunglig mottagningstid för befintliga datum; registrering av redan externt skickat svar med explicit bekräftelse och faktisk sändningstid. Ingen brevlåda/automatisk mejlsändning eller kontokoppling via adress. 233 lokala API-/modell-/komponentkontroller (57/100/76), 125 lokala PostgreSQL-prov och utökat återställt DevStaging-SQL-prov passerar. CLI-migration `20261117182648_privacy_case_email_intake.sql` införd enbart i DevStaging; grants/invoker/search_path verifierade, inga QA-rester/konfigurerade handläggare och oförändrade säkerhetsråd. Färsk katalog före/efter granskar exakt tre privata fält; 92 relationer/fyra buckets och 33 inventeringskontroller passerar. Befintlig Auth/MFA (114), insamling (122), exportpolicy (232), TypeScript, riktad ESLint, tokens och standardbygge passerar. Positiv inloggad webb/mobil/fysisk MFA, verkliga handläggare, identitetsprövning, bilagor/incidenter/fristanpassning/bakgrundspåminnelser/gallring återstår. Se `docs/L16_L13_F20_PRIVACY_CASES.md` och `docs/L13_EXPORT_INVENTORY.md`; huvudkortens statusar/ägare bevaras, inget helt kort markeras Klar.
- Fortsättning reserverad före kodarbete 2026-11-17: Vilgot / Codex, `codex/l16-email-case-intake-20261117`. Tre delar i befintlig L16-handläggning: manuellt mejlintag utan konto; skyddad kontakt/källavgränsning med ursprunglig mottagningstid och befintliga frister; registrering av redan externt skickat svar med explicit bekräftelse och verklig sändningstid. Inga mejl hämtas/skickas automatiskt, konton kopplas inte genom mejladressen och inga riktiga behörigheter tilldelas. Ny metadata-/exportinventering för avgränsade privata fält. Aktuell dev och öppna PR:er kontrollerade (inga öppna); huvudkortens ägare/statusar och tidigare reservationer bevaras.
- Fortsättning för granskning 2026-11-17, [PR #222](https://github.com/vilgotdidrikson/youth-job-mvp/pull/222), Vilgot / Codex: planerad/genomförd intern uppföljning med separat auditdatum, versionskontroll och säkra återförsök; interna händelser undantas från ägarens projektion/historik; serverköer för passerad svarsfrist respektive uppföljning. Svarsfrist/status/första publika återkoppling ändras inte. 194 lokala route-/klient-/komponentkontroller, 99 lokala PostgreSQL-prov, återställt DevStaging-SQL-prov, 33 inventeringskontroller, sessions-/exportregressioner, TypeScript, riktad lint, designtokens och standardbygge passerar. Migration införd endast i DevStaging, inga nya verkliga behörigheter eller testrester. Ny metadata stämmer med 92 relationer/fyra buckets; auditfält och två redan befintliga Auth-kolumner är explicit granskade i tillägg utan omskrivning av gamla kataloger. Chromium nekades start; positiv browser/mobil/fysisk MFA kvarstår. Se `docs/L16_L13_F20_PRIVACY_CASES.md`; huvudkortens status bevaras.
- Fortsättning reserverad före kodarbete 2026-11-17: Vilgot / Codex, `codex/l16-case-review-planning-20261117`. Tre delar i L16: planera nästa interna uppföljning inom 30 dygn, registrera genomförd uppföljning utan publikt svar samt serverköer för passerad svarsfrist/uppföljning. Revisions-/sessionsbundet och spårbart uppföljningsdatum i befintlig händelselogg; interna händelser hålls utanför ägarens historik. Externa svarsfrister, verkliga handläggare, mejlutskick och produktion ändras inte. Färsk DevStaging-inventering krävs för auditfältet. Aktuell dev och öppna PR:er kontrollerade (inga öppna); huvudkortens status/ägare bevaras.
- Fortsättning för granskning 2026-11-17, [PR #221](https://github.com/vilgotdidrikson/youth-job-mvp/pull/221), Vilgot / Codex: serverfiltrerad handläggarkö med bibehållet filter över sidor och korrekt urval efter åtgärd; exakt konto-/sessionsbundet ärendeuppslag även utanför första sidan; internt femarbetsdagarsmål och första publika återkoppling från hela händelsehistoriken. 167 lokala route-/klient-/komponentkontroller, 79 lokala PostgreSQL-prov, återställt DevStaging-SQL-prov, sessions-/nyautentiseringsregressioner, TypeScript, riktad lint, designtokens och standardbygge passerar. Migrationen är införd enbart i DevStaging; två nya servicebegränsade läsfunktioner och härledd projektion, inga nya tabeller/kolumner/grants till klientroller. Noll QA-rester och noll verkliga handläggare; säkerhetsrådgivarens befintliga nivåer/antal oförändrade. Inloggad browser/mobil/fysisk MFA och bakgrundspåminnelser kvarstår. Se `docs/L16_L13_F20_PRIVACY_CASES.md`; huvudkortens status bevaras.
- Fortsättning reserverad före kodarbete 2026-11-17: Vilgot / Codex, `codex/l16-l13-case-queue-20261117`. Tre delar: serverfiltrerad handläggarkö (L16), behörigt exakt ärendeuppslag för ägare/handläggare (L13/F20) och internt femarbetsdagarsmål för första återkoppling (L16). Återanvänd befintliga ärenden/händelser och ny lösenords-/TOTP-verifiering; inga nya tabeller, datakällor, handläggarbehörigheter, mejl eller ändrade externa frister. Aktuell dev och öppna PR:er kontrollerade (inga öppna). Tidigare ägare/statusar bevaras; N23 inväntar aktiveringsklar gallring, N19/N20 dataskyddsavstämning och L02/L03 verklig leverans respektive fakturabeslut.
- Fortsättning för granskning 2026-11-17, [PR #220](https://github.com/vilgotdidrikson/youth-job-mvp/pull/220), Vilgot / Codex: L13 låser upp en definitivt nekad begäran för rättelse; osäkert resultat behåller samma ID/innehåll och kräver återläsning. L16 bevarar oskickade handläggarsvar i kontobundet minne vid tillfälliga fel/statusläsning, men tömmer vid nekad åtkomst, manuell tömning eller fem minuter. F20 verifierar exakt ärende/händelse/åtgärd/text innan sparbesked; servern skiljer avvisad skrivning från okänt resultat efter dispatch. 122 lokala route-/klient-/komponentkontroller samt sessions-/nyautentiseringsregressioner, TypeScript, riktad lint, designtokens och standardproduktionsbygge passerar. Chromium nekades start av miljön; ingen positiv browser-/mobil-/fysisk MFA-acceptans påstås. Inga schema- eller behörighetsändringar. Se `docs/L16_L13_F20_PRIVACY_CASES.md`. Huvudkortets status bevaras.
- Fortsättning reserverad före kodarbete 2026-11-17: Vilgot / Codex, `codex/l13-l16-f20-case-recovery-20261117`. Tre avgränsade förbättringar: L13 rätta nekad begäran utan låst formulär; L16 bevara oskickat handläggarsvar vid tillfälliga fel med fortsatt tömning vid åtkomstförlust/tidsgräns; F20 verifiera att sparbekräftelse gäller rätt ärende/händelse. Aktuell dev och öppna PR:er kontrollerade (inga öppna). Inga schema-, behörighets- eller mejländringar; huvudkortens status bevaras.

- Fortsättning för granskning 2026-11-12: [PR #204](https://github.com/vilgotdidrikson/youth-job-mvp/pull/204), `codex/l16-l13-f20-case-followup-20261112`, Vilgot / Codex. L16: befintliga svars-/uppföljningsdatum och passerade frister i adminkön, sortering av inlästa öppna ärenden med tydlig sidbegränsning. L13: revisions-/konto-/sessionsbunden äldre historik samt bevarad komplettering vid statusläsning/sidbyte; bekräftad händelse tömmer utkastet. F20: statusanpassat nästa steg, svarsdatum och kontakt-/mejlbesked. 88 lokala API-/klient-/komponentkontroller, 54 lokala PostgreSQL-kontroller, verkligt återställt DevStaging-SQL-prov, sessions-/nyautentiserings-/inventeringsregressioner, riktad lint, TypeScript, designtokens och standardbygge passerar. Migrationen ändrar endast skyddade funktioner, inga tabeller/kolumner/buckets; inga verkliga handläggare eller QA-rester finns kvar. Positiv inloggad browser-/mobil-/fysisk MFA-acceptans kvarstår; previewmiljön stoppades av inkompatibel startflagga. Påminnelser, fristanpassning, femdagarsmål, mejl, incidenter och faktisk gallring är fortsatt öppna. Se `docs/L16_L13_F20_PRIVACY_CASES.md`. Hela kortets status bevaras.


- Fortsättning reserverad före kodarbete 2026-11-12: Vilgot / Codex, `codex/l16-l13-f20-case-followup-20261112`. L16: svarsfrist och uppföljningsbehov i skyddad adminkö. L13: sidvis äldre egen ärendehistorik och bevarad komplettering vid statusläsning. F20: tydlig ärendestatus, svarsdatum och nästa steg. Befintliga behörigheter/nyautentisering bevaras; inga nya handläggare, mejlutskick eller juridiska sluttexter. Aktuell dev och öppna PR:er kontrollerade; huvudkortens status och övriga reservationer bevaras.


- Leverans 2026-11-12, `codex/l16-l13-f20-privacy-cases-20261112`, Vilgot / Codex: egna personuppgiftsbegäranden med status/svar/komplettering (L13), separat handläggarbehörighet och ny lösenords-/TOTP-kontroll för ärendekö/övertagande/svar/avslut (L16), hjälp-/kontoingångar och kontaktfallback utan konto (F20). Tre privata tabeller och två namngivna migrationer införda i DevStaging; färsk inventering 92 relationer/fyra buckets. 54 lokala modell-/route-/komponentkontroller, 40 lokala PostgreSQL-kontroller och faktiskt återställt DevStaging-SQL-prov passerar; inga QA-rester eller verkliga handläggarbehörigheter kvar. Browserstart stoppades av testmiljön och räknas inte som godkänd acceptans. Nya begäranden nekas tills en kvalificerad handläggare är konfigurerad. Bilagor, mejlintag, påminnelser, incidenter och automatisk ärendegallring återstår. Se `docs/L16_L13_F20_PRIVACY_CASES.md`. Huvudkortet förblir Pågår; inget generellt export-/rättighetsärende blir automatiskt färdigt genom intake.

- Komplettering 2026-11-09 efter dokumentgenomgång: Arbetsutkast v0.1 har nu skapats separat för (1) integritetsinformation för ungdomar och företagskontakter, `MatchnWork_integritetsinformation_v01.docx`, och (2) företagets ifyllbara rekryteringsinformation, `MatchnWork_rekryteringsinformation_mall_v01.docx`. Dokumenten bygger på behandlingsförteckningen och senaste besluten om återkallad ansökan/omedelbart chattskrivskydd, oavsiktligt känsligt innehåll och lanseringslistans begränsade ändamål. Ansvariga, exakt artikel 26-gräns, rättsliga grunder per behandling, minderårigflöde, leverantörer/överföringar, cookies och vissa bevarandefrister är markerade för färdigställande. Företaget måste fylla i sin faktiska hantering; mallen är information, inte ett separat signeringsavtal. Korta kontexttexter vid AI/ansökan samt slutlig publicering och införande återstår. Kontroll: saktext jämförd med beslut och primärkällor, båda Word-dokumenten renderade och samtliga tio sidor visuellt granskade. Ingen produktkod eller funktionstest har ingått; dokumentutkast betyder inte juridiskt godkänt eller driftsatt.

- Samordnat tillägg 2026-11-09: Slutlig saktext och avtalsaccept samordnas med L15. Visa ansvariga, ändamål/grunder, mottagare, leverantörer/länder, frister, rättigheter och kontakt på rätt plats. Före ansökan visas mottagande arbetsgivare, dess rekryteringsinformation och det väsentliga innehållet i artikel 26-arrangemanget. Särskilj information, avtalsaccept och specifika frivilliga samtycken; en generell GDPR-ruta ska inte godkänna all delning/AI. Beskriv faktisk drift utan obestyrkta löften om anonymisering, EU-exklusiv behandling eller absolut kopieringsskydd.

- [ ] Klar
- Prioritet: P2
- Global ordning: 33
- Status: Pågår
- Granskning 2026-12-02: Granskad inom levererad omfattning. Slutlig saktext följs fortsatt under L14 och L15.
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/f12-f20-d07-help-20261111`, [PR #198](https://github.com/vilgotdidrikson/youth-job-mvp/pull/198); informationsutkast enligt kortets dokumentläge 2026-11-09.
- Åtgärd: Lägg tydliga ingångar till befintlig integritetsinformation, AI-användning, villkor och kontakt på publika sidor och vid registrering samt konsekvent i båda rollerna. Förklara hur CV och profil används.
- Klar när: Relevant information och hjälp är åtkomliga där användaren fattar beslut; den nödvändiga saktexten är genomgången.
- Tillägg 2026-10-18: Förklara skillnaden mellan egen jobbprofil, jobbspecifikt delat ansökningsunderlag och uppgifter som används i matchningen. Förklara självuppgivna exempel, eventuell sekundär procent/täckningsgrad och kontaktuppgifter i uppladdade CV. Samordna med N19:s förhandsvisning; generell företagsåtkomst till profil får inte utlovas.
- Tillägg 2026-10-19: Inställningar → Integritet och personuppgifter samlar automatisk export, rättelse, säker kontoradering och kontaktväg enligt L13. Rättighetsinformation och kontakt ska även kunna nås utan inloggning. Leverantörsuppgifter och AI-lagring ska bygga på verifieringen i L14, inte antaganden om kontonamn eller EU-region.
- Tillägg från designaudit 2026-10-25 (DA-08, DA-09 i `docs/DESIGN_AUDIT_2026-10-22_1.md`): en gemensam marknadssidfot med länk till Integritet på alla publika sidor och en rad under skapa konto-knappen; `/privacy` visar marknadsnavigering för utloggade och profillänk bara med session. Notisen om juridisk granskning tas bort med den slutliga policyn (L10/L14).
- Implementerat: Publik `/help` och gemensamma hjälp-/integritetsingångar från marknadssidor, registrering/inloggning, integritetsvy och kontoinställningar. Hjälp finns även i autentiseringens laddningsvy före JavaScript. Informationsutkast finns; slutlig saktext är inte fastställd.
- Verifierat: PR #198: regressioner, TypeScript, riktad lint, designtokens och bygge; verklig lokal produktions-HTML för `/help`, `/privacy`, `/signup` och `/login`. Mergad i dev och hjälpsidan kontrollerad efter publicering. Se `docs/F12_F20_D07_HELP.md`.
- Återstår / blockerare: Slutlig juridisk information/villkor och ansvarstexter enligt L15/L14, information före AI/ansökan samt sammanhängande inloggad webb-/mobilacceptans. Tekniska hjälpingångar är införda; hela kortet är fortsatt Pågår.

<a id="f23"></a>
### F23 Ge val och dialoger korrekt tillgänglighet

- [x] Klar
- Prioritet: P2
- Global ordning: 34
- Status: Klar
- Ansvarig: Max / Claude
- Branch/PR: `claude/f23-accessibility-20261022`; reserverad före kodarbete 2026-10-22. Avsteg från global ordning enligt användarens avgränsning (inga GDPR- eller domänberoende punkter): samma överhoppade punkter som F14, därtill N08 (överlappar pågående N19 för CV-skapandevägar och pausat CV-/profilarbete), F12 (profilåteranvändning inväntar GDPR-avstämning) och F20 (integritet). Ingen databasändring planerad. Fortsatt 2026-11-13 på branch `Max` (Max / Claude) för stegknapparna och webbtest av adminfilter och videoflikar.
- Åtgärd: Använd radioval för ett enda rollval och korrekt semantik för flikar och flervalsknappar. Ge tydliga namn, synligt fokus, tangentbordsstyrning och konsekvent fokus vid öppning och stängning av dialoger.
- Klar när: Rollval, filter och dialoger går att förstå och använda med tangentbord och hjälpmedel.
- Implementerat: Rollvalet vid registrering är nativa radioknappar i fältgruppen ”Jag är...” med oförändrat utseende och synlig fokusram. Ny återanvändbar `TabList` (`components/tab-list.tsx`) med tangentbordslogik i `lib/tab-keyboard.ts` (piltangenter, Home/End, en tabbstopp, inaktiverade flikar hoppas över) och flikpaneler märkta med vald flik. Används för ungdomens och företagets profilflikar, ansökningarnas flikar, företagets Mina annonser/Ny annons (fortsatt URL-styrt), företagets ansökningsfilter, adminfiltret för rekryteringar och videosidans Spela in/Välj video. Kartans och förhandsvisningens vyväxlare samt flervalschips (annonsbyggaren, CV-hubben, matchprofil, tillgänglighet) är namngivna grupper; anställningsformens fristående label ersatt. `ModalDialog` återför fokus till öppnande kontroll när dialogen avmonteras. Global fokusram med nollspecificitet för ytor utan egen. Ingen databasändring.
- Verifierat: TypeScript, riktad ESLint (inga nya varningar), produktionsbygge med webpack och 24 offline-testsviter passerar; `test:video-retirement` uppdaterad för nya moduler. Nytt `test:accessibility` testar tangentlogik, faktisk TabList och faktisk ModalDialog-fokusåtergång samt panel-/gruppmärkning; mutationskontroll bekräftar att testet fallerar utan fokusåtergång respektive tabbstoppsreserv. Tangentbordstest i Chromium mot lokalt produktionsbygge kopplat till DevStaging med tillfälliga fiktiva QA-konton (raderade efteråt): registreringens radioval, ungdomens profilflikar inklusive dialog som öppnas med Enter och stängs med Escape med fokus tillbaka, ansökningsflikar, företagets annonsflikar med URL-byte samt företagsprofilens flikar – 49/49 kontroller godkända, inga API-anrop. Verifierat i driftsatt dev 2026-10-26 (Max / Claude): Playwright/Chromium mot https://youth-job-mvp-dev.vercel.app (DevStaging) med tillfälliga fiktiva QA-konton och QA-annonser (alla raderade efteråt, kontrollerat: 0 kvar), vid 375 och 1280 px, 10/10 med tangentbord: rollvalet är en radiogrupp ”Jag är...” där piltangent byter roll och fokus syns; ansökningarnas flikar har ett tabbstopp och piltangenter/Home/End som väljer flik, panelen är märkt med vald flik; företagsdialogen öppnas med fokus inuti och Escape återför fokus till Om företaget.
- Reproducerat 2026-11-13 (driftsatt dev, Chromium, fiktivt QA-företag): annonsbyggarens stegknappar hade vid 375px bara namnen ”1”, ”2” och ”3” eftersom stegnamnen hade `display:none`; ett klart steg hette ”✓”. Adminsidan Rekryteringsuppföljning scrollade i sidled vid 375px (rubriken är ett långt ord) och filterknapparna saknade inre luft.
- Implementerat 2026-11-13 (lokalt, ej infört i dev): Stegknapparna (`app/company/page.tsx`) har siffran/bocken dold för hjälpmedel och skärmläsartexten ”Steg n:” före namnet samt ”(klart)” för avklarade steg; på mobil döljs namn och beskrivning bara visuellt (`app/globals.css`), så knappen heter t.ex. ”Steg 1: Jobbet Roll och arbetsuppgifter”. Utseendet är oförändrat. Adminrubriken (`AdminShell`, alla adminsidor) bryts och avstavas på mobil i `--text-xl`, och adminfiltrets knappar har 44px tryckyta och inre luft (`components/recruitment.module.css`). `test:accessibility` kontrollerar nu stegknapparnas namn och pekar ansökningsflikarna till `components/company-job-candidates.tsx`, dit N25 flyttade dem (testet fallerade därför redan i dev).
- Verifierat 2026-11-13: Adminfiltret och videosidans flikar i driftsatt dev (Chromium, tillfälliga fiktiva QA-konton i DevStaging, varav ett med tillfälligt adminmedlemskap som togs bort före raderingen), 375 och 1280px: ett tabbstopp, piltangent, Home och End väljer flik, panelen är märkt med vald flik och fokus syns (videosidan 2 flikar ”Välj videosätt”, adminfiltret 3 flikar ”Visa rekryteringar”). Samma körning reproducerade stegknapparnas namn och adminsidans sidscroll. Lokalt produktionsbygge kopplat till DevStaging: 44/44, stegknapparna heter ”Steg 1: Jobbet …”, ”Steg 2: Matchning …”, ”Steg 3: Detaljer …” i båda bredderna, ”Steg 1: Jobbet … (klart)” efter Fortsätt, stegnamnen är visuellt dolda vid 375 och synliga vid 1280, ingen sidscroll i annonsbyggaren, på videosidan eller adminsidan. TypeScript, ESLint för företagssidan (bara befintlig `<img>`-varning), `test:accessibility` (med mutationskontroll: fallerar utan dold siffra respektive med `display:none`), `test:company-navigation`, `check:design-tokens` och produktionsbygge. Alla QA-konton, annonser, matcher och adminmedlemskap raderade (kontrollerat: 0 kvar).
- Återstår / blockerare: Införas i dev och kontrolleras i driftsatt dev för stegknapparna och adminrubriken. Test med verklig skärmläsare (VoiceOver/NVDA) och fysisk mobil återstår.
- Granskat i driftsatt dev 2026-11-23 (Max / Claude): Radioknappar för rollval i `/signup`; kopierings- och filterdialogerna tar fokus vid öppning, Escape återför fokus, Tab och Shift+Tab stannar i filterdialogen (bortsett från den inbyggda modalens steg till webbläsaren) och fokus är synligt. Stegknapparna och adminrubriken är införda i dev. Skärmläsare och fysisk mobil återstår, så kortet förblir För granskning. Se [granskningsprotokollet](REVIEW_F12_L07_L08_L17_DA04.md#inloggad-webbgranskning-2026-11-23-max--claude).

<a id="f15"></a>
### F15 Förenkla ungdomens första steg

- [ ] Klar
- Prioritet: P2
- Global ordning: 35
- Status: För granskning
- Granskning 2026-12-02: Underkänd när onboarding accepterade postnumret 123. Spara kräver nu fem siffror med valfritt mellanslag på rätt plats. Inloggat omprov på dev återstår.
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/profile-journey-20261014`; reserverad före kodarbete 2026-10-14 enligt uttrycklig beställning om profilflöde och större chatt.
- Åtgärd: Låt kort onboarding leda direkt till jobbupptäckt med en diskret möjlighet att bygga profil senare. Förklara att CV behövs för att skicka ansökan, medan övriga profildelar och kompletteringsfrågor är valfria.
- Klar när: Ungdomen kan börja utforska utan ytterligare obligatorisk profilintroduktion eller stopp i swipeflödet.
- Implementerat: Valet Bygg profil/Bygg senare följs av sex ordnade steg med sparad progress, paus och återupptagning. Onboardingens befintliga länk till byggvalet återanvänds.
- Verifierat: Se leveransens faktiska lokala kontroller under Profilflöde och informationsöversyn ovan.
- Återstår / blockerare: Visuellt acceptanstest i dev; autentiserad testwebbläsare blockerad av inloggningsskydd. Ingen bock för Klar före användarflödets verifiering.

<a id="f16"></a>
### F16 Ge ett stabilt nästa steg efter färdigt CV

- [x] Klar
- Prioritet: P2
- Global ordning: 36
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/profile-journey-20261014`; reserverad före kodarbete 2026-10-14 enligt uttrycklig beställning om profilflöde och större chatt.
- Åtgärd: Ta bort tidsstyrd navigation som gör succésrutans ansökningslänk svår att använda. Låt användaren själv välja nästa steg eller gå direkt till ansökningarna med tydlig bekräftelse på vad som skickats.
- Klar när: Bekräftelsen och dess länkar hinner läsas och användas.
- Implementerat: Båda timerstyrda CV-vidarekopplingarna borttagna. Sparbekräftelse och aktiva nästa-steg-/ansökningslänkar ligger kvar.
- Verifierat: Se leveransens faktiska lokala kontroller under Profilflöde och informationsöversyn ovan.
- Återstår / blockerare: Visuellt acceptanstest i dev; autentiserad testwebbläsare blockerad av inloggningsskydd. Ingen bock för Klar före användarflödets verifiering.

<a id="f17"></a>
### F17 Samla anställningsflödet i en tydlig ingång

- [x] Klar
- Prioritet: P2
- Global ordning: 39
- Status: Klar
- Ansvarig: Max / Claude
- Branch/PR: `Max`, reserverad före kodarbete 2026-10-30. Avsteg från global ordning: N23 (väntar på L12-gallring), N20/N21/F12 (pausat profil-/AI-arbete inför GDPR-beslut) och F20 (integritet) hoppas över. Endast text, benämningar och förklaring i befintligt anställningsflöde; L04:s statuslogik, RPC, databas och F06:s pristext (`lib/current-offer.ts`) ändras inte. Samordning: L04/F06 ägs av Vilgot / Codex och är införda i dev.
- Åtgärd: Använd samma benämning och ingång i stället för både Registrera anställning och Markera som anställd. Förklara befattning, startdatum, ungdomens granskning och nästa status, tillsammans med prisinformationen i F06.
- Klar när: Användaren förstår vad registreringen innebär och vad som händer därefter.
- Reproducerat (kod och webbläsare): Samma steg hette ”Registrera anställning” i chatten men ”Markerad som anställd” hos admin, ”Anställd” i ungdomens ansökningar (redan när företaget registrerat, före ungdomens granskning) och ”Rätta uppgifter”/”Granska” i chattens kompakta rad men ”Rätta anställningsuppgifter”/”Granska uppgifterna” i panelen. Stäng rekrytering sa ”Registrera den anställda kandidaten i chatten” utan att nämna steget. Alla rekryteringsdialoger saknade bakgrund, padding och kant i webbläsaren eftersom den globala `.mnw-modal-dialog` skrev över modulens `.dialog`.
- Implementerat: Gemensamma `REGISTER_EMPLOYMENT`, `EMPLOYMENT_STEPS` och `employmentStatusLabel()` i `lib/recruitment-types.ts` (återanvändbara för mobilapp). Företagets enda ingång heter ”Registrera anställning” i chattens kompakta rad, panel, dialog och Stäng rekrytering (som nu hänvisar till samma steg i chatten med kandidaten). Kompakta raden använder panelens åtgärdsnamn. Status för anställd match: ”Anställning registrerad” tills ungdomen godkänt, ”Anställning bekräftad” efter godkännande och ”Anställning behöver rättas” vid invändning (admin); ungdomens ansökningar och chattlistan visar ”Anställning registrerad”. Registreringsdialogen visar tre numrerade steg (befattning/startdatum, kandidatens granskning, bekräftad status), F06:s oförändrade pristext i rosa yta och kopplade hjälptexter för befattning och startdatum (framtida datum tillåts redan av RPC:n, upp till två år). Rättelse visar i stället att kandidaten granskar igen. Dialogernas bakgrund, padding, kant och bredd återställda med tokens. Gammal felsträng i oanvända `markMatchHired` uppdaterad. Ingen RPC, databas, statuslogik eller pristext ändrad.
- Verifierat: TypeScript, produktionsbygge, riktad ESLint utan problem i ändrade källfiler (två befintliga fel om `module` i testskriptet finns även i dev), `check:design-tokens` (oförändrad baslinje), `test:recruitment` och utökat `test:recruitment-review` (gemensamt namn, tre steg, kopplade hjälptexter, rättelse utan steg, statusetiketter, inga gamla benämningar); de nya kontrollerna fallerar på gamla koden. Chromium mot lokalt produktionsbygge kopplat till DevStaging med tillfälliga fiktiva QA-konton (företag, ungdom, admin; raderade efter varje körning), 21/21: företagets chatt vid 375 och 1280 px (en ingång, dialognamn, tre steg, pristext, hjälptexter kopplade via aria-describedby, ingen horisontell scroll), registrering till ”Inväntar kandidatens granskning”, Stäng rekrytering med ”Anställd genom MatchnWork” hänvisar till ”Registrera anställning”, ungdomens ansökan visar ”Anställning registrerad” (inte ”Anställd”), ungdomens kompakta rad ”Granska uppgifterna” och godkännande till ”Anställning bekräftad”, adminkortet visar ”Anställning bekräftad”. Skärmbilder granskade.
- Verifierat i driftsatt dev: Kontrollerat i driftsatt dev 2026-11-08 (Max / Claude): Chromium/Playwright mot https://youth-job-mvp-dev.vercel.app (DevStaging, dev `a8febe6`) med tillfälliga fiktiva QA-konton som raderades efteråt (företag, ungdom med fiktivt CV-text, admin), 26/26: företagets chatt vid 375 och 1280 px har en synlig ingång ”Registrera anställning” (i mobilens hopfällda ”Jobbet och nästa steg”) och ingen ”Markera som anställd”; dialogens rubrik, tre steg, F06:s pristext, kopplade hjälptexter, bakgrund/padding inom vyn och ingen horisontell scroll; registrering ger ”Inväntar kandidatens granskning”; ungdomens ansökningar vid 375 px visar ”Anställning registrerad” och inte ”Anställd”; ungdomens chatt vid 375 och 1280 px har ”Granska uppgifterna” utan horisontell scroll; godkännande ger ”Anställning bekräftad”; adminkortet syns inte under Behöver följas upp och visar ”Anställning bekräftad” under Alla rekryteringar. Skärmbilder granskade.
- Återstår / begränsning: `test:accessibility` fallerar redan i dev på en orelaterad företagsflik (`TabList id="company-applications"`); inte ändrat här. Införd i dev (commit `d9b37fa`). Fysisk mobil inte provad. Framtida betald modell (F06) oförändrad.

<a id="f18"></a>
### F18 Förbättra sparande i profilredigeringen

- Leveransavstämning 2026-11-12: PR #196 skiljer sparat CV från okänt sparresultat och okänd ansökningsstatus; återläsning gör ingen ny skrivning och redan uppladdad PDF återanvänds. SDK-/komponentregressioner och bygge passerar; full webb-/mobilacceptans återstår. Se `docs/L09_F18_N08_CV_RECOVERY.md`. Status För granskning bevaras.

- [x] Klar
- Prioritet: P2
- Global ordning: 42
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/profile-journey-20261014`; reserverad före kodarbete 2026-10-14 enligt uttrycklig beställning om profilflöde och större chatt.
- Åtgärd: Låt användaren stanna vid den del som redigeras efter sparande. Använd sparknappar per del eller en tydlig gemensam sparfunktion. Skilj ifylld information från faktiskt sparad information i progressen.
- Klar när: Sparbekräftelsen är korrekt och användaren tappar inte sin plats.
- Implementerat: Sparande stannar vid redigerad del. Profilramar skyddar pågående sparande och osparade CV-/profiländringar; kontaktformuläret skriver bara kontaktfält.
- Verifierat: Se leveransens faktiska lokala kontroller under Profilflöde och informationsöversyn ovan.
- Återstår / blockerare: Visuellt acceptanstest i dev; autentiserad testwebbläsare blockerad av inloggningsskydd. Ingen bock för Klar före användarflödets verifiering.

<a id="f24"></a>
### F24 Gör kartans reservvy användbar

- Kartleverans: [PR #138](https://github.com/vilgotdidrikson/youth-job-mvp/pull/138). Implementerat droppformade SVG-nålar i befintliga rosa tokens, vit mitt, mörkare/större vald nål och klusterantal. Företagschip visas vid hover/fokus/val. Geografiskt ankare, 44×48 px träffyta, aria och befintliga popupkort bevaras; popup-offset anpassat till höjden. Map-fallback, job-workplaces, riktad ESLint och produktionsbygge/TypeScript/57 routes passerar med fiktiva publika Supabase-byggvärden. SVG-geometri renderad och visuellt inspekterad; full browser-/mobil-/WebGL-kontroll återstår då Chromium-nedladdning gav ogiltigt arkiv. Ingen basstilsändring, F24 behåller status.
- Uttryckligen beställd kartleverans reserverad före kodarbete 2026-10-27: Vilgot / Codex, `codex/f24-reference-pins-20261027`. Droppformade rosa kartnålar med vit mitt enligt användarens två referensbilder, tydligt vald nål och bevarat antal/åtkomst/kartankare. Endast markörernas utförande; basstil och popupdesign ändras inte. Popupens avstånd får anpassas till nålens höjd. Övriga F24-kriterier/status bevaras.

- [x] Klar
- Prioritet: P2
- Global ordning: 43
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/f24-map-fallback-20261025`; [PR #106](https://github.com/vilgotdidrikson/youth-job-mvp/pull/106), implementation `7897c669`. Reserverad före kodarbete 2026-10-25. Nästa fristående punkt efter N06; kvarstående profil/AI/GDPR-, SMTP- och prisberoenden hoppas över enligt tidigare avgränsning. Endast kartans presentation/felhantering, inga databas-/AI-/profiländringar.
- Åtgärd: När kartan inte kan visas, ersätt den stora tomma kartyta med jobbkort eller en fungerande lista och tydlig växling mellan vyerna. Behåll relevanta filter och resultat.
- Klar när: Kartfel hindrar inte fortsatt jobbupptäckt och lämnar inte huvuddelen av sidan tom.
- Implementerat: Kartfel ger automatiskt full listvy med samma filtrerade jobb, antal och länkar på dator/mobil. Felkartan avmonteras; användaren kan försöka igen med ny instans eller växla vy manuellt även på dator. Stöd för start-/WebGL-/behörighetsfel, timeout, tappad kontext och saknade kartpositioner. Fokus återgår bara om det låg i kartan; jobbhämtningsfel har eget återförsök. Ingen databas-/AI-/profiländring. Se docs/F24.md.
- Verifierat: test:map-fallback kör faktiska komponenter med simulerad React/Mapbox/DOM/transport: saknad nyckel/WebGL, kastade startfel, timeout/403, lyckad stil, tile-fel, kontextförlust, resize/städning, bibehållna filter/resultat, återförsök/fokus och datafel/tomt resultat. test:job-search, test:job-discovery, test:job-workplaces, test:accessibility, TypeScript, riktad ESLint och webpack-bygge passerar.
- Återstår / blockerare: Inloggad visuell acceptans i dev på dator/mobil med blockerade kartanrop/avstängt WebGL, scroll, tangentbord/fokus, återförsök och faktisk grafikåterställning. Lokalt saknas installerad Chromium; ingen betald TinyFish eller verklig Mapbox-felkörning.

<a id="f25"></a>
### F25 Slå samman likvärdiga förmåner

- [x] Klar
- Prioritet: P3
- Global ordning: 51
- Status: Klar
- Ansvarig: Max / Claude
- Branch/PR: `Max`, reserverad 2026-11-08 före kodarbete utifrån dev `a8febe6` (fem P3-kort i global ordning F25, D03, D06, D04, F21 på användarens begäran). `lib/job-benefits.ts` (ny, återanvändbar sammanslagning), `lib/job-ai-review.ts` (AI-förslag slås ihop med företagets val), annonsbyggarens förmånsfält i `app/company/page.tsx` och visningen av förmåner. Ingen databas eller AI-prompt ändras.
- Åtgärd: Samordna företagsprofilens AI-förslag med annonsens val så att Lunch under arbetspasset och Måltid ingår inte blir dubbla poster. Låt företaget granska och redigera den slutliga listan.
- Klar när: Annonsen visar en kort och konsekvent förmånslista utan upprepningar.
- Reproducerat 2026-11-08 (driftsatt dev, fiktiv annons med förmånerna ”Lunch under arbetspasset, Måltid ingår, Personalrabatt, Arbetskläder”): annonsen visade alla fyra, alltså samma måltidsförmån två gånger. I annonsbyggaren syntes bara de fem färdiga valen, så ”Lunch under arbetspasset” och ”Arbetskläder” gick varken att se eller ta bort. Ett AI-förslag ersatte dessutom företagets valda förmåner i stället för att komplettera dem.
- Implementerat: Ny ramverksfri `lib/job-benefits.ts` känner igen likvärdiga förmåner (måltid/lunch/mat, flexibla tider, introduktion/upplärning, personalrabatt, friskvård) och behåller första formuleringen. AI-förslag behåller företagets egna förmåner först och lägger bara till nya, högst sex totalt (`lib/job-ai-review.ts`). I byggaren visar ett färdigt val den formulering annonsen faktiskt har (t.ex. ”Lunch under arbetspasset” på måltidsvalet), egna förmåner visas som valda chips med ×, ett klick tar bort alla likvärdiga och en egen förmån som redan finns läggs inte till igen. Annonsvyn och förhandsvisningen visar varje förmån en gång. Ingen databas, AI-prompt eller sparad data ändras; befintliga annonser visas sammanslagna.
- Verifierat: Nytt `test:job-benefits` (likvärdiga formuleringar, ”matlagning” räknas inte som måltid, ordning, tak, växling/tillägg/borttagning, AI-sammanslagning; fallerar på gamla koden där AI ersatte förmånerna), `test:job-ai-review`, `test:job-edit`, `test:job-copy`, TypeScript, ESLint och produktionsbygge. Chromium mot lokalt produktionsbygge kopplat till DevStaging med tillfälliga fiktiva QA-konton (företag, ungdom, admin; raderade efteråt): annonsen visar ”Lunch under arbetspasset, Personalrabatt, Arbetskläder”; i byggaren är måltidsvalet markerat med annonsens formulering, Arbetskläder syns som eget chip och kan tas bort, avmarkering tar bort alla likvärdiga och ”Fri lunch” läggs inte till när Måltid ingår finns. Före-läget mättes med samma skript mot driftsatt dev.
- Verifierat i driftsatt dev 2026-11-08 (Max / Claude): Införd via [PR #181](https://github.com/vilgotdidrikson/youth-job-mvp/pull/181), merge `4aae30f`. Samma Chromium-kontroller mot https://youth-job-mvp-dev.vercel.app (DevStaging) med tillfälliga fiktiva QA-konton, raderade efteråt: F25-delen av 28/28 godkända.
- Återstår / blockerare: Igenkänningen bygger på ordlistor för de vanligaste förmånerna; andra omskrivningar jämförs som text.

<a id="f21"></a>
### F21 Förtydliga konto och företagsuppgifter

- [x] Klar
- Prioritet: P3
- Global ordning: 56
- Status: Klar
- Ansvarig: Max / Claude
- Branch/PR: `Max`, reserverad 2026-11-08 före kodarbete utifrån dev `a8febe6` (fem P3-kort i global ordning F25, D03, D06, D04, F21 på användarens begäran). Företagsnavigeringens kontoikon (`components/mobile-nav.tsx`) och fältet Bransch i företagsuppgifterna (`app/profile/page.tsx`). Ingen RLS, verifieringslogik eller migration ändras.
- Åtgärd: Skilj Profil från Mitt konto genom rätt flik eller ta bort dubbleringen. Ge en tydlig väg att se och uppdatera bransch och administratör som lämnats i onboarding.
- Klar när: Navigationens etiketter har tydliga destinationer och grunduppgifter kan hållas aktuella.
- Reproducerat 2026-11-08 (driftsatt dev, 1280 px, fiktivt företagskonto): Navigationen hade både Profil (/profile) och en mörk ikon ”Mitt konto” med samma profilikon (/profile?tab=settings). Under Företagsuppgifter fanns namn, stad, organisationsnummer, kontaktperson (administratör) och beskrivning, men inte branschen från onboarding, som visas på den publika företagsprofilen (N04).
- Implementerat: Kontoikonen bredvid Profil är borttagen (`components/mobile-nav.tsx`); kontot nås under Profil → Inställningar och onboardingens ”Gå till mitt konto” leder dit som tidigare. Företagsuppgifterna har fältet Bransch, som krävs som i onboarding och sparas med övriga uppgifter (`app/profile/page.tsx`). Administratören var redan redigerbar. Bara ändrat organisationsnummer startar ny granskning, så branschändring påverkar inte verifieringen. Ingen RLS eller migration ändrad.
- Verifierat: Uppdaterat `test:company-navigation` (en Profil-post, ingen dubbel kontolänk, onboardingens kontolänk kvar), TypeScript, ESLint och produktionsbygge. Chromium mot lokalt produktionsbygge kopplat till DevStaging med tillfälliga fiktiva QA-konton (företag, ungdom, admin; raderade efteråt): ingen Mitt konto-länk bredvid Profil; Bransch visar sparat värde, tomt fält ger ”Ange företagets bransch.” utan att spara, ny bransch sparas, verifieringsstatus fortsatt godkänd, värdet kvar efter omladdning och Ditt konto syns under Inställningar. Före-läget mättes med samma skript mot driftsatt dev.
- Verifierat i driftsatt dev 2026-11-08 (Max / Claude): Införd via [PR #181](https://github.com/vilgotdidrikson/youth-job-mvp/pull/181), merge `4aae30f`. Samma Chromium-kontroller mot https://youth-job-mvp-dev.vercel.app (DevStaging) med tillfälliga fiktiva QA-konton, raderade efteråt: F21-delen av 28/28 godkända.
- Återstår / blockerare: Privatkontots navigation (samma dubblering) ändras också eftersom den delar komponent; ej webbtestad för privatkonto.

<a id="f19"></a>
### F19 Gör filterdialogens beteende tydligt

- [x] Klar
- Prioritet: P3
- Global ordning: 57
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/n06-f19-n18-discovery-20261109`, PR #184; reservation publicerad före kodarbete 2026-11-09.
- Leverans 2026-11-09, Vilgot / Codex, `codex/n06-f19-n18-discovery-20261109`, PR #184: tre sammanhängande funktionsdelar – jämförbart lönefilter (N06), lokala filterval med atomär tillämpning/avbryt (F19), strukturerad arbetstidsrelevans och direkt fortsatt kortflöde efter första sidans beslut (N18). Före/efter-prov reproducerar tom lista efter 20 val. Nya faktiska domän-/callbackprov, sju regressioner, TypeScript, riktad lint och bygge passerade. Ingen ny lagring/AI/RLS eller visuell ombyggnad. Se `docs/N06_F19_N18_DISCOVERY.md`; inloggad browser/mobil och faktisk kart-/fokusverifiering återstår. Inte Klar.
- Åtgärd: Välj ett konsekvent beteende: direkt filtrering med tydlig stängning eller tillämpning med möjlighet att avbryta. Visa aktiva filter och gör rensning lätt att hitta.
- Klar när: Det är tydligt om stängning behåller eller avbryter valen.
- Implementerat: —
- Verifierat: —
- Återstår / blockerare: —

## Design och text

<a id="d02"></a>
### D02 Håll chattens skrivfält inom vyn

- [ ] Klar
- Prioritet: P2
- Global ordning: 25
- Status: För granskning
- Granskning 2026-12-02: Underkänd på dev när kandidatens svar saknades i företagsvyn. Båda deltagarrollerna kan läsa det sparade QA-meddelandet i DevStaging. Rättningen läser om den öppna konversationen vid återkomst och som reserv till realtime, samt sparar vald konversation i webbadressen. Inloggat omprov på dev återstår.
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/profile-journey-20261014`; reserverad före kodarbete 2026-10-14 enligt uttrycklig beställning om profilflöde och större chatt.
- 2026-11-09: Fortsatt egen chattdel i PR #182 (`codex/l08-chat-recovery-20261109`): konto-/samtalsisolering, avbrutna läsningar med timeout/återförsök och bevarade textutkast med samma meddelande-id vid osäkert sändningssvar. `test:chat-recovery`, sex berörda regressioner, TypeScript, riktad lint och bygge passerade; SDK/komponentprov har simulerad transport. Se `docs/L08_CHAT_RECOVERY.md` för före/efter-prov och avgränsningar. Inloggad browser/fysisk mobil/live-RLS återstår; huvudpunkten inte Klar.
- Åtgärd: Beräkna chattens höjd med hänsyn till navigation och sidrubrik. Låt meddelandeytan skrolla separat och håll skrivfält samt Skicka åtkomliga, även på liten skärm och när tangentbordet visas.
- Klar när: Skrivfältet hamnar inte nedanför den tillgängliga vyn.
- Implementerat: Desktopchattens tidigare höjdtak borttaget, bredare arbetsyta och kompakt navigation/rubrik. Befintliga mobilanpassningar behållna.
- Verifierat: Se leveransens faktiska lokala kontroller under Profilflöde och informationsöversyn ovan.
- Återstår / blockerare: Visuellt acceptanstest i dev; autentiserad testwebbläsare blockerad av inloggningsskydd. Ingen bock för Klar före användarflödets verifiering.

<a id="d01"></a>
### D01 Rätta knapparna i profilintroduktionen

- [x] Klar
- Prioritet: P2
- Global ordning: 48
- Status: Klar
- Ansvarig: Max / Claude
- Branch/PR: `Max`, reserverad före kodarbete 2026-10-30. Avsteg från global ordning: N09 (ny serverlagring av CV-utkast inväntar GDPR/L13) och L07 (slutverifiering som väntar på ofärdiga delar) hoppas över; mellanliggande punkter har ägare. Endast knapparnas layout i profilöversikten (`components/profile-builder.tsx`, `components/recruitment-profile.module.css`); profilflödet ägs av F15/F16/F18 (Vilgot / Codex).
- Åtgärd: På /profile/build?welcome=1 ska Bygg din profil ha text och pil på samma rad. Centrera texten i Skapa den senare vertikalt och ge knapparna konsekvent höjd, mellanrum och padding.
- Klar när: Ingen pilrad eller stor tom yta under sekundärtexten.
- Reproducerat 2026-10-30 (Chromium, lokalt produktionsbygge mot DevStaging, fiktivt QA-konto): Knapparna heter nu ”Bygg senare” och ”Bygg profil” efter tidigare omarbetning av profilöversikten. Pil och text låg redan på samma rad och texten var vertikalt centrerad med lika höjd (50 px) och padding i 320–1280 px. Kvar var att knapparna vid 320 och 375 px låg högerställda på var sin rad med olika bredd (138/149 px): modulens mobilregel gjorde bara `button` fullbredd, medan översikten använder länkar.
- Implementerat: Mobilregeln i `components/recruitment-profile.module.css` gäller nu både knappar och länkar i `.form footer` (≤720 px), så båda åtgärderna blir fullbredd och staplas som i profilredigeraren. Bara översikten har länkar i en sådan footer; inga andra vyer påverkas. Text, länkar och logik oförändrade.
- Verifierat: `check:design-tokens` (oförändrad baslinje), produktionsbygge, `test:profile-journey` och `test:profile-steps`. Chromium mot lokalt produktionsbygge kopplat till DevStaging med tillfälligt fiktivt QA-konto (raderat efteråt) på `/profile/build?welcome=1`, 28/28 vid 320, 375, 768 och 1280 px: pil på textraden, etiketter på en rad, texten centrerad, lika höjd och padding, fullbredd på mobil, sida vid sida från 768 px, ingen horisontell scroll. Skärmbilder före/efter granskade.
- Verifierat i driftsatt dev: Kontrollerat i driftsatt dev 2026-11-08 (Max / Claude): Chromium/Playwright mot https://youth-job-mvp-dev.vercel.app (DevStaging, dev `a8febe6`) med tillfälliga fiktiva QA-konton som raderades efteråt, 24/24 på `/profile/build?welcome=1` vid 320, 375, 768 och 1280 px: båda åtgärderna finns, lika höjd (50 px), pilen på textraden, symmetrisk padding, fullbredd och staplade vid 320/375 px, sida vid sida från 768 px, ingen horisontell scroll. Skärmbilder granskade.
- Återstår / begränsning: Hörnradien skiljer 1 px (sekundär 13 px, primär 14 px) via de globala knappklasserna i hela produkten; hör till DA-05:s skala och ändras inte här. Införd i dev (commit `21e59f9`). Ej provat på fysisk mobil.

<a id="d05"></a>
### D05 Förklara produkten direkt på startsidan

- [x] Klar
- Prioritet: P2
- Global ordning: 49
- Status: Klar
- Ansvarig: Max / Claude
- Branch/PR: `claude/d05-landing-polish-20261019`; reserverad före kodarbete 2026-10-19 enligt användarens uttryckliga beställning om visuell finputs av startsidan. Fortsättning reserverad före kodarbete 2026-11-08 på branch `Max` (Max / Claude), utifrån dev `a8febe6`; ingen kod fanns på den tidigare branchen. Omfattning: startsidans första vy (statisk förklaring, fiktivt swipekort i telefonram, skrivmaskin bara på sista ordet), statistikens placering, WebGL-bakgrundens paus/reducerad rörelse och avslutande Kom igång/För företag. Endast `app/page.tsx`, `app/landing-hero.tsx`, landningens komponenter/CSS och `components/ui/velaris.tsx`; ingen databas, auth eller annan vy. Avslutning reserverad före kodarbete 2026-11-23 på branch `Max` (Max / Claude), utifrån dev `d5a2797`: en kort statisk rad ovanför rubriken enligt användarens beslut 2026-11-23; endast `app/landing-hero.tsx`, `app/page.tsx` och `app/landing.css`.
- Åtgärd: Lägg en statisk kort förklaring av ungdomsjobb och matchning i första vyn. Minska tomrum där det döljer nyttan. Låt eventuell skrivmaskinsanimation vara ett komplement och respektera reducerad rörelse.
- Klar när: Besökaren förstår tjänsten utan att vänta på en animerad rubrik.
- Tillägg 2026-10-19: Leveransen omfattar även visuell finputs av hela startsidan: justering, avstånd, färgpalett, typografi och responsiv layout. Befintlig struktur, innehåll och funktion bevaras. Delad marknadsnavigation kontrolleras även på /features och /pricing.
- Tillägg från designaudit 2026-10-25 (DA-03, DA-10, DA-17 i `docs/DESIGN_AUDIT_2026-10-22_1.md`): visa produkten i första vyn (ett tydligt fiktivt swipekort i telefonram), låt skrivmaskinen animera bara sista ordet med statisk rubrik för skärmläsare och reducerad rörelse, flytta eller anpassa arbetslöshetsstatistiken till målgruppen; stoppa WebGL-bakgrunden när hjälten inte syns, när fliken är dold och vid reducerad rörelse; avsluta startsidan med Kom igång och För företag.
- Reproducerat 2026-11-08 (Chromium, driftsatt dev, 375 och 1280 px): Första vyn visade en halvskriven rubrik (”En e…”, ”En enklare v…”) och två knappar; ingen förklaring och ingen produkt. Skrivmaskinen raderade och skrev om hela rubriken. WebGL-bakgrunden ritade varje bildruta oavsett scroll, flik och reducerad rörelse. Statistiken kom före produktförklaringen och sidan slutade utan knappar.
- Ändrat på användarens begäran 2026-11-08: Den statiska förklaringen under rubriken och det fiktiva swipekortet i hjälten är borttagna igen, och bakgrundens ursprungliga färger och mörka kanter är kvar. Hjälten har därmed samma innehåll och layout som tidigare. Statistiken står åter direkt efter hjälten: utan förklaring i hjälten hamnade den mörka plattformspanelen direkt mot bakgrunden, vilket såg trasigt ut. Under hjälten är sidan därför som tidigare, med tillägget av avslutande knappar.
- Implementerat: Skrivmaskinen skriver bara sista frasen; första raden står alltid kvar och tonas in vid byte. h1 har den fullständiga första rubriken som skärmläsartext; utan JavaScript och vid reducerad rörelse visas den stilla. Manifestet avslutas med samma knappar som hjälten (ny gemensam `LandingActions`, ”Gå till appen” för inloggade); knapparnas inline-färger ersatta med tokens. `components/ui/velaris.tsx`: pausar när hjälten inte syns (IntersectionObserver) och vid dold flik, en stillbild vid reducerad rörelse, pixeltäthet max 1,5 och 30 fps på pekskärm, ny valfri prop för kantmörkning (standard oförändrad). Bakgrundens färger, mörka kanter och navigationens vita text är oförändrade på användarens begäran 2026-11-08; en ljusare variant med text bredvid kortet prövades och valdes bort. Ingen databas, auth eller annan vy ändrad; övriga demosidor för Velaris behåller standardvärdena.
- Verifierat (version utan förklaring och kort): TypeScript, riktad ESLint, `check:design-tokens` (oförändrad baslinje: 538/140/56/10) och produktionsbygge; skärmbilder vid 375 och 1280 px mot lokalt produktionsbygge granskade. Tidigare Chromium-kontroller av WebGL-paus (0 bildrutor utanför hjälten och vid dold flik, stillbild vid reducerad rörelse), skrivmaskinen (första raden alltid hel, fast rubrikhöjd, skärmläsartext) och avslutande knappar gjordes på samma kod före borttagningen. Skärmbilder av hela sidan vid scroll (375 och 1280 px) jämförda med driftsatt dev: samma sektioner och bakgrunder; enda skillnaden är de avslutande knapparna. Kontrasten mot den rörliga mörkkantade bakgrunden klarar inte WCAG AA i alla lägen, varken före eller efter D05 (driftsatt dev före D05: rubriken 1,00 vid 1280 px, navigationen 2,65–4,26).
- Beslut 2026-11-23 (Max): Kriteriet Klar när uppfylls med en kort statisk rad ovanför rubriken. Raden ska tala till både unga och arbetsgivare. Hjälten förblir centrerad med samma bakgrund, rubrik och knappar; ingen förklaring under rubriken och inget swipekort.
- Implementerat 2026-11-23: `LandingHero` visar raden ”Jobbappen som matchar unga med arbetsgivare” som `<p>` före h1, så att både unga och arbetsgivare ser att tjänsten gäller dem, i serverns HTML (syns utan JavaScript, vid reducerad rörelse och direkt i första bildrutan). Den tidigare oanvända klassen `.landing-bold-eyebrow` används, med `--landing-ink` i stället för vit text så att raden går att läsa mot bakgrundens ljusa mitt. Under 720 px bryts raden före ”med arbetsgivare”, och skärmläsare läser fortfarande hela raden. Texten ligger i `copy` i `app/page.tsx`. Bakgrund, rubrik, skrivmaskin, knappar och sektionsordning är oförändrade.
- Verifierat 2026-11-23 (lokalt produktionsbygge, inte driftsatt dev): TypeScript, riktad ESLint, `check:design-tokens` (oförändrad baslinje: 20/139/56/10) och produktionsbygge. Chromium mot `next start`, 56/56 vid 320, 375, 768 och 1280 px, både med och utan reducerad rörelse: raden står direkt före h1 mellan navigationen och rubriken, är centrerad (två rader under 720 px, en rad från 768 px), knapparna ligger kvar i första bildrutan och sidan saknar horisontell scroll. Sämsta kontrast mot bakgrunden under raden är 5,00:1 (krav 4,5:1). Tillgänglighetsträdet visar stycket ”Jobbappen som matchar unga med arbetsgivare” före rubriken ”Ditt första jobb börjar här.”. Skärmbilder vid 320, 375 och 1280 px granskade.
- Återstår / begränsning: Kontrollera i driftsatt dev efter merge. Tidigare D05-ändringar finns i dev (`49137a5`, `52e6e0d`). Kontrasten för rubrik och navigation mot den rörliga mörkkantade bakgrunden klarar fortfarande inte WCAG AA i alla lägen; det gällde före D05, och bakgrunden behålls enligt användarens beslut. Ej provat med skärmläsare eller på fysisk mobil. I navigationen bryts knappen Kom igång på två rader vid 320 px; det fanns före ändringen och ligger utanför D05.

<a id="d09"></a>
### D09 Placera feedback vid rätt åtgärd

- [x] Klar
- Prioritet: P3
- Global ordning: 50
- Status: Klar
- Ansvarig: Max / Claude
- Branch/PR: `Max`, reserverad 2026-11-08 före kodarbete utifrån dev `a8febe6` (lokal commit; publiceras tillsammans med leveransen enligt användarens begäran). Endast knapptexter och väntetext: `app/company/page.tsx` (annonslistans Pausa/Återaktivera/Ta bort), `components/youth-cv-hub.tsx` (sista frågans Hoppa över) och `app/jobb/[jobId]/page.tsx` (CV-dialogens sekundärknapp). Ingen logik, databas eller annan vy ändras.
- Åtgärd: Visa Pausar eller Sparar vid den knapp som används i stället för vid Ta bort. Förtydliga sista CV-frågans Hoppa över och använd Fortsätt utforska bara om användaren faktiskt kommer tillbaka till upptäck.
- Klar när: Knapptext och feedback beskriver det som händer och den destination användaren får.
- Reproducerat 2026-11-08 (kod och Chromium): I företagets annonslista visade Ta bort ”Sparar...” medan en annons pausades eller återaktiverades, och Pausa/Återaktivera gav ingen egen återkoppling. På CV-guidens sista fråga (Meriter & länkar) skapade Hoppa över i själva verket CV-förslaget med AI eller öppnade förhandsvisningen. CV-dialogen på jobbsidan hade Fortsätt utforska, men knappen stänger bara dialogen och användaren blir kvar på annonsen.
- Implementerat: Annonslistan håller reda på vilken åtgärd som pågår; Pausa visar ”Pausar…”, Återaktivera ”Återaktiverar…” och Ta bort ”Tar bort…”, och övriga knappar behåller sin text (`app/company/page.tsx`). Sista CV-frågans sekundärknapp heter ”Hoppa över och skapa CV-förslag” med AI-hjälp och ”Hoppa över och förhandsvisa” när personen skriver själv; frågorna 1–5 heter fortfarande Hoppa över (`components/youth-cv-hub.tsx`). CV-dialogens sekundärknapp heter ”Tillbaka till annonsen” (`app/jobb/[jobId]/page.tsx`). Bara knapptexter och väntetext; logik, RLS och databas oförändrade.
- Verifierat: TypeScript, riktad ESLint (en befintlig `<img>`-varning i företagssidan), produktionsbygge, `check:design-tokens`, `test:profile-journey`, `test:company-navigation` och `test:cv-document`. `test:job-publication` fallerar likadant utan ändringen (`readPracticalDetails is not a function`). Chromium mot lokalt produktionsbygge kopplat till DevStaging med tillfälliga fiktiva QA-konton (företag, ungdom, admin; raderade efteråt) och fördröjda annonsanrop, 32/32: vid 1280 och 375 px visar Pausa ”Pausar…” och Återaktivera ”Återaktiverar…” medan Ta bort är oförändrad, ingen horisontell scroll; Ta bort visar ”Tar bort…” medan Pausa är oförändrad och annonsen försvinner; jobbsidans CV-dialog vid 375 och 1280 px har ”Tillbaka till annonsen”, ingen Fortsätt utforska, och knappen stänger dialogen på samma annons; CV-guiden vid 375 och 1280 px har Hoppa över på frågorna 1–5, rätt text på sista frågan för båda metoderna, oförändrad primärknapp, ingen horisontell scroll och sista Hoppa över öppnar förhandsvisningen. Skärmbilder granskade.
- Verifierat i driftsatt dev 2026-11-08 (Max / Claude): Införd via [PR #181](https://github.com/vilgotdidrikson/youth-job-mvp/pull/181), merge `4aae30f`. Samma Chromium-kontroller mot https://youth-job-mvp-dev.vercel.app (DevStaging) med tillfälliga fiktiva QA-konton, raderade efteråt: 32/32 godkända.
- Återstår / blockerare: Ej provat med skärmläsare (väntetexten byts i knappen, ingen separat statusannonsering) eller på fysisk mobil. Reservationen publicerades tillsammans med leveransen, inte före kodarbetet, enligt användarens begäran.

<a id="d03"></a>
### D03 Ge kriteriernas textfält mer plats

- [x] Klar
- Prioritet: P3
- Global ordning: 52
- Status: Klar
- Ansvarig: Max / Claude
- Branch/PR: `Max`, reserverad 2026-11-08 före kodarbete utifrån dev `a8febe6` (fem P3-kort i global ordning F25, D03, D06, D04, F21 på användarens begäran). Endast textfälten i `components/job-match-profile-editor.tsx` och deras CSS. Inga regler för kriterier ändras.
- Åtgärd: Öka höjden eller använd innehållsanpassning för rollbeskrivning, grundkrav, lärande, egenskaper och frågor. Minska det stora tomrummet mellan fälten och behåll tydliga etiketter.
- Klar när: Flera rader går att läsa utan att skrolla i varje mycket lågt fält.
- Reproducerat 2026-11-08 (driftsatt dev, 1280 och 375 px): Alla fem textfält i Matchkriterier var 48 px höga (en rad) eftersom den globala `.input-field` satte `height: 3rem`; tre rader rollbeskrivning och fem grundkrav fick 62 respektive 116 px intern scroll. Avståndet mellan fälten var 56 px.
- Implementerat: Fälten växer med innehållet (`field-sizing: content`), minst tre rader och högst 60 % av skärmhöjden, kan dras större, och den fasta höjden nollställs (`app/product-design.css`). Fallback för webbläsare utan `field-sizing`: rollbeskrivning 4 och grundkrav 5 rader. Avståndet mellan fälten minskat till 24 px; etiketter och hjälptexter oförändrade.
- Verifierat: `check:design-tokens`, produktionsbygge. Chromium mot lokalt produktionsbygge kopplat till DevStaging med tillfälliga fiktiva QA-konton (företag, ungdom, admin; raderade efteråt): vid 1280 px är fälten 110–164 px höga utan intern scroll med tre rader rollbeskrivning och fem grundkrav, avstånd 24 px, etiketterna kvar; vid 375 px fyra grundkrav utan intern scroll och ingen horisontell scroll. Före-läget mättes med samma skript mot driftsatt dev.
- Verifierat i driftsatt dev 2026-11-08 (Max / Claude): Införd via [PR #181](https://github.com/vilgotdidrikson/youth-job-mvp/pull/181), merge `4aae30f`. Samma Chromium-kontroller mot https://youth-job-mvp-dev.vercel.app (DevStaging) med tillfälliga fiktiva QA-konton, raderade efteråt: D03-delen av 28/28 godkända.
- Återstår / blockerare: Automatisk höjd kräver `field-sizing` (Chromium); Safari/Firefox får de fasta radantalen och kan dra fältet större. Ej provat på fysisk mobil.

<a id="d06"></a>
### D06 Gör status och profilprogress begripliga

- [x] Klar
- Prioritet: P3
- Global ordning: 53
- Status: Klar
- Ansvarig: Max / Claude
- Branch/PR: `Max`, reserverad 2026-11-08 före kodarbete utifrån dev `a8febe6` (fem P3-kort i global ordning F25, D03, D06, D04, F21 på användarens begäran). Etiketten för profilstegen (`lib/profile-journey.ts`, `components/profile-steps/step-nav.tsx`, `components/profile-journey.tsx`) och kontroll av ansökningstexterna. Profilflödets logik ägs av F15/F16/F18 (Vilgot / Codex, införda i dev) och ändras inte.
- Åtgärd: Byt abstrakt 1 av 5 och tekniska förklaringar mot exempelvis CV klart och valfria profildelar. Anpassa ansökningstext till väntande eller skickad status och skriv tydligt vad som återstår.
- Klar när: Texten beskriver användarens situation och nästa steg.
- Reproducerat 2026-11-08 (driftsatt dev, 375 px): Profilstegen visade ”Steg 1 av 5”, ”Steg 2 av 5” och ”Steg 3 av 5” utan att säga att bara CV:t krävs eller om det var klart. Ansökningstexterna anpassas redan efter status (F13/N08): jobbsidan säger ”Ditt intresse sparas tills CV:t är klart.” utan CV och ”Ansökan skickas direkt. Följ den under Ansökningar.” med CV, och ett sparat intresse visas som ”Inte skickad ännu – Ditt CV är klart, men ansökan har inte skickats. Skicka den nu så får företaget den direkt.” Den delen behövde ingen ändring.
- Implementerat: Ny `profileStepStatus()` i `lib/profile-journey.ts` (återanvändbar för mobilapp): CV-steget heter ”CV · krävs för att söka jobb”, övriga ”CV klart · valfri del 2 av 4” eller ”CV saknas · valfri del 1 av 4”. Används i mobilens stegrubrik och i ”Din jobbprofil · …” på mellanskärmen och i redigeraren. Stegordning, länkar och profilflödets logik (F15/F16/F18) oförändrade.
- Verifierat: `test:profile-journey`, TypeScript och produktionsbygge. `test:profile-steps` fallerar likadant utan ändringen (förväntad 40001-text i redigeraren). Chromium mot lokalt produktionsbygge kopplat till DevStaging med tillfälliga fiktiva QA-konton (företag, ungdom, admin; raderade efteråt) vid 375 px: CV-steget ”CV · krävs för att söka jobb”, valfritt steg utan CV ”CV saknas · valfri del 1 av 4”, med CV ”CV klart · valfri del 2 av 4”, ingen horisontell scroll; jobbsidans och ansökningssidans texter för väntande och skickbar ansökan avlästa enligt ovan. Före-läget mättes med samma skript mot driftsatt dev.
- Verifierat i driftsatt dev 2026-11-08 (Max / Claude): Införd via [PR #181](https://github.com/vilgotdidrikson/youth-job-mvp/pull/181), merge `4aae30f`. Samma Chromium-kontroller mot https://youth-job-mvp-dev.vercel.app (DevStaging) med tillfälliga fiktiva QA-konton, raderade efteråt: D06-delen av 28/28 godkända.
- Återstår / blockerare: Desktopens stegmeny visar fortfarande stegnamnen 1–5 med bock för klara steg (oförändrad).

<a id="d04"></a>
### D04 Öka padding på kartans kortknapp

- [x] Klar
- Prioritet: P3
- Global ordning: 54
- Status: Klar
- Ansvarig: Max / Claude
- Branch/PR: `Max`, reserverad 2026-11-08 före kodarbete utifrån dev `a8febe6` (fem P3-kort i global ordning F25, D03, D06, D04, F21 på användarens begäran). Endast knappmått i kartsidans vyväxling/reservvy (`app/kartan/map-design.css`). F24:s logik (Vilgot / Codex) ändras inte.
- Åtgärd: Ge Visa som kort tillräcklig horisontell padding och samma mått som andra sekundärknappar. Anpassa till reservvyn i F24.
- Klar när: Text och ikon ligger med tydlig marginal till knappens kanter.
- Reproducerat 2026-11-08 (driftsatt dev, 375 och 1280 px): Kortknappen heter nu ”Sök och filtrera” (F24). Den är en fylld knapp, men kartans gemensamma regel för 44 px-länkar satte `padding: 10px 0`, så texten låg mot kanterna (0 px sidomarginal, radie 12,8 px).
- Implementerat: Knappen har en egen regel med sekundärknapparnas mått: minst 44 px, 16 px sidopadding och radie 13 px (`app/kartan/map-design.css`). Den gemensamma regeln gäller bara textlänkarna. F24:s logik och reservvy oförändrade.
- Verifierat: `test:map-fallback`, `check:design-tokens` och produktionsbygge. Chromium mot lokalt produktionsbygge kopplat till DevStaging med tillfälliga fiktiva QA-konton (företag, ungdom, admin; raderade efteråt): vid 375 och 1280 px 16 px från text till knappkant på båda sidor, 44 px höjd, radie 13 px. Före-läget mättes med samma skript mot driftsatt dev.
- Verifierat i driftsatt dev 2026-11-08 (Max / Claude): Införd via [PR #181](https://github.com/vilgotdidrikson/youth-job-mvp/pull/181), merge `4aae30f`. Samma Chromium-kontroller mot https://youth-job-mvp-dev.vercel.app (DevStaging) med tillfälliga fiktiva QA-konton, raderade efteråt: D04-delen av 28/28 godkända.
- Återstår / blockerare: Inget.

<a id="d07"></a>
### D07 Rätta mikrocopy och varumärkestext

- [x] Klar
- Prioritet: P3
- Global ordning: 55
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: Logotyp [PR #105](https://github.com/vilgotdidrikson/youth-job-mvp/pull/105); textarbete [PR #175](https://github.com/vilgotdidrikson/youth-job-mvp/pull/175), `codex/d07-product-copy-review-20261102`; hjälptexter [PR #198](https://github.com/vilgotdidrikson/youth-job-mvp/pull/198). Införda i dev.
- Åtgärd: Rätta 1 ansökningar, blandade versaler och tekniska uttryck. Använd samma MatchnWork-namn och avsedd kontaktadress. Anpassa Tillbaka till Upptäck för företaget. Beskriv kort onboarding och manuell CV-väg korrekt; precisera lönecheck-löftet om tjänsten inte följer hela vägen.
- Klar när: Etiketter, produktlöften och kontaktvägar är konsekventa och sakligt riktiga.
- Tillägg från designaudit 2026-10-25 (DA-07 i `docs/DESIGN_AUDIT_2026-10-22_1.md`): en gemensam logotypkomponent (`components/brand-logo.tsx`, varianter full/märke och ljus/mörk) som används i marknadsnavigering och sidfot, på autentiseringssidorna, `/privacy`, ungdoms- och företagsnavigeringen och admin.
- Implementerat: Gemensam uppladdad logotyp och ikonpipeline samt avslutat namngivet textarbete: antal/singular/plural, rollriktiga tillbakalänkar, MatchnWork/kontaktadress, kort registrering och valfri CV-väg, sakliga produktlöften och konsekventa hjälp-/integritetsetiketter.
- Verifierat: Logotyp-/ikon- och MIME-kontroller enligt tidigare leverans; PR #175: genomläst textdiff, sju faktiska formatterarprov, navigation/manuellt CV, lint och bygge. PR #198: hjälp-/auth-/profilregressioner och produktions-HTML. Se `docs/D07_PRODUCT_COPY.md` och `docs/F12_F20_D07_HELP.md`.
- Återstår / blockerare: Inloggad visuell acceptans, fysisk mobil och tidigare logotyp-/appinstallationsacceptans. Den äldre uppgiften att övrig mikrocopy inte ingår ersätts av den levererade textdelen i PR #175. Kortet är För granskning, inte Klar.

<a id="d08"></a>
### D08 Gör tomvyer och sidbredder konsekventa

- [x] Klar
- Prioritet: P3
- Global ordning: 58
- Status: Klar
- Ansvarig: Max / Claude
- Branch/PR: `Max`; reservation 2026-11-09 före kodarbete. Införd i dev via [PR #193](https://github.com/vilgotdidrikson/youth-job-mvp/pull/193), merge `7a8d9fb` (commits `5af938b`, `22c578f`).
- Åtgärd: Visa ett relevant nästa steg i tom chattsida i stället för Välj en matchning när ingen finns. Samordna marginaler och innehållsbredder mellan upptäck, profil, ansökningar och chatt, med avsiktliga undantag för tvåspaltsvyer.
- Klar när: Tomvyer ger användbar väg vidare och layouten känns sammanhängande.
- Reproducerat före ändringen (driftsatt dev, DevStaging, 2026-11-09): en ungdom utan samtal såg ”Välj en matchning i inkorgen” i samtalsytan trots att inkorgen var tom; ett företag utan samtal fick ingen väg vidare alls. Chatten var 1680px bred och följde varken navigeringens eller företagsvyns ram; mobilvyerna hade 16/18px sidmarginal, 20–30px toppavstånd och chatten 540px bredd.
- Implementerat: Samtalsytan skiljer på tre lägen (`app/chats/page.tsx`): inga samtal ger ”Inga samtal ännu” med nästa steg – ungdom: Upptäck jobb och Se dina ansökningar; företag: Granska kandidater (`/company?view=kandidater`); samtal finns men inget valt ger ”Välj ett samtal”; under hämtning/fel visas inget i samtalsytan (inkorgen visar status). På mobil, där samtalsytan är dold, bär inkorgen samma nästa steg; på dator visas bara samtalsytans tomvy så att två tomvyer inte konkurrerar. Gemensamma sidramstokens i `app/styles/theme.css` (`--page-width` 1060px, `--page-width-wide` 1180px, `--page-gutter` 32/24/18px, `--page-top` 122/24px, `--page-width-mobile` 480px) används av upptäck, ansökningar och övriga enspaltiga `mobile-shell`-vyer, profil, notiser och chatt. Avsiktligt undantag: chatt och företagsvyn är tvåspaltiga och delar 1180px; chattens toppavstånd 102px behålls för helhöjdsytan. Ingen produktlogik, RLS eller migration ändrad.
- Verifierat (lokalt, ej i dev): TypeScript, ESLint för chatten och produktionsbygge. Chromium mot lokalt produktionsbygge kopplat till DevStaging med tillfälliga fiktiva QA-konton (två ungdomar, två företag, admin; alla raderade efteråt), 1280, 900 och 375px: ungdom och företag utan samtal får rätt nästa steg, företagets knapp öppnar kandidatvyn, ungdom med match ser ”Välj ett samtal”, inkorgens tomvy döljs på dator och visas med samma åtgärder på mobil, åtgärderna är 46px höga och ingen vågrät scroll. Uppmätt ram på `/swipe`, `/applications`, `/profile`, `/notifications`: 1060px/32px vid 1280, 24px vid 900, 18px/24px topp vid 375; `/chats` 1180px. Samma skript mot driftsatt dev reproducerade före-läget.
- Verifierat i driftsatt dev 2026-11-13 (Max / Claude): Chromium mot youth-job-mvp-dev.vercel.app med tillfälliga fiktiva QA-konton i DevStaging (två ungdomar, två företag, en fiktiv pausad annons med match och tre meddelanden), inloggning via UI, 1280, 900 och 375px, 50 av 50 kontroller godkända. Ungdom utan samtal ser exakt en tomvy med Upptäck jobb och Se dina ansökningar (dator: ”Inga samtal ännu”, mobil: inkorgens ”Dina matchningar landar här”), ingen kvarvarande ”Välj en matchning”. Företag utan samtal får Granska kandidater med länk till `/company?view=kandidater`. Ungdom med match ser ”Välj ett samtal” före val och kan öppna samtalet. Uppmätt ram: `/swipe` (upptäck efter onboarding), `/applications`, `/profile`, `/notifications` 1060px med 32/24/18px sidmarginal och 122/24px toppavstånd; `/chats` 1180px (480px på mobil). Ingen vågrät scroll i någon vy. Alla QA-konton, annonsen, matchen och samtalet raderades efteråt (kontrollerat: 0 kvar).
- Återstår / blockerare: Inget för kriteriet. Fysisk mobil ej testad (ligger i L08). Företagsvyns egna tomvyer och inline-stilar ligger kvar i DA-12. Ett nytt kontos `/swipe` visar först onboardingen, som har egen ram (1180px) och migreras sist i DA-12.

## Lansering, tidigare beslut och kompletterande verifiering

<a id="l01"></a>
### L01 Återställ ett godkänt produktionsbygge

- [x] Klar
- Prioritet: P1
- Global ordning: 1
- Typ: Konstaterad teknisk blockerare
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: [PR #48](https://github.com/vilgotdidrikson/youth-job-mvp/pull/48), `fix/l01-build-20261013`, införd i dev
- Åtgärd: Åtgärda det befintliga typfelet i app/login/page.tsx där sidans default-export har otillåtna props. Bevara inloggnings- och registreringsflöden och kontrollera aktuellt dev innan ändring. Detta är en separat uppgift från F01.
- Klar när: Produktionsbygget passerar och inloggnings-/registreringsvägarna fungerar efter ändringen.
- Implementerat: Återanvändbar AuthPage flyttad till components; login/signup exporterar giltiga routes utan specialprops. Äldre YouthOnboardingFlow flyttad ut från onboardingens routefil; kort onboarding behålls. Inga ändringar i formulärlogik, auth eller databassäkerhet.
- Verifierat: Hela `npm run build -- --webpack` passerar både separat och tillsammans med F01, inklusive typkontroll och 48 statiska sidor. Auth-route-regression och F01-regression passerar. Bytejämförelser visar bevarad formulär-/onboardinglogik. Riktad ESLint har 0 fel och 8 tidigare varningar i äldre onboardingkod. Vercel dev success. I driftsatt dev fungerar signup med vald företagsroll, växling signup/login och säker inloggning med befintligt ungdomstestkonto. Skyddad onboarding-rutt återgår korrekt till upptäck för kontot med redan färdig onboarding; skyddade profildelar öppnas.
- Återstår / blockerare: Ingen byggblockerare. Ny kontoregistrering och nya kontons hela onboarding har inte körts i denna leverans; ingår i L06/L07. Tidigare lintvarningar i äldre onboardingkod kvarstår men stoppar inte bygget.

<a id="l04"></a>
### L04 Färdigställ och verifiera anställningsbekräftelsen

- [x] Klar
- Prioritet: P1
- Global ordning: 12
- Typ: Befintligt flöde / tidigare beslut som ska verifieras
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/l04-recruitment-20261018`, [PR #66](https://github.com/vilgotdidrikson/youth-job-mvp/pull/66), införd i dev. Reserverad före kodarbete 2026-10-18. L04: status, rättelse, samtidighet och båda rollerna. F06: korrekt information om nuvarande kostnadsfria läge; framtida avgiftsbeslut återstår.
- Åtgärd: Inventera redan byggt flöde för företagets registrering, ungdomens bekräftelse eller invändning, slutstatus och historik. Förtydliga skillnaden mellan väntande och bekräftad anställning. Koppla fakturering först till beslutad utlösande händelse. Kontrollera tidigare beslutad åtgärd mot utebliven registrering och eventuell profilmarkering för bekräftat jobb; bestäm eventuell belöning separat innan den utlovas. Samordna med F06/F17.
- Klar när: Båda rollerna förstår och kan genomföra bekräftelse eller invändning. Status, historik och fakturautlösning överensstämmer; företaget kan inte ensamt skapa en felaktigt bekräftad anställning.
- Implementerat: Registrering/rättelse/godkännande binds till faktiskt visad befattning, startdatum och svarsstatus. Konflikter kräver omhämtning; direkt dubbelklick och dubbelsparande efter hämtningsfel skyddas. Tydliga registrerad/väntande/invänd/bekräftad-lägen, separat profil/CV-samtycke och exakta matchlänkar i sammanfattningar/notiser/påminnelser. Befintliga behörigheter och inaktiv fakturering bevarade.
- Verifierat: Reproducerad stale-approval-bugg före fix i QA-transaktion. 60 transaktionella DevStaging-kontroller passerar både före och efter införandet och rullas tillbaka. Dev-driftsättning av PR #66 har godkänd byggstatus; migration 20261018105704 införd enbart i DevStaging. Säkerhetsrådgivare: inga nya fynd. Faktiska formulärhandlers, referens-/länkval och recovery testas i test:recruitment-review. Befintliga recruitment/matching, TypeScript, riktad ESLint och webpack-produktionsbygge passerar.
- Återstår / blockerare: Inloggad testwebbläsarsession saknas; visuellt end-to-end-test av båda rollerna och fysisk mobil är inte godkända. Se docs/L04_F06_REVIEW.md.

<a id="l02"></a>
### L02 SMTP och tillförlitliga e-postutskick

- Uppföljning 2026-12-08: Vilgot / Codex, `codex/l02-n20-auth-cv-polish-20261208`. Inloggningen visar inte längre länken för att skicka ny bekräftelse. Funktionen nås via Hjälp och kontakt. Chromium vid 390 px verifierade vägen från inloggningen till hjälpen och det befintliga formuläret. Komponentproven för kontobekräftelse passerade utan utskick.

- Samlad leverans för granskning 2026-11-19: Vilgot / Codex, `codex/f26-l02-review-readiness-20261119`, reservation `4f65a6c`. Kontomejl och L03:s redan införda beständiga fakturamejlkö är samordnade i [docs/L02.md](L02.md). Reproducerat ohanterat kastat RPC-fel före mejlroutens felgräns; databas-/SMTP-konstruktion omfattas nu av ett tomt 503-svar. Tio nya faktiska routefall, riktig lokal SMTP/PDF och auth-/kontoregressioner passerar. TypeScript, riktad ESLint, diff-check och standardproduktionsbygge (69 sidor) passerar; befintlig metadataBase-varning kvarstår. Ingen migration, nytt externt utskick eller hosted konfigurationsändring. Kvar för acceptans: verklig registreringsbekräftelse, full lösenordsåterställning/adressbyteskedja, hosted konfigurationskontroll och upprepat godkänt fakturamejlprov enligt fyra konkreta testfall i L02.md. Kodleverans för granskning, inte ny verifierad drift eller Klar.

- Fortsättning reserverad före kodarbete 2026-11-19: Vilgot / Codex, `codex/f26-l02-review-readiness-20261119`, från aktuell dev `92b8069`. Samlad kodgranskning av kontomejl och L03:s införda beständiga fakturamejlkö, kvarvarande felhantering och acceptansprotokoll före För granskning. Öppna PR:er kontrollerade: endast äldre #40 mot master, ingen överlappande arbets-PR. Samordnas med F26; inga verkliga mejlutskick, SMTP-inställningar eller migrationer körs i denna etapp.

- Fortsättning reserverad före kodarbete 2026-10-27: Vilgot / Codex, `codex/l02-confirmation-flow-20261027`. Återanvänd Supabase Auth för ny bekräftelselänk, tydlig utgången-länkhantering och dubbelförsöksskydd. Användaren bekräftade att mejl från info@matchnwork.se når mottagaren och återställningslänken fungerar i dev efter rättad redirect-lista. Ingen ny automatiserad leveransverifiering påstås; obligatorisk verifiering aktiveras inte. Föregående leverans införd genom PR #135, merge 24e87fd.

- [x] Klar
- Prioritet: P1
- Global ordning: 14
- Typ: Tidigare beslutad funktion / återstående införande
- Status: Klar
- Granskning 2026-12-02: Godkänd för bekräftelse- och återställningsmejl samt testfaktura med PDF. Vilgot bekräftade mottagning och fungerande länkar i testinkorgen.
- Ansvarig: Vilgot / Codex
- Branch/PR: [PR #245](https://github.com/vilgotdidrikson/youth-job-mvp/pull/245), `codex/f26-l02-review-readiness-20261119`, kod `7774b09`, reservation `4f65a6c`. Publicerad för granskning mot dev, ännu inte införd i dev. Tidigare kontomejl: `codex/l02-auth-email-20261027`; fakturakö och tidigare Zoho-prov: L03. Senaste kodleverans och samlad acceptans finns i L02.md.
- Leverans 2026-11-09, Vilgot / Codex, `codex/n10-l02-l06-account-settings-20261109`, PR #186: tre kontodelar – lösenordsverifierat e-postbyte (N10), miljöriktig retur/väntande kontra serverläst e-poststatus och återförsöksspärr (L02), ägar-/avbrottskontroller och städning av isolerad verifieringssession utan upprepad ändring (L06). Nya faktiska SDK-/komponentprov, fem regressioner, TypeScript, riktad lint och bygge passerade. Före/efter-provet visar saknad lokal logout i tidigare lösenordsbyte. Ingen hosted konfiguration eller live-mejl ändrades/testades. Se `docs/N10_L02_L06_ACCOUNT_SETTINGS.md`. Notispreferenser, verklig bekräftelsekedja och övrig acceptans kvarstår; inte Klar.
- Åtgärd: Inventera befintlig e-postkod och konfigurera fungerande avsändare och leverans. Prioritera verifiering, återställning av lösenord och fakturautskick. Koppla mallar, leveransstatus och återförsök till rätt händelser och undvik dubbla utskick. Match- och meddelandemail är en senare del, med notispreferenser.
- Klar när: Kritiska mejl når testmottagare, länkar leder till rätt miljö och misslyckade eller upprepade försök hanteras spårbart.
- Leverans för bekräftelsefortsättningen: [PR #136](https://github.com/vilgotdidrikson/youth-job-mvp/pull/136), kod `c976d37`. Lokal verifiering redovisad nedan; verklig bekräftelsekedja återstår.
- Implementerat i bekräftelsefortsättningen: Publik ny bekräftelselänk via Supabase Auth, neutral mottagarstatus, samma miljös /login och 60 s lokal spärr. Registrering skyddas mot dubbelklick och avmontering; ingen session leder till bekräftelsesteg med tömda lösenord. Se docs/L02.md.
- Implementerat 2026-10-27: Explicit miljöriktig bekräftelseretur till /login, svenska bekräftelse-/återställnings-/e-postbytesmallar, lokala exakta returadresser och read-only hosted Auth-preflight utan känslig loggning. Inventering och anslutnings-/acceptanssteg i docs/L02.md. Inga hosted inställningar eller produktionsändringar.
- Fortsättning verifierad lokalt: Utökat test:auth-email kör installerad SDK och faktiska komponentcallbacks med simulerad transport: resend, neutral status, fel/taktgräns, dubbla klick, avmontering, autofill och 60 s väntetid/återförsök. Dubbelklicksprovet fallerar mot föregående komponent och passerar med rättningen. Account-recovery, riktad ESLint och standardproduktionsbygge med TypeScript/57 routes passerar (fiktiva publika Supabase-byggvärden). Inloggad registreringsbekräftelse och mobilvisuell kontroll återstår.
- Verifierat: test:auth-email kör faktiska auth-funktioner och installerad SDK mot simulerad HTTP i tre miljöer, negativa konfigurationsprov och mallkontroller. test:account-recovery, riktad ESLint och standardproduktionsbygge inklusive TypeScript/56 routes passerar (fiktiva publika Supabase-byggvärden). Verkliga utskick har inte körts.
- Inför produktion: Kontrollera produktionskonfigurationen enligt [L02.md](L02.md).

<a id="l03"></a>
### L03 Automatiserad fakturering vid bekräftad anställning
- Reserverad 2026-11-18 före kodarbete. Vilgot / Codex på `codex/f06-l03-hire-invoice-20261118` från dev `ccacdac`. Användaren beslutade 500 kr vid lansering och planerar 1 000 kr senare. F06 flyttas till Pågår. Arbetet omfattar introduktionspris, avgränsad testfakturering efter bekräftelse från båda parter och manuell betalningsavstämning i dev. Inga öppna PR:er.

- [x] Klar
- Prioritet: P1
- Global ordning: 15
- Typ: Tidigare beslutad funktion
- Status: Klar
- Granskning 2026-12-02: Godkänd i testmiljön: en testfaktura på 500 kr, skickad PDF och bekräftat mottagande. Skarp fakturering följer det separata aktiveringsbeslutet.
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/l03-billing-details-20261027`, reserverad före kodarbete. Första sammanhängande leverans: privata fakturauppgifter, företagsinställningar, servervalidering och skydd mot fel konto/överskrivning. Pris, betalningsvillkor, fakturagenerering och utskick återstår; inga betalningsåtaganden eller produktionsändringar.
- Åtgärd: Samla fakturauppgifter och fastställ pris, avgiftsutlösande händelse, betalningsvillkor och fakturamall innan skarp användning. Koppla bekräftad anställning till en unik faktura, PDF, e-post och administrativ betalningsstatus. Första versionen kan använda manuell betalningsavstämning. Hantera fel och rättelser utan dubbelfakturering. Premiumabonnemang och Swish Handel ingår inte i denna leverans.
- Klar när: En avsedd bekräftad testanställning ger exakt en testfaktura; mottagare, belopp och status är korrekta och flödet kan återförsökas säkert utan verkligt betalningsåtagande.
- Leverans: [PR #139](https://github.com/vilgotdidrikson/youth-job-mvp/pull/139).
- Implementerat: Privata fakturauppgifter i företagsinställningar, separat RLS-tabell, strikt validerad privat skrivfunktion med konto-/versionskontroll och föräldraradslås. Ägarskyddad, begränsad läsning; dubbelklicks-/konto-/timeoutskydd och bevarad autofill vid fel. Migration 20261027191313 införd i DevStaging. Ingen faktura, avgift, e-post eller produktionsändring. Se docs/L03.md.
- Verifierat: Faktiska DevStaging-rollbackprov för egna/andras/youth/anon, direkt skrivförbud, normalisering/validering/CRLF, version/dubbla create och kontoraderingscascade; noll QA-konton kvar. Installerad SDK och faktiska UI-callbacks med simulerad HTTP, profile-journey, company-navigation, riktad ESLint och standardbygge/TypeScript/57 routes passerar. Ingen faktisk browser-/mobil- eller parallell transaktionsverifiering påstås.
- Statusavstämning 2026-11-19: Testfakturering med belopp, mottagarsnapshot, PDF, e-postkö, rättelsespärr och administrativ avstämning är redo för granskning i dev. Gemensam uppföljning på `codex/f06-l03-invoice-review-20261119` gör fakturans läsfel synliga och möjliga att försöka igen från admin. DevStaging-proven för test och bankgiro passerade med fiktiva konton och rollback. Se [L03.md](L03.md) för tidigare verklig testleverans, provning och klicktest.
- Inför skarp fakturering: Det krävs skattebesked, slutliga säljar-/betalningsuppgifter, villkor, hantering av kreditering och bevarande samt separat beslut om aktivering.

<a id="n26"></a>
### N26 Stripe Checkout och avstämning för testfakturor

- För granskning 2026-12-09. Förberett kortbetalning för utfärdade fakturor med separat livekonfiguration och signerad avstämning. Behörighet, belopp, återförsök och dubbla aviseringar provades med fiktiva uppgifter. Verifiering med skarp konfiguration återstår.

- [x] Klar
- Prioritet: P2
- Global ordning: 15.1, samordnas med L03.
- Status: Klar
- Granskning 2026-12-02: Godkänd i Stripe Sandbox: betalning avstämdes och statusen fanns kvar efter omladdning.
- Ansvarig: Vilgot / Codex
- Leverans: Stripe Checkout för fiktiva företagsfakturor i [PR #247](https://github.com/vilgotdidrikson/youth-job-mvp/pull/247). Länkkontrollen rättad i [PR #249](https://github.com/vilgotdidrikson/youth-job-mvp/pull/249), driftsatt i dev som `6779ccf`. Regressionstest och verifiering i [PR #250](https://github.com/vilgotdidrikson/youth-job-mvp/pull/250).
- Klar när: Företaget kan öppna Checkout från sin testfaktura, genomföra testköpet med fakturans belopp och se automatisk avstämning i fakturavyn. Avstämningen ska höra till rätt testsession.
- Verifierat: Fiktivt köp på 500 SEK i Stripes sandbox. Fakturavyn visade **Betalning avstämd** vid återgång. DevStaging bekräftade belopp, betald status och samma testsession. Stripe-regressioner och lokala PostgreSQL-prov passerade. Se [granskningsprotokollet](REVIEW_2026-11-21_BATCH_2.md#n26--verifiering-av-testköp).
- Återstår: Granska testflödet och bocka av kortet. Skarp Stripe-aktivering hanteras separat.

<a id="l05"></a>
### L05 Säkerhet, blockering, rapportering och administration

- [x] Klar
- Prioritet: P1
- Global ordning: 21
- Typ: Verifiering och komplettering av befintlig funktionalitet
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/l05-moderation-security-20261026`, [PR #127](https://github.com/vilgotdidrikson/youth-job-mvp/pull/127), införd i dev som `136ad2195982e6f49ca42b2a8a0fc6fc346b29b7`. Slutlig verifiering och konfliktfix via [PR #128](https://github.com/vilgotdidrikson/youth-job-mvp/pull/128), dev `0023105f62748cea2c32e9175c2244ed44bde57e`, verifierad READY på dev-aliasen.
- Åtgärd: Inventera blockering, rapportering, företagsverifiering och adminhantering innan ny kod skrivs. Kontrollera att rapporter kan följas upp och att blockering påverkar kommunikation som avsett. Kör negativa åtkomsttester med egna ungdoms- och företagskonton: andra profiler, ansökningar, privata CV/video, matchningar och chattar samt pausade/stängda jobb. Lägg till verkligt saknade delar och bevara RLS.
- Klar när: Obehörig åtkomst nekas, rapporter kan hanteras av rätt administratör och blockerade konton kan inte fortsätta den kommunikation som spärren avser.
- Tillägg 2026-10-18 (F26/N19): Verifiera att företaget bara når jobbspecifikt ansökningsunderlag, inte hela jobbprofilen. Testa verkliga API-/RPC-svar, direkta databasfrågor/RLS och privata CV-/videolänkar med anonym, fel företag och fel jobb/ansökan. Kontrollera även äldre alternativa åtkomstvägar och AI-belägg: inga privata utkast, råa textsamtal, avvisade AI-förslag, orelaterade profilfält eller exakt bostadsadress i strukturerat underlag. Original-CV kan innehålla kontaktuppgifter och ska motsvara ungdomens granskade delning. Dold UI är inte åtkomstkontroll. Kontrollerna är nu genomförda enligt verifieringen nedan.
- Implementerat: Blockrelation skyddad mot utomstående, rapportmålets åtkomst kontrollerad, samtidiga rapporter/beslut idempotenta, slutligt beslut låst och interna adminanteckningar skyddade. Adminvy med aktiva/avslutade ärenden, uttrycklig spara/avbryt, sparad anteckning och bevisreferenser. Kontobyte/dubbelklick/sena svar hanteras. Videouppspelning flyttad till ocachad serverväg med aktuell användar-RLS före/efter filhämtning; separat migration stänger direkt Storage-läsning efter serverpublicering. Se [L05-verifiering](L05.md).
- Verifierat: Bygge inklusive TypeScript (56 routes), riktad ESLint, moderation-/SDK-/videotester och tolv SQL-testgrupper med rollback, inklusive pausat/stängt/opublicerat jobb. Riktiga HTTP-anrop: 49 godkända kontroller med privata CV-bytes, 5 MB strömmad video, direkt Storage nekad, blockering och adminbeslut. Ett efterföljande anrop reproducerade API-retry med 40001; båda funktionerna rättade till PT409 genom migration 20261027082053. Därefter passerade tolv riktade HTTP-kontroller, inklusive båda faktiska 409-svaren, dubbelsidig avblockering och nekad företags-CV-API. Båda batcherna städade; noll testkonton/rapporter verifierat 2026-10-27. Migrationerna 20261026141513, 20261026214719 och 20261027082053 införda endast i DevStaging. Se docs/L05.md.
- Återstår / blockerare: Full fysisk mobil-/skärmläsarkontroll och kompletta inloggade resor ligger kvar i L07/L08. Redan nedladdade bytes och tidigare utfärdade CV-bearerlänkar återtas inte omedelbart vid blockering. Befintliga rådgivarvarningar hör till sina övriga uppgifter. Detta är dokumenterade avgränsningar, inte godkända tester av dessa delar.

<a id="l06"></a>
### L06 Verifiera kontots grundläggande fel- och återställningsvägar

- För granskning 2026-12-08. Kontoinställningar och skyddade adminflöden är uppdaterade enligt kontobeslutet. Befintliga kontroller för identitet, behörighet och sessionsstatus ingår i regressionstesten inför släppet.

- Leveransavstämning 2026-11-12: PR #189/#191 tillför isolerad tvåfaktorsverifiering vid kontoändring, radering och export; #199 verifierar faktisk logout/radering inklusive utkast och filer; #200 verifierar återläsning efter osäkert inställningssparande. Se respektive N10-protokoll och `docs/N09_L09_L06_LIVE_CV.md`. Fysisk autentiseringsapp, SMTP-kedja och full webb-/mobilacceptans kvarstår. Status För granskning bevaras.

- Leverans 2026-11-12, Vilgot / Codex, `codex/n10-l06-l13-indicator-preferences-20261111`: kontosparade olästmarkeringar (N10), kontobunden sparning och återläsning efter osäkert svar (L06), egen sluten inställningsprojektion i exporten (L13). Lokala regressioner, TypeScript, lint, bygge och 23 faktiska DevStaging-kontroller passerar. Se `docs/N10_L06_L13_INDICATOR_PREFERENCES.md`. Inloggad browser/fysisk mobil och övriga kortkriterier återstår; inte Klar.

- [x] Klar
- Prioritet: P1
- Global ordning: 22
- Typ: Verifiering och komplettering
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/l06-account-recovery-20261027`, remote-branch och ansvar publicerade 2026-10-27 före kodarbete; bas dev `0023105`; kodcommit `8b8fe840e44fe8f3c8453098b082d2e4094aff76` (GitHub). Verifieringsprotokoll i `docs/L06.md`.
- Leverans 2026-11-09, Vilgot / Codex, `codex/n10-l02-l06-account-settings-20261109`, PR #186: tre kontodelar – lösenordsverifierat e-postbyte (N10), miljöriktig retur/väntande kontra serverläst e-poststatus och återförsöksspärr (L02), ägar-/avbrottskontroller och städning av isolerad verifieringssession utan upprepad ändring (L06). Nya faktiska SDK-/komponentprov, fem regressioner, TypeScript, riktad lint och bygge passerade. Före/efter-provet visar saknad lokal logout i tidigare lösenordsbyte. Ingen hosted konfiguration eller live-mejl ändrades/testades. Se `docs/N10_L02_L06_ACCOUNT_SETTINGS.md`. Notispreferenser, verklig bekräftelsekedja och övrig acceptans kvarstår; inte Klar.
- Åtgärd: Kontrollera registrering, verifieringsmejl, glömt lösenord, säkert lösenordsbyte, utloggning och utgången session. Inventera kontoradering och rätta eventuella luckor. Hantera privata dokument och video vid radering. Genomför känsliga tester med egna konton och enligt autentiseringsverktygets regler; begär aldrig lösenord i chatten. Utökade kontoval ligger i N10.
- Klar när: Användaren kan återfå åtkomst och förstå fel utan att fastna. Sessioner och eventuell radering får det avsedda, verifierade resultatet.
- Tillägg 2026-10-19: L13 preciserar säker självbetjäningsradering och ny autentisering före export/radering. Inventera och återanvänd befintlig raderingsfunktion; verifiera även återkallad åtkomst/sessioner och faktiska filer. Vanliga lagringstider i L12 är inte i sig skäl att neka tidigare radering.
- Implementerat: Samlad förstärkning av konto-/återställningsflöden. Sessionsgeneration skyddar mot sena svar efter logout/kontobyte/avmontering; läsning har tidsgräns och verkligt nytt försök. Tillfälliga serverfel raderar inte delad session, och gamla Auth-svar loggar inte ut ett nyare konto. Logout-fel hanteras av anroparna. Isolerad lösenordsbekräftelse, robust återställningsläsning, ett lösenordsbyte vid dubbelklick, separat logout-retry efter sparat lösenord, kontobunden recovery och autofyllningssäker begäran om länk. Bekräftelsemejlets fallback hanterar olika miljöinställningar. Befintliga formulär/designtokens återanvänds. Se [L06](L06.md).
- Verifierat: Fel med gammalt profilsvar efter SIGNED_OUT reproducerat före fix. Faktiska klient-/hook-callbacks testade för logout, kontobyte, timeout/retry, avmontering och recovery; tjänstekontrakt och isolerad lösenordsbekräftelse testade. Moderation-regression passerar. 18 riktiga DevStaging/dev-HTTP-kontroller: lösenordsbyte, nekat gammalt lösenord, spärrad refresh-token efter logout samt säker kontoradering med privat PDF och nekad åtkomst efteråt. Engångskonto/filer städade och noll kvar bekräftat. Det är backend-HTTP och styrda klienttester, inte verklig mejlleverans.
- Återstår / blockerare: Verklig testinkorg/SMTP-leverans och hela återställningslänken inklusive redirect, använd/utgången länk och eventuell e-postbekräftelse (L02/L14), samt full inloggad webb-/mobil-/flerflikskontroll (L07/L08). Access-token kan leva till utgång efter logout; inga nya RLS/sessiongrants införda. DevStaging kräver för närvarande inte e-postbekräftelse; konfigurationen är inte ändrad. L06 markeras inte Klar.

<a id="l09"></a>
### L09 Verifiera CV-uppladdning och PDF-layout
- Reserverad före verifieringsarbete 2026-11-18. Vilgot / Codex på `codex/n08-n09-l09-live-acceptance-20261118` från dev `122eac2`. Prova manuellt CV utan AI, privat kontoutkast i separata webbläsarsessioner och faktiskt genererad och uppladdad PDF med fiktivt ungdomskonto i driftsatt dev. Tidigare delningsprov ingår som befintlig evidens. Inga öppna PR:er.

- [x] Klar
- Prioritet: P2
- Global ordning: 45
- Typ: Verifiering och eventuell designförbättring
- Status: Klar
- Slutverifierat 2026-11-18 i driftsatt dev `122eac2`. Den uppladdade ensidiga filen och det tresidiga exporterade CV:t öppnades via den egna dev-profilen och matchade originalen byte för byte. Layout granskad med Poppler och PDF.js. Alla 36 erfarenhetsstycken, svenska tecken, merittext, språkavsnitt och sidnummer fanns kvar, utan klippt text eller en ensam rubrik. Tidigare delningsprov [#178](https://github.com/vilgotdidrikson/youth-job-mvp/pull/178) täcker rätt företag före match och nekad åtkomst för främmande roller. [PR #229](https://github.com/vilgotdidrikson/youth-job-mvp/pull/229)
- Ansvarig: Vilgot / Codex
- Branch/PR: PDF-layout [PR #117](https://github.com/vilgotdidrikson/youth-job-mvp/pull/117); CV-kedja #176/#177; delningsacceptans [PR #178](https://github.com/vilgotdidrikson/youth-job-mvp/pull/178); sparåterhämtning [PR #196](https://github.com/vilgotdidrikson/youth-job-mvp/pull/196); backendacceptans [PR #199](https://github.com/vilgotdidrikson/youth-job-mvp/pull/199). Införda i dev.
- Åtgärd: Kontrollera uppladdat PDF-CV, behörig visning före match och exporterat CV. Granska faktisk PDF-layout med kort och långt innehåll, sidbrytningar, svenska tecken och läsbarhet. En startad nedladdning räcker inte som layoutverifiering.
- Klar när: Uppladdat och genererat CV kan öppnas av rätt användare och PDF:en är läsbar utan klippt text eller felaktiga sidbrytningar.
- Tillägg 2026-10-18 (N19/N21): Förhandsvisa den faktiskt delade CV-versionen, även uppladdad original-PDF med mejl, telefon eller bostadsadress. Förklara att sådant innehåll blir synligt i dokumentet och låt ungdomen byta/rätta filen före delning; dold kontaktsektion räcker inte. Påstå inte automatisk PDF-maskning. Testa behörighet och att dokumentet motsvarar delningsförhandsvisningen; detta tillägg är inte verifierat ännu.
- Implementerat: Separat ren PDF-mall och texttolkning som bevarar fristående rubriker och inledande profiltext; namn från exportens namnargument utan att ta bort avvikande första textrad. Rubrik och inledande styckerader hålls ihop, långa namn radbryts utan automatisk avstavning, sida/antal och namn på fortsättningssidor. Inbäddad Inter (statiska 400/600 från befintlig licensierad font) och 11 pt brödtext med återhållna varumärkesfärger. PDF-motorn laddas först vid export. Exporterna körs i ordning med förnyad glyphdata så upprepade/samtidiga exporter inte kan förvanska extraherbar text. Auth och hämtning av verifierad erfarenhet bevaras.
- Verifierat: Före/efter-PDF:er med fiktiv Åsa Öberg; tidigare förlust av fristående PROFIL/SPRÅK/ENSAMRUBRIK och felaktig jättestor namnrubrik reproducerad. test:cv-pdf kör riktiga PDF-exporter och PDF.js: 1, 2 och 4 sidor, svenska tecken, långa namn/URL:er, samtliga slutmarkörer, text-/sidgränser, inga ensamma avsnittsrubriker, upprepade och parallella exporter, auth-/historikfel och tomtext. Fontintegritet och licens kontrolleras. Slutliga korta/rubrikseparerade PDF:er samt alla fyra stressidor renderade med Poppler och granskade visuellt; jämförelse även med PDFium. Inter är inbäddat enligt pdffonts. test:application-disclosure, test:cv-quality, test:local-fonts, riktad ESLint och standardbygge med TypeScript passerar.
- Leveransavstämning 2026-11-12: Faktisk uppladdning/ägarvy i #176/#177, 42 företags-/delningskontroller i #178 och 43 paketkontroller i #199; nya spar-/förhandsvisningsskydd i #196. Kontrollerna ersätter inte fysisk mobil eller full acceptans av den senaste UI-versionen.
- Fortsatt verifiering i andra kort. Fysisk mobil och Safari följs upp i [L08](#l08).

<a id="l08"></a>
### L08 Verifiera mobil, tangentbord och kartinteraktion

- [x] Klar
- Prioritet: P1
- Global ordning: 46
- Typ: Slutverifiering och korrigering
- Status: Klar
- Granskning 2026-12-02: Godkänd enligt teamets rapporterade fysiska tester. Se det samlade protokollet för verifieringsunderlag.
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/l08-browser-verification-20261028`, reserverad före arbete 2026-10-28. Avgränsad inloggad Chromium-verifiering på 375/768/1280 px, tangentbord/native-dialog, kartans WebGL/reservvy och nödvändiga korrigeringar. Fiktiva QA-konton i DevStaging; ingen aktivering av gallring, riktiga rekryteringar eller produktion. Fysisk mobil/virtuellt tangentbord kan inte räknas som verifierat genom viewportemulering. Öppna PR:er kontrollerade.
- 2026-11-09: Fortsatt egen chattdel i PR #182 (`codex/l08-chat-recovery-20261109`): konto-/samtalsisolering, avbrutna läsningar med timeout/återförsök och bevarade textutkast med samma meddelande-id vid osäkert sändningssvar. `test:chat-recovery`, sex berörda regressioner, TypeScript, riktad lint och bygge passerade; SDK/komponentprov har simulerad transport. Se `docs/L08_CHAT_RECOVERY.md` för före/efter-prov och avgränsningar. Inloggad browser/fysisk mobil/live-RLS återstår; huvudpunkten inte Klar.
- Åtgärd: Kontrollera alla centrala vyer i verklig mobil viewport och relevanta riktiga mobilwebbläsare: navigation, formulär, bildbeskärning/zoom/dragning, chatt med öppet tangentbord och video. Kontrollera fokus och tangentbordsanvändning. Testa kartpins, zoom och geografisk interaktion i miljö med WebGL, samt reservvy. F23/F24 och designpunkterna beskriver kända förbättringar; ytterligare fel dokumenteras separat.
- Klar när: Kärnflödena går att använda på mobil och med tangentbord utan dolda kontroller, horisontellt spill eller blockerande kartfel.
- Implementerat: [PR #145](https://github.com/vilgotdidrikson/youth-job-mvp/pull/145), reproducerbar dev-låst browserlöpare, kontoskopade fiktiva fixtures, seed-fråga utan adminsteg och automatisk kontostädning. Ingen produktkod-/schema-/behörighetsändring. Se docs/L08_BROWSER.md.
- Verifierat: 153 verkliga Chromium-kontroller passerar för båda rollerna: inloggning, profilinställningar vid 375/768/1280 px, native-modal/Tab/Escape/fokus, fel lösenord/dubbelklick/tömning, WebGL-canvas/nio pins/tangentbordsaktivering och framtvingad reservlista. Overifierade egna annonser dolda även via direkt Data API från ungdom. Slutprotokoll och tidigare avbrutna försök finns i docs/L08_BROWSER.md. Efterkontroll: noll QA-konton/annonser/adminmedlemskap. Riktad ESLint/diff-check passerar.
- Återstår / blockerare: fysisk mobil/Safari/skärmtangentbord, chatt/video/bildinteraktion, kartzoom/geolokalisering/kluster/full popup, skärmläsare/bakåt-Tab, kontobyte/flerflik och lyckad UI-radering. Viewport/headless med SwiftShader är inte fysisk mobil; L08 låg då kvar på Pågår.
- För granskning 2026-11-22: Kartans popup kan öppnas med tangentbord och stängas med Escape med återställt fokus. Kartan respekterar minskad rörelse. Komponentregressioner godkända och webbläsarprovet utökat. Fysisk mobil och ny inloggad webbkörning återstår före Klar. Se `docs/REVIEW_F12_L07_L08_L17_DA04.md`.

<a id="l07"></a>
### L07 Verifiera hela rekryteringskedjan i driftsatt dev

- [ ] Klar
- Prioritet: P1
- Global ordning: 47
- Typ: Slutverifiering
- Status: För granskning
- Granskning 2026-12-02: Anställnings- och fakturaflödet godkändes i testmiljön. Samlad acceptans väntar på omprov av meddelanden enligt [D02](#d02).
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/f12-l07-l08-l17-da04-review-20261122`
- Åtgärd: Kör med egna fiktiva konton: ny ungdom och nytt företag, verifiering före/efter adminbeslut, annonsutkast/AI/bild/publicering/redigering/paus/stängning, intresse före/efter CV, kandidater/filter/CV före match/analys/beslut, match/chatt/video/notiser och bekräftad eller invänd anställning med testfaktura. Kontrollera kvarstående och återkommande status efter omladdning. Dokumentera faktiskt testat och skilj verktygsproblem från produktfel.
- Klar när: Kärnflödet fungerar genom båda rollerna och admin utan verkliga ärenden eller betalningar; inga öppna blockerande fel återstår.
- Tillägg 2026-10-18: Verifiera ungdomens delningsförhandsvisning mot företagets faktiska jobbspecifika underlag och nätverkssvar. Praktiska fakta ska gå att läsa utan AI. Testa låg/okänd matchning, avstå/ingen video och kamera-/uppladdningsfel: ansökan skickas och förblir synlig. Kontrollera att arbetsplatsens adress/flera adresser fortsatt fungerar i annons och karta. Ingen generell Mer om kandidaten-vy får exponera hela jobbprofilen. N22/N23 gäller; testfallen är ännu inte genomförda.
- Implementerat: Reproducerbart rekryteringsprov i `scripts/test-recruitment-chain-dev.sql`.
- Verifierat: Tolv kontroller passerade mot driftsatt DevStaging med fyra fiktiva roller. Separat syntetisk anställning och testfaktura passerade. Fullt sammanhängande webbläsarprov återstår före Klar.
- Återstår före Klar: Inloggad webbacceptans enligt protokollet.
- För granskning 2026-11-22: Tolv kontroller passerade mot driftsatt DevStaging med fyra fiktiva roller. Separat syntetisk anställning och testfaktura passerade. Fullt sammanhängande webbläsarprov återstår före Klar. Se `docs/REVIEW_F12_L07_L08_L17_DA04.md`.

<a id="l17"></a>
### L17 Samlad inloggad acceptans av levererade punkter

- [ ] Klar
- Prioritet: P1
- Global ordning: 47.1
- Typ: Samlad verifiering, beställd av användaren 2026-11-12
- Status: För granskning
- Granskning 2026-12-02: Övrig granskning avslutad enligt Vilgots besked. Fyra underkända flöden är rättade på arbetsbranchen och väntar på omprov i driftsatt dev. Se [protokollet](REVIEW_F12_L07_L08_L17_DA04.md#releasegranskning-2026-12-02).
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/f12-l07-l08-l17-da04-review-20261122`
- Åtgärd: Gör ett samlat test i driftsatt dev av de punkter som är byggda och införda men väntar på inloggad acceptans, i stället för ett separat testtillfälle per kort. Använd ett verifierat fiktivt QA-företag, minst två fiktiva QA-ungdomar och en QA-admin. Gå igenom varje kort med status För granskning samt de delar av F26, N19 och F12 vars återstående arbete är inloggad webb-/mobilkontroll eller verklig modellkörning. Notera per kort vad som faktiskt provades, resultat och eventuella fel. Fel som hittas rättas under respektive kort, inte här.
- Klar när: Varje berört kort har ett dokumenterat utfall (godkänt, underkänt med felbeskrivning eller ej testbart med orsak), och de kort vars kriterium Klar när är uppfyllt har fått status Klar av sin ägare. Inga QA-konton, annonser eller filer finns kvar efter testet.
- Samordning: Kompletterar [L07](#l07), som verifierar den sammanhängande rekryteringskedjan, och [L08](#l08), som kräver fysisk mobil och Safari. L17 ersätter inte dessa kriterier och ändrar inte andra korts ägare eller status. Verifiering av QA-företaget görs av behörig admin med ordinarie granskningsfunktion; inga beständiga adminmedlemskap skapas för testet.
- Ingår uttryckligen från leveranser 2026-11-12: delningsval för sparade kompletteringssvar och färre följdfrågor i en senare ansökan (F12/N19, `docs/F12_N19_SAVED_ANSWERS.md`) samt verklig modellbedömning med fiktiva CV enligt F26:s klart-kriterier.
- Implementerat: Acceptansprotokoll med 42 dokumenterade utfall i `docs/REVIEW_F12_L07_L08_L17_DA04.md`.
- Verifierat: Samlat protokoll omfattar alla 41 tidigare granskningskort och F12. Det redovisar faktiska DevStaging-prov, lokala regressioner och specifika återstående inloggade prov per kort. Status Klar på andra kort sätts av respektive ägare.
- Återstår före Klar: Inloggad webbacceptans enligt protokollet.
- För granskning 2026-11-22: Samlat protokoll omfattar alla 41 tidigare granskningskort och F12. Det redovisar faktiska DevStaging-prov, lokala regressioner och specifika återstående inloggade prov per kort. Status Klar på andra kort sätts av respektive ägare. Se `docs/REVIEW_F12_L07_L08_L17_DA04.md`.
- Inloggad webbgranskning 2026-11-23 (Max / Claude): Utfall per kort finns i [granskningsprotokollet](REVIEW_F12_L07_L08_L17_DA04.md#inloggad-webbgranskning-2026-11-23-max--claude). 23 kort är godkända i de delar som provades, och 3 är underkända (N25, N06, N20). Resten är ej testade och har orsak angiven. QA-data är städad (0 konton, 0 annonser, 0 adminmedlemskap kvar). Status Klar på andra ägares kort är inte ändrad.

<a id="l10"></a>
### L10 Lanseringsmiljö, domän och drift

- [ ] Klar
- Prioritet: P1
- Global ordning: 60
- Typ: Tidigare planerad lanseringsförberedelse
- Status: För granskning
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/l10-release-integration` / #263
- Åtgärd: Koppla vald domän och företagsanpassat Vercel-upplägg när det är dags för skarp lansering. Kontrollera separata dev-/produktionsmiljöer, variabler, autentiseringens redirect-adresser, e-postlänkar, tillämpliga migrationer och privata lagringsbehörigheter. Ordna felövervakning, ansvar för support och en konkret återställningsväg. Visa enbart priser och tjänster som gäller vid lanseringen.
- Klar när: Skarp miljö är korrekt konfigurerad, kärnflödet röktestas på rätt domän och teamet kan upptäcka och återställa ett misslyckat släpp.
- Tillägg 2026-10-19: L14 är lanseringsberoende för rätt avtalspart, Vercel Pro/DPA och granskade leverantörs-/AI-inställningar. Uppgradering eller ett nytt konto innebär inte automatiskt GDPR-efterlevnad.
- Implementerat: Releasekandidaten kombinerar `dev` med väntelistan, administrationen, avregistreringen och demon från `master`. Lanseringsläget styrs med `MATCHNWORK_LAUNCH_MODE`. När appen öppnas ersätter den väntelistans startsida och nya anmälningar stängs. Befintliga avregistreringslänkar är fortsatt tillgängliga.
- Verifierat 2026-12-08: Lokala kontroller av väntelistans validering och exportformat, åtkomstgränsen i båda lägena, demon, kartan och kontrollen för återställning passerade. Separat databaskontroll på Main gav 16 av 16 godkända schemakontroller. Regressionstestet för anmälnings-API:t verifierade att samma giltiga formulär accepteras i vänteläge och avvisas innan databasanrop i öppet läge.
- Återstår före Klar: Slutkontroll av produktionskonfiguration och aktiva avtalsversioner, beslut om aktivering och röktest på produktionsdomänen efter släppet.
- Efter publicering kontrolleras att startsidan, registreringen och de publika jobbsidorna går att öppna. Röktestet följs upp i [release-PR #263](https://github.com/vilgotdidrikson/youth-job-mvp/pull/263).

## Avgränsningar och beslut som återstår

- Premiumfunktioner och abonnemangsbetalning kommer senare. Fakturering vid anställning ingår i den aktuella affärsmodellen.
- Kandidatdatabas, privatpersoners småjobb och en separat mobilapp ingår inte i denna utvecklingsperiod. Ny logik ska ändå gå att återanvända i framtida mobilapp.
- Besluta exakt anställningsavgift, fakturauppgifter/betalningsvillkor, avgiftsutlösande status och eventuell ungdomsbelöning innan skarpa belopp eller löften publiceras.
- Video gallras efter 14 dagar från skickandet enligt L12. Övriga mediagränser och hantering av delningar efter ersättning/radering återstår. Video ska omfattas av åtkomstkontroll, hjälp/integritetsinformation och rapportering.
- Testning av externa utskick, känslig kontohantering och administration sker bara med egna testkonton och tydligt märkta testuppgifter.

## Profil, relevans och matchningskvalitet – beställt 2026-10-18

<a id="n17"></a>
### N17 Gemensamma jobbtyper med fria annonstitlar

- [x] Klar
- Prioritet: P1
- Global ordning: 13.1
- Status: Klar
- Ansvarig: Codex
- Branch/PR: `codex/n17-job-categories-20261018`, [PR #75](https://github.com/vilgotdidrikson/youth-job-mvp/pull/75), kodcommit `07be8228c0b83f2aeab380b13f01d4e939113b33`. Reservation publicerad före kodarbete.
- Åtgärd: Behåll egen titel; föreslå rättningsbar gemensam jobbtyp från rollens titel/beskrivning, aldrig enbart företagets bransch. Använd stabila kategori-ID:n och synonymer i annons, profilönskemål och filter. Hantera äldre fria kategorier utan dataförlust, osäkra förslag och roller som ännu saknas.
- Klar när: Cafémedarbetare, caféjobb och cafépersonal hittas genom samma val Caféarbete; barista behåller sin inriktning. Ekonom på café blir inte caféarbete. Rättat förslag bevaras vid redigering/kopia/omladdning; okänd roll försvinner inte från flödet.
- Specifikation: `docs/PROFIL_OCH_RELEVANS.md`, beslutad 2026-10-18.
- Implementerat: Gemensam katalog med 15 stabila kategori-ID:n/synonymer, fri titel och rättningsbar valfri klassificering (högst tre roller). Rättat/uttryckligt tomt val bevaras vid AI, kopiering, redigering och omladdning. Samma begrepp används i profilönskemål, filter och synonymtolkning; originaltexter bevaras. Additiv migrering `20261018174543_n17_job_categories.sql` införd i DevStaging. Se [N17.md](N17.md).
- Verifierat: Kategoritester med verkliga komponentcallbacks/discovery-logik, annonskopiering, arbetsplatser, företagsnavigation, matchning, profilflöde, följdfrågor och analysarbetare passerar; TypeScript och berörd ESLint passerar. DevStaging-rollbackprov verifierar kategorigränser, ägare/främmande användare, kompatibla profiler och sparning av ID:n/fritext. Säkerhetsrådgivare oförändrad (33 WARN, 8 INFO). Webpack-build passerar med 50 sidor. PR #75 publicerad mot dev.
- Återstår / blockerare: Inloggad visuell kontroll av publicering, AI/rättning, kopia/omladdning, befintlig annonsredigering, profilönskemål och filter på mobil/dator. Försiktiga regler kan lämna äldre breda eller okända roller under Övriga jobb tills företaget rättar; ingen titel/fritext masskrivs om. N18:s sortering/paginering är separat.

<a id="n18"></a>
### N18 Relevant och varierat jobbflöde

- [x] Klar
- Prioritet: P2
- Global ordning: 13.2
- Status: Klar
- Ansvarig: Codex
- Branch/PR: `codex/n18-feed-relevance-20261019`, [PR #79](https://github.com/vilgotdidrikson/youth-job-mvp/pull/79). Reservation publicerad före kodarbete.
- Leverans 2026-11-09, Vilgot / Codex, `codex/n06-f19-n18-discovery-20261109`, PR #184: tre sammanhängande funktionsdelar – jämförbart lönefilter (N06), lokala filterval med atomär tillämpning/avbryt (F19), strukturerad arbetstidsrelevans och direkt fortsatt kortflöde efter första sidans beslut (N18). Före/efter-prov reproducerar tom lista efter 20 val. Nya faktiska domän-/callbackprov, sju regressioner, TypeScript, riktad lint och bygge passerade. Ingen ny lagring/AI/RLS eller visuell ombyggnad. Se `docs/N06_F19_N18_DISCOVERY.md`; inloggad browser/mobil och faktisk kart-/fokusverifiering återstår. Inte Klar.
- Åtgärd: Bygg vidare på N17: uttryckliga filter är hårda val; profilönskemål, plats och känd tillgänglighet ger mjuk prioritering. Ovisade annonser, publiceringstid och variation mellan företag styr därefter. Behåll spärrar för tidigare val/ansökningar; ingen automatisk återvisning/lyft vid anställning eller textredigering. Visa begriplig anledning till relevans.
- Klar när: Tom profil kan upptäcka jobb och nybörjare utesluts inte för saknad erfarenhet. Filter respekteras, resultat/paginering är stabila, flera arbetsplatser räknas en gång och ett företag tar inte över flödet. Sparade jobb fungerar separat. Inga betalda lyft aktiveras.
- Specifikation: `docs/PROFIL_OCH_RELEVANS.md`, beslutad 2026-10-18.
- Implementerat: Återanvändbar sortering med ovisat först, relevans, första publicering och företagsrundor; hårda filter före sortering och direktlänkar. Stabilt urval med 20 poster per steg och återställning på ursprunglig plats om ett val misslyckas. Privata första kortvisningar och bortval före CV, med RLS/kolumngrants; tidigare val/utkast förblir uteslutna. Saknad erfarenhet spärrar inte. Inga betalda lyft i upptäcktsflödet; sparade jobb separata. Förklaringar från egna önskemål/ort och endast uttryckligen kända arbetstider. `first_published_at` skyddas av servertrigger; historiskt publicerade jobb använder skapandetid som approximation. Nyckelbaserad hämtning undviker API:s standardgräns. Kontrakt: `docs/N18.md`. Migration `20261019093616_n18_discovery_history.sql` införd i DevStaging 2026-10-19.
- Verifierat: Produktionsbygge (50 routes), TypeScript, riktad ESLint, `test:job-discovery`, `test:job-categories`, `test:job-workplaces`, `test:job-copy` och `test:profile-journey` passerar. Testerna kör faktisk sortering/historiktransport (1 201 ID:n), simulerade synlighets-API:er och fel/återförsök. Rollbacktest i DevStaging med befintliga fiktiva QA-identiteter verifierar ägande, nekad företags-/annan ungdomsåtkomst, kolumnbehörigheter, idempotens, serverdatum, oföränderlig första publicering vid redigering/paus/återöppning och FK-radering; inga testdata lämnas kvar.
- Återstår / blockerare: Inloggad visuell kontroll på mobil/dator av filter, kort/synlighetsmätning, sparade jobb, flera sidor, omladdning, för-CV-bortval och verkligt nätverksfel. Kontrollera också första publicering efter företagsverifiering i fullständigt UI-flöde. Kartmarkörer/förhämtade poster räknas inte som visade. Hela urvalet hämtas i klienten; serverbaserat urval behövs vid större volym. Ingen transaktionsögonblicksbild över hämtningens SQL-sidor.

<a id="f26"></a>
### F26 Granska matchningens rättvisa och faktaunderlag

- Samlad leverans för granskning 2026-11-19: Vilgot / Codex, `codex/f26-l02-review-readiness-20261119`, reservation `4f65a6c`. Hela F26-kriteriet är kopplat till befintlig implementation och konkreta kvarvarande acceptanstest i [docs/F26.md](F26.md). Reproducerat att ”Jag kommer i tidningen varje vecka” gav belägg för Punktlig; Unicode-medveten ordgräns stoppar nu längre ord, med tre nya regressionsfall. Engine 14 för nya beräkningar; inga gamla ansökningar skrivs om. PDF-testets temporära sökväg fungerar nu även på Windows. Matching/fairness, 20 snapshotfall, disclosure, followup-batch, assessment-progress, arbetartest och 34 avståndskontroller passerar, liksom TypeScript, riktad ESLint, diff-check och standardbygge (69 sidor). Ingen migration, schema-/RLS-ändring, verkligt modellanrop eller nytt dev-acceptanstest. Inloggad flerparts-/fil-/mobilacceptans, verklig modell-/metodgranskning och rättelse/samtidighet återstår i L17; rättsliga/leverantörsbeslut i L14/L15. Kodleverans För granskning, inte Klar.

- Fortsättning reserverad före kodarbete 2026-11-19: Vilgot / Codex, `codex/f26-l02-review-readiness-20261119`, från aktuell dev `92b8069`. Samlad granskning mot hela F26-kriteriet, kvarvarande lokala rättelser och explicit acceptansprotokoll före För granskning. Tidigare leveranser och ägare bevaras. Öppna PR:er kontrollerade: endast äldre #40 mot master, ingen överlappande arbets-PR. Samordnas med L02 som andra huvudkort i användarens beställda tvåkortsetapp. Inga skarpa modell-/persondataanrop eller databasändringar beställs genom reservationen.

- Verifierat 2026-11-13, [PR #217](https://github.com/vilgotdidrikson/youth-job-mvp/pull/217): L13:s fyra införda rättelsefunktioner matchar migrationskoden, funktionstyp/search_path/grants är kontrollerade i DevStaging. N19/F26:s faktiska ägar-/revisionspolicy och restriktiva gallringspolicy är avstämda. Fem negativa live-SQL-prov utan fixtures passerar; detta är syntetisk SQL-roll/JWT-kontext, inte riktig Auth-inloggning. Ny katalogkontroll matchar 92 relationer/fyra buckets. 35 lokala PostgreSQL-prov och 20 handlerfall passerar. Inga produkt-/schemaändringar; positivt inloggat flöde/notis/AI/samtidighet/webb/mobil ligger kvar i L17. Se docs/L13_APPLICATION_CORRECTIONS.md. Huvudkortets status bevaras.


- Verifiering reserverad 2026-11-13: Vilgot / Codex, `codex/l13-n19-f26-live-verification-20261113`. Kontrollera införda rättelsefunktioner och grants (L13), faktisk delnings-/bedömningspolicy och revisionsgräns (N19/F26), samt färsk DevStaging-inventering. Läsningar och negativa prov utan verkliga användardata; inloggad positiv acceptans är fortsatt L17. Öppna PR:er kontrollerade, inga överlappande PR:er. Befintliga statusar/ägare bevaras.


- Fortsättning reserverad före kodarbete 2026-11-12: Vilgot / Claude, `claude/f26-n19-postal-proximity-20261112`, tillsammans med N19. Uppskattat avstånd mellan ungdomens postort och närmaste arbetsort som neutral rad i matchningsunderlaget. Användarens beslut 2026-11-12: Claude väljer metod. Vald metod: statisk öppen postnummertabell (GeoNames, CC BY 4.0) på servern, så att postnumret inte skickas till någon leverantör och inget nytt leverantörsflöde tillkommer i L14. Precision på postortsnivå, redovisad i grova intervall; okänt postnummer eller okänd ort ger ingen rad och inget avstånd gissas. Ingen databasändring, inga nya fält och ingen ny företagsåtkomst. Huvudkortens status och ägare bevaras.
- Leverans för granskning 2026-11-12, Vilgot / Claude, `claude/f26-n19-postal-proximity-20261112`: neutral rad om uppskattat avstånd mellan ungdomens postort och närmaste arbetsort i matchningsunderlaget, i fem breda intervall. Statisk tabell från GeoNames (CC BY 4.0) endast på servern; postnumret lämnar inte servern och varken postnummer, adress eller ortnamn finns i raden. Okänd indata ger ingen rad. Ingen databasändring. Kört: 34 kontroller mot verklig tabell och verkliga källbyggare, elva regressioner, TypeScript, riktad ESLint och standardbygge. Inte gjort: verklig modellkörning och inloggad kontroll, som ingår i [L17](#l17). Se `docs/F26_N19_POSTAL_PROXIMITY.md`. Återstående kodarbete i F26 är därmed levererat; F26 förblir Pågår tills L17 är genomförd.

- Samordnat tillägg 2026-11-09: Samordna minimering för både matchning och CV-generering med N19/L14. Kontrollera fritext, PDF, frågor och omanalys före externa anrop, med definierad stopp-/kompletteringsväg vid osäkerhet. Ordlistor och prompt är inte garanti mot känsliga uppgifter. Relevant godkänt underlag ska bevaras. AI får inte rangordna, sortera bort, dölja eller neka kandidater. Rättslig grund, AI-klassificering och faktisk DPIA fastställs i L15; varningstext/mänskligt slutbeslut är inte generella undantag.

- Fortsättning reserverad före kodarbete 2026-10-28: Vilgot / Codex, `codex/f26-assessment-snapshot-20261028`. Avgränsat skydd mot blandade/inaktuella ansöknings- och kravversioner i kandidatbedömningens API och bakgrundsarbetare, samordnat med L13:s rättelsekrav. Befintliga RLS-/delningsgränser bevaras; inga nya datafält, modellpass eller databasändringar. Öppna PR:er kontrollerade.
- Leverans: [PR #142](https://github.com/vilgotdidrikson/youth-job-mvp/pull/142). Samma giltiga delningsrevision krävs före PDF/modellanrop; API:t kontrollerar även kravversion/kriterier/status/jobbkontext före svar, inklusive modellfel och efter lagring. Arbetaren avvisar blandade/ändrade revisioner före finish och båda validerar cachemetadata. Ingen databas-/delningsändring.
- Verifierat: 20 faktiska handlerfall med simulerad Auth/DB/AI och utökat arbetartest; gammal handler reproducerar 200 där 409 krävs. Matching, matching-fairness, application-disclosure, assessment-progress, followup-batch, riktad ESLint, diff-check och standardbygge/TypeScript/57 routes passerar. Verklig samtidighet/modelltransport återstår; redan påbörjade operationer är ingen rollback. Se docs/F26.md. F26 förblir Pågår.


- Fortsättning reserverad före kodarbete 2026-10-27: Vilgot / Codex, `codex/f26-unicode-minimization-20261027`. Unicode-säkra känslighets-/identitetskontroller i den gemensamma lokala AI-minimeringen, bevarade källcitat och utgående payloadprov. Inga nya AI-anrop, datafält eller behörigheter. L03 inväntar fastställt pris/fakturauppgifter; profilutökningar inväntar befintlig dataskyddsavstämning. Övrigt F26/N19-ägarskap och status bevaras.

- [x] Klar
- Prioritet: P1
- Global ordning: 13.3
- Status: Klar
- Ansvarig: Codex
- Branch/PR: [PR #245](https://github.com/vilgotdidrikson/youth-job-mvp/pull/245), `codex/f26-l02-review-readiness-20261119`, kod `7774b09`, reservation `4f65a6c`. Publicerad för granskning mot dev, ännu inte införd i dev. Tidigare grund: [PR #81](https://github.com/vilgotdidrikson/youth-job-mvp/pull/81) och [PR #82](https://github.com/vilgotdidrikson/youth-job-mvp/pull/82). Senaste kodleverans och samlad acceptans finns i F26.md.
- Åtgärd: Granska faktiskt kriterieflöde, AI-instruktioner, regler, belägg och beräkning; F05 täckte teknisk leverans, inte detta kvalitetskrav. Ersätt den generella rutan Mer om kandidaten med jobbspecifikt ansökningsunderlag tillsammans med N19. Låt jobbkrav, relevanta belägg från godkända uppgifter och skillnaden stöd/uttrycklig motsägelse/okänd dominera. Eventuell matchprocent visas sekundärt tillsammans med täckningsgrad. Förstå likvärdiga formuleringar utan nya sakpåståenden. Märk egna exempel som självuppgivna, aldrig verifierade personlighetsomdömen eller personlighetspoäng. Använd bara relevant godkänt underlag; läck inte hela profilen genom AI-resultat. Ingen ansökan nekas eller döljs automatiskt på grund av matchningsgrad eller saknad video.
- Klar när: Synonympar som punktlig/bra på att passa tider återges rättvist med självuppgivet belägg. Fotbollstränare ger inte automatiskt punktlighet, ansvar eller ledarskap. Saknad uppgift är okänd, inte underkänd. Kriterier/belägg är primära, eventuell procent sekundär med täckningsgrad; mer text ger inte i sig bättre poäng. Inaktuella/ogranskade/avvisade AI-förslag, råa textsamtal, orelaterade profiluppgifter och känsliga attribut används inte. Företagsunderlaget har rätt jobb-/ansökningsscope även via API/databas enligt L05; ungdomen ser vilka uppgifter som används. Testa låg/okänd matchning och ingen/nekad video: ansökan är fortsatt synlig och skickas enligt ordinarie behörighets-/CV-regler.
- Specifikation: `docs/PROFIL_OCH_RELEVANS.md`, beslutad 2026-10-18.
- Förtydligande 2026-10-19: AI-underlaget ska bevara allt relevant godkänt innehåll från CV (även fritext), jobbprofil, egna exempel och delade ansökningssvar samt jobbets krav/praktiska uppgifter. Begränsa inte underlaget till några få förvalda fält. Rensa känsliga uppgifter, uppgifter om lagöverträdelser och onödiga identitets-/kontaktuppgifter före AI-anropet; instruktion att ignorera dem efter överföring räcker inte. Geografisk närhet får ingå som uppskattat avstånd beräknat från postnummer, utan slutsatser om lämplighet från bostadsområde. AI-bedömning ingår i varje skickad ansökan och visas när företaget öppnar den; AI:n rangordnar inte kandidatlistor eller fattar beslut. AI-fel får inte hindra ansökan. Rättslig grund/DPIA återstår före lansering. Se den nya specifikationsdelen ”AI-underlag med bevarad bredd” i `docs/PROFIL_OCH_RELEVANS.md`.
- Tillkommande verifieringskrav: Kontrollera verklig utgående AI-payload med fiktiva blandade CV-texter: relevanta detaljer/fritext ska bevaras samtidigt som känsliga/otillåtna uppgifter utesluts före överföring. Testa indirekta avslöjanden, ofullständig dokumentläsning, osäker rensning, geografiska uppskattningar, inga AI-rangordnade kandidatlistor och ansökan vid AI-fel. Dokumentera metodens begränsningar; markera inte ett automatiskt filter som ofelbart.
- Dokumentleverans 2026-10-19: Vilgot / Codex, `codex/f26-rich-matching-plan-20261019`. Endast byggkrav och acceptanskriterier ändrade; inga produktfunktioner implementerade eller verifierade. Uppgiftens status/ägare bevaras.
- Beslut 2026-10-19 – kravinformation för ungdomen: Ungdomens vanliga vy visar vad företaget söker och vilka områden bedömningen gäller, inte den individuella AI-bedömningen eller ett personligt betyg. Arbetsgivarens källgrundade bedömning enligt F26 bevaras. Konkreta obligatoriska jobbkrav ska vara synliga; interna vikter/trösklar behöver inte visas i produktvyn. Ingen separat fullständig bedömningsvy för ungdomen beställs. Tillgång till personuppgifter och rättelse enligt L13 hanteras separat och begränsas inte av detta visningsval. Fullständig specifikation: ”Ungdomens kravinformation och kompletteringar” i `docs/PROFIL_OCH_RELEVANS.md`.
- Tillkommande klart-kriterium: Verifiera rätt annons/kravområden, synliga avgörande krav, neutrala frågor utan poänglöften, inga upprepade kända svar och frivillig komplettering utan spärr. Den vanliga vyn visar inte individuella AI-omdömen/poäng; delningsförhandsvisning och L13:s tillgång/rättelse bevaras.
- Dokumentleverans: Vilgot / Codex, `codex/f12-criteria-insight-plan-20261019`. Endast plan/specifikation ändrade och genomlästa; ingen produktkod eller webbverifiering. Befintlig status och ansvar för implementation bevaras.
- Implementerat: Första avgränsade F26-leveransen 2026-10-19: kriterier/belägg före sekundär matchgrad och täckning; självuppgivna synonymbelägg utan personlighetspoäng; gemensam lokal minimering före AI-anrop och gemensam leverantörsgräns; ingen tyst 14k/32k-kapning. Rensat underlag markeras begränsat och skapar inga nya automatiska frågor. Ny cache-engine 9 för nya beräkningar. Se `docs/F26.md` för exakt omfattning och begränsningar. Hela F26 förblir Pågår. Fortsättning 2026-10-19: jobbspecifikt, versionerat ansökningsunderlag med delningsförhandsvisning, separerad intern AI-indata, belägg begränsade till delat underlag, jobbfakta i AI-kontext, begränsade RPC/Storage/resultat/historik och ungdomens kravinformation. Engine 10 och delningsversion ersätter engine 9 för nya beräkningar. Se `docs/N19.md`. Uppföljning 2026-10-20: ungdomens kravvy begränsad till publikt annonsinnehåll, interna kriterier borttagna även ur äldre kompletterings-RPC och läses separat på servern efter ansökningsbehörighet. Tydliga fasta avsnitt för publik annons och internt bedömningsstöd, utan synlighetsval per fält. Egna källuppgifter och delningsförhandsvisning bevaras.
- Verifierat: Produktionsbygge (50 routes), TypeScript, riktad ESLint, `test:matching-fairness`, `test:matching`, `test:followup-batch`, `test:assessment-progress`, bakgrundsanalysens testspecifikation och `test:application-supplement` passerar. Den exakta utgående SDK-payloaden fångas med fiktiva blandade texter och simulerad AI-klient; ingen verklig modell-/webbverifiering.
- Fortsättning verifierad: Produktionsbygge 51 routes, TypeScript, riktad ESLint, faktisk gemensam rendering/källprojektion och PDF.js-prov för delvis läsbar PDF samt befintliga matching-/profil-/CV-regressioner. Faktiska SQL-rollbacktester före och efter införande i DevStaging: ägande, samma delning, privata fält, fel jobb/ungdom/anonym, server-RPC, alternativ jobbhistorik, CV-/resultatversion och Storage-predikat. `docs/N19.md` skiljer detta från ej utförd inloggad webb-/modellverifiering.
- Leverans för Unicode-/payloadfortsättningen: [PR #137](https://github.com/vilgotdidrikson/youth-job-mvp/pull/137).
- Fortsättning implementerad 2026-10-27: Unicode-gränser, formatering/NFKC i separat detektionsvy, Unicode-kontakt-/identitetskontroller och bevarade orörda källpassager. Explicit kriterie-/frågeprojektion före AI-SDK; cache-engine 11 vid nya beräkningar. Inga nya AI-pass, datafält eller databasändringar. Se docs/F26.md.
- Fortsättning verifierad: Utökade faktiska policy-/käll-/SDK-payloadtester med 81 kombinerade känsliga textfall och nio extra payloadfall. Unicode- respektive extrafältsregression fallerar mot föregående kod. Matching, application-disclosure, followup-batch, assessment-progress, application-supplement, application-analysis-worker, riktad ESLint och standardproduktionsbygge med TypeScript/57 routes passerar (fiktiva publika Supabase-byggvärden). Modelltransport är simulerad; heuristikens begränsningar och fortsatt helhetsverifiering bevaras.
- Återstår / blockerare: Fyra uttryckliga acceptanstest i F26.md/L17: inloggad flerparts-/fil-/mobilgräns, verklig modell-/metodgranskning, fortsatt synlig ansökan vid låg/okänd/felande AI och utan video, samt rättelse/återkallande under samtidiga anrop. Geografisk uppskattning och profilfakta/CV-urval är levererade enligt senare N19/F26-noteringar. Heuristisk minimering kan missa namn/indirekta känsliga uppgifter; fortsatt metodverifiering och rättsliga/leverantörsbeslut krävs före lansering. Ingen migration behövs för denna etapp. F26 markeras inte Klar.

<a id="n19"></a>
### N19 Samlad jobbprofil och ett kort grund-CV

- Verifierat 2026-11-13, [PR #217](https://github.com/vilgotdidrikson/youth-job-mvp/pull/217): L13:s fyra införda rättelsefunktioner matchar migrationskoden, funktionstyp/search_path/grants är kontrollerade i DevStaging. N19/F26:s faktiska ägar-/revisionspolicy och restriktiva gallringspolicy är avstämda. Fem negativa live-SQL-prov utan fixtures passerar; detta är syntetisk SQL-roll/JWT-kontext, inte riktig Auth-inloggning. Ny katalogkontroll matchar 92 relationer/fyra buckets. 35 lokala PostgreSQL-prov och 20 handlerfall passerar. Inga produkt-/schemaändringar; positivt inloggat flöde/notis/AI/samtidighet/webb/mobil ligger kvar i L17. Se docs/L13_APPLICATION_CORRECTIONS.md. Huvudkortets status bevaras.


- Verifiering reserverad 2026-11-13: Vilgot / Codex, `codex/l13-n19-f26-live-verification-20261113`. Kontrollera införda rättelsefunktioner och grants (L13), faktisk delnings-/bedömningspolicy och revisionsgräns (N19/F26), samt färsk DevStaging-inventering. Läsningar och negativa prov utan verkliga användardata; inloggad positiv acceptans är fortsatt L17. Öppna PR:er kontrollerade, inga överlappande PR:er. Befintliga statusar/ägare bevaras.


- Fortsättning reserverad före kodarbete 2026-11-12: Vilgot / Claude, `claude/f26-n19-postal-proximity-20261112`. Postnummerbaserad ungefärlig närhet utan exakt bostadsadress; se reservationen under [F26](#f26).
- Leverans för granskning 2026-11-12: postnummerbaserad ungefärlig närhet är införd enligt `docs/F26_N19_POSTAL_PROXIMITY.md`. Kvar i N19: fullständig separation mellan godkända profilfakta och CV-urval samt inloggad acceptans enligt [L17](#l17). N19 förblir Pågår.

- Fortsättning reserverad före kodarbete 2026-11-12: Vilgot / Claude, `claude/f12-n19-saved-answers-20261112`, tillsammans med F12. Återanvändbara kompletteringssvar efter separat aktivt val, med översikt/ändring/radering i profilen och eget delningsval per ansökan. Se reservationen under [F12](#f12). Övriga N19-delar, ägare och status bevaras.
- Leverans för granskning 2026-11-12: se F12 och `docs/F12_N19_SAVED_ANSWERS.md`. Sparade kompletteringssvar lagras som valfri del i jobbprofilen med befintlig versionskontroll, översikt/ändring/radering och eget delningsval per ansökan. Migrationen är införd i DevStaging och sparning/validering är liveprovad med fiktivt ungdomskonto; delningsval och webbkontroll ingår i [L17](#l17). N19 förblir Pågår.

- Komplettering 2026-11-09: Samordna återkallad ansökans omedelbara spärr av CV/svar/AI-underlag med L12:s omedelbara chattskrivskydd och neutrala notifiering. Bevara tidigare textmeddelanden enligt gallringsregeln, men öppna inte spärrat underlag via chattbilagor, gamla länkar, cache eller AI-historik. Följ L15:s begränsning till aktuell rekrytering och L16:s rutin för känsligt innehåll; inga nya profilåtkomster beställs.

- Samordnat tillägg 2026-11-09: Generella kompletteringssvar får återanvändas i profilen först efter ett separat aktivt val; ge översikt, ändring och radering. Ett nej stoppar inte aktuell ansökan. Bevara daterad skickad version och erbjud aktiv uppdatering, men rätta felaktig aktuell AI-bedömning och underrätta mottagare där det krävs enligt L13/L15. Vid CV-AI-fel sparas inmatat underlag privat för återförsök; vid matchningsfel skickas ansökan ändå och företaget ser saknad analys/kan försöka igen. Verifiera verklig sparning över omladdning, inte bara feltext.

- Fortsättning 2026-10-26, Vilgot / Codex, `codex/n19-followup-race-20261026`: Reserverad i arbetschatten och med publicerad branch före kodarbete. Reproducerat att långsam första läsning av kompletteringsfrågor kan skriva över nyare svar efter manuell bedömningsuppdatering. Den första läsningen kontrollerar nu samma revisionsräknare som senare läsningar. Inga nya anrop, datafält, modellinställningar eller åtkomster. Regressionstest kör verkliga effekter och levererar svar i omvänd ordning; det fallerade före rättningen och passerar efter. N19 förblir Pågår; inloggad server-/webbverifiering återstår. Verifierat lokalt: `test:assessment-progress`, riktad ESLint och standardproduktionsbygge inklusive TypeScript och 55 routes passerar. Lokalt kodunderlag: `fa8ad3b`; publicerad leverans följs på branch `codex/n19-followup-race-20261026` och dess PR till dev.


- Avgränsad fortsättning 2026-10-26, Vilgot / Codex, `codex/n19-assessment-history-20261026`: Historik för matchningsbedömningar får egen laddning/fel/återförsök och 15 s tidsgräns. Läs först när historiken öppnas, avbryt vid stängning/byte och läs om vid ny bedömning. Återanvänder befintlig kandidats-/jobbisolering, datakälla och RLS; inga nya datafält i databasen, modell-/videoflöden eller åtkomster. Reservation redovisad i arbetschatten före kodändring; GitHub-publicering godkänd av användaren 2026-10-26 efter föregående automatiska granskningsspärr. Ingen annan ägares arbete övertas och hela N19 behåller status Pågår.
- Implementerat lokalt i denna fortsättning: Egen historikkomponent med infällbar, behovsstyrd läsning; separat laddning/fel/återförsök, 15 s gräns via gemensam latest-read, dubbelklicksspärr och avbrott vid stängning/avmontering. Ny bedömningsversion eller kandidat/jobb ger nytt historikinnehåll. Historikfel skriver inte längre över fel/status för aktuell bedömning. Befintlig tabell/RLS, avgränsning på jobb+ungdom, fallande datum och högst 20 rader bevaras. Felaktigt scoperade/ofullständiga svar avvisas före rendering. Enkel CSS-modul med befintliga färg-/texttokens, tangentbordsfokus och 44 px kontroller; inga extra guider eller statistikpaneler.
- Verifierat lokalt: `test:assessment-history` kör verkliga komponentcallbacks/effekter och installerad Supabase-SDK med simulerad HTTP-transport: rätt filter/ordning/gräns/signal, tomt/nekad läsning, fel jobb/ungdom, ogiltig data, sen respons efter tidsgräns, retry/dubbelklick, stängning/avmontering, Strict Mode och nya scope-/versionsnycklar. `test:assessment-progress`, `test:disclosure-loading`, `test:application-disclosure`, riktad ESLint, TypeScript och standardproduktionsbygge (55 routes) passerar. En första fristående TypeScript-körning fann gamla genererade .next-typfiler för borttagna layouts; bygget regenererade filerna och efterföljande TypeScript passerade.
- Leverans för historikdelen: [PR #121](https://github.com/vilgotdidrikson/youth-job-mvp/pull/121), `codex/n19-assessment-history-20261026`. Publicerad källa matchar det lokalt testade Git-trädet; Vercel-status följs för PR och dev. Återstår: verklig inloggad browser-/databaskontroll på dator och mobil. Ingen ändrad behörighet eller migration; simulerade SDK-tester räknas inte som verkliga negativa RLS-tester. N19 förblir Pågår.



- Fortsättning reserverad 2026-10-26, Vilgot / Codex, `codex/n19-disclosure-loading-20261026`: kandidat-/jobbisolerad läsning av befintligt delningsunderlag, begränsad laddning och återförsök i företagsvy och ungdomens förhandsvisning. Misslyckat byte av delningsval ska inte lämna gamla val skickbara. Återanvänder befintliga RPC/behörigheter; inga nya personfält, AI-anrop eller databasändringar. Profilarkiv/N20 och nya AI-dataflöden inväntar befintlig GDPR-avstämning enligt planen.
- Bygguppföljning reserverad före ändring 2026-10-26 i samma PR #116: L01/N19, Vilgot / Codex, `codex/n19-disclosure-loading-20261026`. Vercel-loggen för preview `dpl_GSWyVovUu4zmrFYi4HSwfwNgWZwy` visar Turbopack/next-font-importfel för Fraunces på commit `6f795ea`. Standardisera npm build till det tidigare verifierade Webpack-bygget. Ingen produktionsdriftsättning, miljövariabel eller Vercel-projektinställning ändras.
- Utökad bygguppföljning reserverad före ändring: Webpack gav också next/font-fel i samma Vercel-projekt (`Cannot read properties of null` i Googles font-loader). Bevara Inter/Fraunces genom att checka in de oförändrade WOFF2-filerna och unicode-intervallen från det lyckade lokala bygget, med OFL-licenser och samma fallback-mått. Ta bort Googles bygghämtning och återställ standardbundlern; verifiera båda Vercel-previewprojekten. Ingen produktionspublicering.
- Slutlig byggfix för PR #116: oförändrade Inter/Fraunces-WOFF2-filer lagras med licenser/integritetsmanifest i public/fonts. Samtliga tidigare unicode-intervall, vikter, fallback-mått och Latin-preloads bevaras i app/fonts.css; Googlefont-hämtning under bygget tas bort. npm build använder åter Next.js standardbundler. `test:local-fonts`, standard-Turbopack-bygge/TypeScript, riktad ESLint och disclosure-loading passerar lokalt. Visuell acceptans och remote-previewkontroll särredovisas. Font-face-deskriptorn 100–900 är bevarad från originalfonten, ingen ny UI-vikt.



- Implementerat i [PR #116](https://github.com/vilgotdidrikson/youth-job-mvp/pull/116): Kandidat-/jobbisolerad företagsvy och konto-/jobbisolerad ungdomsvy. Gemensam läshantering med 15 s gräns, avbrott, senaste svar gäller, feldisplay och återförsök. Företagsvyn tar bort föregående underlag direkt vid kandidatbyte/ny åtkomstkontroll. Ungdomens egna tidigare förhandsvisning kan ligga kvar under ny läsning men skickandet spärras även i händelsehanteraren; önskade delningsval bevaras vid fel och snabb ändring. Ansökningsstatus måste läsas utan fel och återkallad ansökan öppnar inte delningsformuläret. Dubbelklick spärras synkront och ett avmonterat formulär startar inte nästa sändningssteg eller navigering. Responsiv förhandsvisning med befintliga tokens/ytor och återanvändbar komponent för laddning/fel, utan nya guider eller datafält.
- Verifierat för PR #116: `test:disclosure-loading` kör riktiga komponentcallbacks/effekter, race/timeout/avbrott, ny kandidat/jobb/konto, Strict Mode-omstart, felaktigt scoperat RPC-svar, bevarat önskat urval, spärrat inaktuellt skickande, dubbelklick, lyckad delning/sändning respektive uppdatering utan omsändning, återkallelse och installerad Supabase-SDK med simulerad HTTP-transport (rätt parametrar/filter och signal). `test:application-disclosure`, `test:cv-document`, `test:application-withdrawal`, riktad ESLint och TypeScript/webpack-produktionsbygge passerar. Ingen verklig inloggad webb-/databasverifiering påstås för denna leverans.
- Återstår för PR #116: visuell/inloggad kontroll på dator/mobil och verkliga samtidiga serverhändelser. Redan påbörjad serverlagring kan slutföras efter att vyn lämnats; UI-avbrott är ingen rollback. Befintlig design-tokenkontroll förblir underkänd (562 färgliteraler, 58 radier; denna leverans lägger enbart till referens till befintlig `--text-2xl`, ingen ny rå färg/textstorlek/vikt/radie). Baslinjen ändras inte. Hela N19 förblir Pågår.


- Avgränsad fortsättning reserverad 2026-10-26, Vilgot / Codex, `codex/n19-disclosure-view-20261026`: gemensamma ansökningsunderlagets layout/komponenter och begränsad CV-hämtning med återförsök. Samordnas med F26 och DA-12 i just denna komponent. Ingen databas-/delningsändring och inget övertagande av DA-04–DA-06; övriga N19-delar/status bevaras.
- Föregående leverans införd i dev genom [PR #115](https://github.com/vilgotdidrikson/youth-job-mvp/pull/115), merge `6f3bfb7`: Gemensam CSS-modul för ansökningsunderlagets rubriker, CV, praktiska fakta, valda uppgifter och svar; samma innehållskomponent för ungdom/företag. CV-hämtning har 15 s tidsgräns, dubbelklicksspärr, återförsök, stängt popupfönster vid fel/avbrott och skydd mot sen navigering efter byte av underlag. Befintlig CV-åtkomst, 5 min signerad länk och originalfilsvarning bevaras; inga nya databasregler.
- Verifiering av denna leverans: `test:cv-document`, `test:application-disclosure`, `test:matching-fairness`, `test:assessment-progress`, TypeScript, riktad ESLint och webpack-produktionsbygge passerar. CV-testet kör faktisk dokumentöppningslogik med simulerat fönster/transport: lyckat svar, blockerad popup, nekat svar, uteblivet/sent svar, avbrott, saknad URL, stängt fönster och nytt försök. Ingen verklig filnedladdning eller inloggad webbverifiering påstås.
- Begränsning för denna leverans: Chromium saknas och nedladdningen gav ogiltigt arkiv; visuell kontroll vid 375/768/1280 px och fysisk mobil återstår. `check:design-tokens` underkänns redan på aktuell dev (562 färgliteraler mot baslinje 555, radier 58 mot 57). Den nya CSS-modulen tillför inga färgliteraler eller råa storleks-/vikt-/radievärden; kontrollen räknar även fyra nytillkomna referenser till befintliga texttokens och två vikttokens som nya värden. Baslinje/kontrollskript och andra ägares CSS är inte ändrade. N19 förblir Pågår.


- [x] Klar
- Prioritet: P2
- Global ordning: 13.4
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/f26-n19-application-disclosure-20261019`, [PR #82](https://github.com/vilgotdidrikson/youth-job-mvp/pull/82), samordnad F26/N19-leverans; reservation publicerad före kodarbete.
- Åtgärd: Gör Bygg din profil till övergripande flöde. Återanvänd F02/F03/F15/F18 och separera godkända profilfakta, CV-urval och privat arbetsmaterial. Ett generellt granskat grund-CV, normalt en sida, upp till två vid behov; ingen tyst kapning vid 500 ord. Företaget får ett jobbspecifikt ansökningsunderlag, inte generell tillgång till hela jobbprofilen: granskat CV, relevanta direkt läsbara praktiska uppgifter (tillgänglighet, tidigaste start, ungefärligt bostadsområde), F26:s kriterier/belägg och svar/frivillig video uttryckligen delade för aktuell ansökan. Använd postnummer vid behov, inte exakt bostadsadress. Bevara arbetsplatsens adress i annons/karta. Låt ungdomen förhandsvisa verklig delning och förstå vilka godkända uppgifter som används i matchningen, inklusive kontaktuppgifter som kan finnas i uppladdat CV. Begränsa åtkomsten även i API/RPC/databas/RLS och privata fillänkar; returnera inte hela profilrader för klientfiltrering.
- Klar när: Alla skapande-/redigeringsvägar använder samma granskningskrav och aktuella faktakällor. Ungdomen kan välja/rätta CV-urval, pausa/fortsätta och förhandsvisa delat ansökningsunderlag för rätt jobb inklusive PDF-innehåll/kontaktuppgifter. Dokumentera hantering av ändringar/versioner av redan skickat underlag. CV är kort/läsbart enligt L09; fler godkända fakta kan finnas i egen profil utan generell företagsåtkomst. Praktiska fakta är läsbara utan AI. Privata utkast, råa textsamtal, avvisade/ogranskade AI-förslag, orelaterade uppgifter och exakt bostadsadress läcker inte genom strukturerade företagsdata eller AI-belägg; original-CV hanteras med uttrycklig granskad delning. L05:s negativa API-/databastester passerar. Låg matchningsgrad/saknad video stoppar eller döljer inte ansökan.
- Tillägg 2026-10-20 (F12/N19): Godkända generella fakta ur kompletteringssvar ska kunna stärka jobbprofilen och återanvändas i senare ansökningar utan upprepade frågor. Fråga uttryckligen efter varje nytt svar om det ska sparas i profilen för återanvändning; inget förvalt ja och inget automatiskt profilsparande vid nej eller uteblivet val. Bevara ungdomens kontroll, källa, sammanhang, aktualitet och skillnaden mellan profilsparning och jobbspecifik delning. Detaljer och acceptanstest finns under F12 ovan. Ingen tyst uppdatering av redan skickade ansökningsversioner eller automatisk överföring till grund-CV:t. Implementation inväntar samordning med pågående profil-/GDPR-beslut.
- Specifikation: `docs/PROFIL_OCH_RELEVANS.md`, beslutad 2026-10-18.
- Förtydligande 2026-10-19: Bevara relevanta CV-detaljer och godkända profilfakta även utanför korta grund-CV:t. Intern AI-användning och företagets jobbspecifika åtkomst är separata; ingen generell profilåtkomst införs. Behåll källor, sammanhang och förhandsvisning av underlaget. Hantera original-CV separat från rensad AI-indata och beräkna ungefärlig närhet från postnummer utan att skicka exakt bostadsadress. Se den nya specifikationsdelen ”AI-underlag med bevarad bredd” i `docs/PROFIL_OCH_RELEVANS.md`.
- Tillkommande verifieringskrav: Kontrollera verklig utgående AI-payload med fiktiva blandade CV-texter: relevanta detaljer/fritext ska bevaras samtidigt som känsliga/otillåtna uppgifter utesluts före överföring. Testa indirekta avslöjanden, ofullständig dokumentläsning, osäker rensning, geografiska uppskattningar, inga AI-rangordnade kandidatlistor och ansökan vid AI-fel. Dokumentera metodens begränsningar; markera inte ett automatiskt filter som ofelbart.
- Dokumentleverans 2026-10-19: Vilgot / Codex, `codex/f26-rich-matching-plan-20261019`. Endast byggkrav och acceptanskriterier ändrade; inga produktfunktioner implementerade eller verifierade. Uppgiftens status/ägare bevaras.
- Beslut 2026-10-19 – kravinformation för ungdomen: Behåll förhandsvisning av verkligt delade uppgifter och vilka godkända källuppgifter matchningen använder. Skilj den från ”Se vad företaget söker”, som visar annonsens kravområden utan exakt individuell AI-bedömning. Håll även CV-feedback enligt N21 separat. Kompletteringar förklarar neutralt vilken relevant uppgift som saknas; svar/rättelse/avstående får inte blockera ansökan. Fullständig specifikation: ”Ungdomens kravinformation och kompletteringar” i `docs/PROFIL_OCH_RELEVANS.md`.
- Tillkommande klart-kriterium: Verifiera rätt annons/kravområden, synliga avgörande krav, neutrala frågor utan poänglöften, inga upprepade kända svar och frivillig komplettering utan spärr. Den vanliga vyn visar inte individuella AI-omdömen/poäng; delningsförhandsvisning och L13:s tillgång/rättelse bevaras.
- Dokumentleverans: Vilgot / Codex, `codex/f12-criteria-insight-plan-20261019`. Endast plan/specifikation ändrade och genomlästa; ingen produktkod eller webbverifiering. Befintlig status och ansvar för implementation bevaras.
- Implementerat: Jobbspecifikt ansökningsunderlag och gemensam delningsförhandsvisning, explicit val av extra profiluppgifter, sparad CV-/ansökningsversion och kontrollerad uppdatering. Intern AI-indata separeras från företagsåtkomst; gamla RPC:er, bekräftad jobbhistorik, Storage och AI-resultat begränsas till delningen. Ungdomens kravinformation visar inga individuella betyg/vikter. Ingen tyst 500-ordskapning; gemensam granskning visar ordantal. Två migreringar införda i DevStaging: `20261019155114_n19_application_disclosures.sql`, `20261019155522_n19_private_disclosure_rpcs.sql`. Se `docs/N19.md`. Uppföljning 2026-10-20: publika krav separata från interna kriterier även i nya/äldre utkast; RPC-/databastester efter införd migration, renderings-/frågebatchregressioner och produktionsbygge passerar. Inloggad visuell kontroll återstår; denna avgränsning gör inte hela N19 Klar.
- Verifierat: Produktionsbygge (51 routes), TypeScript, riktad ESLint, `test:application-disclosure` och relevanta matching-/fråge-/profil-/CV-regressioner passerar. Rollbacktest i faktisk DevStaging verifierar samma företag/ungdomspaket, ägande och negativa åtkomster, versions-/stale-skydd, nästlade privata anteckningar/bilagor, alternativ jobbhistorik och Storage-predikat. Rådgivare körda; privata tabellens RLS utan klientpolicy och nya oanvända FK-index är avsiktliga informationsnotiser.
- Statusavstämning 2026-11-19: [PR #240](https://github.com/vilgotdidrikson/youth-job-mvp/pull/240) separerade godkända profilfakta från grund-CV kring samma urval och sparade ansökningsversioner. Uppföljningen är reserverad av Vilgot / Codex på `codex/n19-n20-profile-review-20261119`. Ett befintligt strukturerat CV kan granskas direkt i profilguiden. Lokalt komponentprov och rollback-SQL i DevStaging bekräftar att bortval finns kvar som godkända fakta för matchning men försvinner från företagets strukturerade CV. Tidigare skickade versioner bevaras. Se [N19.md](N19.md) och [N20.md](N20.md).
- Återstår / blockerare: Inloggad granskning på mobil och dator av CV-urval, nya och redan skickade ansökningsunderlag och verklig filöppning. Fortsatt utvärdering av AI-minimering följer F26/L17.


- Beslut 2026-10-25: Chatten bygger hela jobbprofilen, inte bara CV:t. Startvalen är Bygg med AI-chatt och Fyll i själv. Båda använder samma profilfakta och kan bytas utan omstart eller dataförlust. Samtalet täcker jobbönskemål, erfarenheter från arbete/skola/fritid, kunskaper, språk, egna exempel och praktisk tillgänglighet; återanvänd kända uppgifter. Visa en redigerbar sammanställning under samtalet. Efteråt granskar ungdomen Din jobbprofil och Ditt CV separat; CV:t är ett kort urval. Hoppa över, pausa och fortsätt senare ska fungera. Ingen publicering, matchningsanvändning eller ändring av skickade ansökningar utan relevant uttrycklig granskning. Nya egenskaper/lärdomar kräver bekräftelse; råchatten är privat arbetsmaterial och inget matchningsunderlag. Detta är beslutat produktflöde, inte implementerad chatt eller godkända nya AI-dataflöden.

<a id="n20"></a>
### N20 Bygg hela jobbprofilen med chatt eller formulär

- Uppföljning 2026-12-08: Vilgot / Codex, `codex/l02-n20-auth-cv-polish-20261208`. CV-chattens skrivfält visas tomt så fort svaret skickas. Bubblan visar svaret medan assistenten arbetar. Vid fel återkommer texten i skrivfältet för nytt försök. Chromium vid 390 och 1360 px verifierade vänteläge, fel och lyckat försök med simulerade svar. Produktionsbygge och CV-intervjuns regressioner passerade.

- [x] Klar
- Prioritet: P2
- Global ordning: 13.5
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: [PR #241](https://github.com/vilgotdidrikson/youth-job-mvp/pull/241), uppföljning på `codex/n19-n20-profile-review-20261119`. Se [N20.md](N20.md).
- Uppföljning 2026-12-07 · CV och dialogdesign. Status: För granskning. Vilgot / Codex, [`codex/n20-cv-design-polish-20261207`](https://github.com/vilgotdidrikson/youth-job-mvp/compare/dev...codex/n20-cv-design-polish-20261207). Pilen centreras i sin knapp och färdigvyn har en samlad bekräftelse med två val. Källsvaren tas bort från granskningen och faktaredigeraren öppnas vid behov. Jobbfilter och kontoradering har ogenomskinlig bakgrund. En gemensam uttrycklig språknivå bevaras för alla språk som omfattas.
- Verifierat 2026-12-08: Visuell granskning och Chromium vid 390–1380 px med fiktiva svar och simulerade tjänster, inklusive pilens centrering, färdigvyn, redigering och dialogernas yta. CV-chatt, CV-generering, sparning, kontoutkast, profilresa, tillgänglighet, designtokens och produktionsbygge passerade. Testet "Jag pratar svenska och engelska flytande" ger Flytande för båda språken även med ett ofullständigt modellsvar. Verklig modellkörning återstår att prova.
- Uppföljning 2026-12-07 · Anpassad CV-chatt och första vägval. Status: För granskning. Vilgot / Codex, [`codex/n20-adaptive-cv-20261207`](https://github.com/vilgotdidrikson/youth-job-mvp/compare/dev...codex/n20-adaptive-cv-20261207). Valen bekräftas med en rosa pil och Bygg senare är en textlänk. Fria CV:t har större skrivyta och godkännande bredvid på dator. CV-chatten utgår från de senaste svaren, hoppar över täckta ämnen och ställer högst två följdfrågor totalt. Endast korta CV-fakta med stöd i svaret går till CV-utkastet.
- Uppföljningen är provad i Chromium vid 390 och 1380 px med fiktiva svar och simulerade tjänster. Verifierat val utan omdirigering, fortsättningspil, uppladdning, formulär, fri text med återställning, AI-chattens frågebudget samt granskning och sparande. Produktionsbygge, TypeScript, riktad ESLint, designtokens och regressioner för CV, sparning, profilresa och tillgänglighet passerade. Verklig modellkörning och svarstid återstår att mäta. Svar visas efter att frågan och källstödet har kontrollerats.
- Uppföljning 2026-12-07 · Första CV- och profilflödet. Status: För granskning. Vilgot / Codex, [`codex/n20-first-profile-20261207`](https://github.com/vilgotdidrikson/youth-job-mvp/compare/dev...codex/n20-first-profile-20261207). Börja med uppladdad PDF eller skapa CV via AI-chatt, AI-formulär eller fri text med checklista. Efter sparat CV erbjuds valfria frågor om jobbönskemål, tillgänglighet och andra profildelar.
- Uppföljningen är provad i Chromium på mobil- och skrivbordsbredd med simulerade Supabase- och AI-svar. Manuell text bevaras vid redigering utan AI, godkännande återställs vid ändring och uppladdning följs av valet om profilfrågor. Produktionsbygge, riktad ESLint, manuellt CV, CV-återhämtning, kontoutkast, profilresa, tillgänglighet och designtokens verifierade. Inloggad provning mot driftsatt Supabase och verklig AI-generering återstår.
- Åtgärd: Erbjud valfritt textsamtal med en fråga åt gången, relevanta öppna följdfrågor, hoppa över och fortsätt senare. Samma profilmodell som N19 och vanliga formuläret. Hjälp mig utveckla texten öppnar lokalt i avsnittet, inte en kedja av modaler. Återanvänd relevanta frågeområden från avstängd röstfunktion utan att aktivera ljud.
- Klar när: Guiden undviker upprepade/ledande frågor, håller isär erfarenheter och producerar ett användbart utkast. Förslag kan godkännas/ändras/avvisas; nya lärdomar/egenskaper förs inte in utan bekräftelse. Godkännande gäller aktuell text, återställs efter ändring och krävs före profil-/CV-publicering och matchningsanvändning. Mobil med tangentbord och avbrott fungerar.
- Specifikation: `docs/PROFIL_OCH_RELEVANS.md`, beslutad 2026-10-18.
- Tillägg 2026-10-18: Råa textsamtal, privata utkast och avvisade AI-förslag stannar utanför företagets underlag och matchning. Endast godkända relevanta fakta kan ingå enligt N19/F26; guiden ska hjälpa ungdomen förstå delningen utan att tillföra generell profilåtkomst.
- Implementerat: Chatt och formulär delar ett kontobundet utkast på enheten. Jobbprofil och CV har separata godkännanden. Guiden uppdaterar profilversionen efter sparning och låter användaren fortsätta granska ett befintligt strukturerat CV. Ett CV som redan sparats tar inte åter in samma, äldre svar när utkastet öppnas igen.
- Verifierat: Komponentprov för två profilsparningar i följd, dubbelklick, separata godkännanden, bevarat CV-urval och återupptaget utkast. Profilresa, profilfält, manuellt CV, delningsunderlag, CV-sparåterhämtning, TypeScript och riktad ESLint passerade.
- Återstår / blockerare: Granska inloggat med mobil och tangentbord. Växla metod, pausa och återuppta, prova en följdfråga och spara i båda ordningar. Jämför exakt vad som sparas i profilen och vad företaget får för en specifik ansökan.


- Beslut 2026-10-25: Chatten bygger hela jobbprofilen, inte bara CV:t. Startvalen är Bygg med AI-chatt och Fyll i själv. Båda använder samma profilfakta och kan bytas utan omstart eller dataförlust. Samtalet täcker jobbönskemål, erfarenheter från arbete/skola/fritid, kunskaper, språk, egna exempel och praktisk tillgänglighet; återanvänd kända uppgifter. Visa en redigerbar sammanställning under samtalet. Efteråt granskar ungdomen Din jobbprofil och Ditt CV separat; CV:t är ett kort urval. Hoppa över, pausa och fortsätt senare ska fungera. Ingen publicering, matchningsanvändning eller ändring av skickade ansökningar utan relevant uttrycklig granskning. Nya egenskaper/lärdomar kräver bekräftelse; råchatten är privat arbetsmaterial och inget matchningsunderlag. Detta är beslutat produktflöde, inte implementerad chatt eller godkända nya AI-dataflöden.
- Granskning 2026-11-23 (Max / Claude, L17): Underkänt. I formulärvägen får profilen båda språken från svaret ”Svenska – Modersmål / Engelska – Goda kunskaper”, men CV-utkastet får bara Svenska. Återskapat med två fiktiva ungdomar. Berör även N19. Ägare och status är oförändrade. Se [granskningsprotokollet](REVIEW_F12_L07_L08_L17_DA04.md#inloggad-webbgranskning-2026-11-23-max--claude).

<a id="n21"></a>
### N21 Valfri genomläsning av uppladdat CV

- [x] Klar
- Prioritet: P2
- Global ordning: 13.6
- Status: Klar
- Ansvarig: Vilgot / Claude
- Branch/PR: `claude/n21-cv-feedback-20261112`, [PR #212](https://github.com/vilgotdidrikson/youth-job-mvp/pull/212), kodcommit `e8a3be0`, mergad i dev 2026-11-12 som `fa57e62`. Tidigare reservation: reserverad före kodarbete 2026-11-12 efter användarens beställning av nya punkter. Aktuell dev `483612e` och öppna PR:er kontrollerade (äldre #40 samt egen #211 utan överlapp). Omfattning: valfri knapp Få förbättringsförslag för uppladdat CV, privat PDF-läsning med tydligt besked vid oläsbar fil, lokal rensning av kontaktuppgifter före AI-anrop, få prioriterade tips och frågor utan ifyllda svar, lokal upplysning om kontaktuppgifter i filen samt möjlighet att spara ett eget svar i profilen genom de sparade svaren från F12/N19. Originalfilen ändras aldrig. Ingen databasändring och ingen lagring av förslagen.
- Åtgärd: Behåll original-PDF och erbjud Få förbättringsförslag för struktur, tydlighet, upprepningar och saknade relevanta uppgifter. Ge konkreta frivilliga frågor utan att fylla i svar. Godkända kompletteringar kan läggas i profilen och användaren väljer om nytt grund-CV ska skapas. Återanvänd PDF-läsning och åtkomstkontroll.
- Klar när: Originalet ersätts aldrig utan uttryckligt val. Saknade fakta blir förslag/frågor, inte publicerade antaganden. Oåtkomlig/oläsbar/skannad PDF hanteras tydligt utan falskt genomläsningsbesked. Samma granskningskrav som N19/N20 gäller; uppladdning kräver inte AI-genomläsning.
- Specifikation: `docs/PROFIL_OCH_RELEVANS.md`, beslutad 2026-10-18.
- Tillägg 2026-10-18: Uppladdat CV kan innehålla kontaktuppgifter/exakt bostadsadress. Samordna granskad dokumentdelning, tydlig information och förhandsvisning med N19/L09; dolda profilfält maskerar inte PDF-innehåll. Godkända kompletteringar ger inte generell företagsåtkomst till profilen.
- Implementerat 2026-11-12 (för granskning): valfri panel Få förbättringsförslag efter uppladdning, privat PDF-läsning med besked vid oläsbar fil, lokal rensning före AI-anrop, högst fem tips med öppna frågor, filtrerade känsliga ämnen, lokal upplysning om kontaktuppgifter i filen och frivilligt svar som sparas via sparade svar. Originalfilen ändras aldrig och förslagen sparas inte. Ingen databasändring. Kört: 45 kontroller i `test:cv-feedback`, sex regressioner, TypeScript, riktad ESLint och standardbygge. Inte gjort: verklig modellkörning och inloggad kontroll, som ingår i [L17](#l17). Se `docs/N21_CV_FEEDBACK.md`.
- Verifierat: Publicering och merge kontrollerade mot GitHub och origin/dev 2026-11-12. PR #212:s Vercel-kontroller var gröna före merge. Tidigare lokala kontroller anges ovan; ingen ny modell- eller webbacceptans har körts vid statusavstämningen.
- Återstår / blockerare: Inloggad acceptans och verklig modellkörning i driftsatt dev ingår i L17. N21 är inte Klar.

## Reviderad video – beställt 2026-10-18

Dokumentationsleverans: `codex/n22-n23-video-plan-20261018`. Detta tillägg ändrar planen, inte produktkoden eller lagrade filer. N22/N23 är Ej påbörjad och ska reserveras före respektive kodleverans. Prioriteringen placerar borttagning av profilvideo före den tidigare videolanseringen; nya ansökningsvideor följer fungerande chattvideo och får inte blockera ansökningar. Den äldre profilflödesbeställningen CV → Video → övrigt ovan är historik och ersätts för videosteget av N22.

<a id="n22"></a>
### N22 Ta bort permanent profilvideo

- [x] Klar
- Prioritet: P1
- Global ordning: 4.1
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/n22-remove-profile-video-20261018`, [PR #72](https://github.com/vilgotdidrikson/youth-job-mvp/pull/72), implementation `ed84bc6`; reservation `d062063` publicerad före kodarbete.
- Åtgärd: Ta bort profilvideo från ungdomens profil, profilbyggandets steg/framsteg, kandidatvyer och chattens val Dela profilvideo. Uppdatera texter och nästa-steg-länkar så CV följs av övriga profildelar utan videosteg. Stäng även gamla direktlänkar och backendmöjligheten att skapa/ersätta eller hämta profilvideo som del av produkten; enbart dold UI räcker inte. Behåll inspelning/uppladdning av separat chattvideo. Inventera befintliga profilfiler, profilpekare och gamla chattdelningar och definiera tydlig avveckling/städning med hänsyn till behörighet och rapporterat innehåll. Ingen blind radering av delad videolagring, chattar eller migrationshistorik.
- Klar när: Profilvideo kan varken skapas, visas eller räknas som saknad i profil, kandidatvy eller profilguide. Gamla URL:er/API-vägar återinför inte funktionen. Separat chattinspelning/uppladdning/uppspelning fungerar fortsatt för rätt deltagare. Gamla profilvideodelningar har begriplig status och påverkar inte separata chattfiler. Datahantering/städning och faktisk verifiering dokumenteras.
- Samordning 2026-10-18: Det jobbspecifika ansökningsunderlaget i F26/N19 får inte innehålla permanent profilvideo eller öppna generell profilåtkomst. Borttagningen ska gälla även backend/äldre direktvägar; separat frivillig ansökningsvideo hanteras av N23.
- Implementerat: Profil-/kandidatvideovyer, profilsteget och delningsvalet borttagna. Fem steg med kompatibel återupptagning; gamla direktlänkar monterar ingen media. Gamla delningar får avvecklingsmarkering. DevStaging-migration 20261018165208 stänger pekare, profilmetadata, Storage och nya profilvideodelningar även för gamla klienter. Separat chattvideo behålls. Befintliga två profilassets/två pekare/en delning och två chattassets är oförändrade; ingen bytesradering. Se docs/N22.md.
- Verifierat: test:video-retirement (faktiska komponentcallbacks, simulerad transport), test:profile-video, test:profile-journey, matching, application-supplement och company-navigation passerar. TypeScript och webpack-bygge passerar (50 sidor). Riktad ESLint 0 fel/1 tidigare img-varning. Verkliga RLS-/triggertester passerar före/efter migration, alla fixture-skrivningar återställda. Befintliga säkerhets-WARN oförändrade; avsiktlig ny INFO för åtkomstindragen RLS-tabell utan policies dokumenterad.
- Återstår / blockerare: Inloggat visuellt dev-test, fysisk kamera och verklig filuppspelning återstår. Ingen automatiserad gallring eller fullständig dataradering påstås; avstängda profilfiler och rapportreferenser hanteras avgränsat enligt L12. N23/L12 byggs separat. Äldre migrationshistorik orörd; signerade gamla länkar kan leva till ursprunglig TTL (högst fem minuter enligt klienten).

<a id="n23"></a>
### N23 Frivillig videoförfrågan vid ansökan

- [ ] Klar
- Prioritet: P2
- Global ordning: 6.1
- Status: Granskad (utanför releasen)
- Granskning 2026-12-02: Granskad och undantagen från releasen enligt Vilgots beslut. Funktionen förblir avstängd. Det fulla klickprovet hör till en eventuell senare aktivering.
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/n23-application-video`. Se [N23.md](N23.md).
- Åtgärd: Företaget kan lägga till en kort jobbspecifik videoförfrågan med instruktioner i annonsen. Video är alltid frivillig och får inte vara ett absolut ansökningskrav, inte heller via framtida premium. Ungdomen kan spela in/ladda upp och granska före uttryckligt skickande, välja Avstå eller helt lämna förfrågan obesvarad. Ansökan skickas till företaget enligt ordinarie CV-/behörighetsregler oavsett video. Intresse/swipe får inte stoppas av ett videoval, inspelning, kameraavslag, misslyckad uppladdning eller avbruten navigering. Erbjud komplettering efter skickad ansökan, med diskret ingång/notis i befintligt ansökningsflöde. Gör ingen väntande-videostatus till spärr för företagsvisning, matchning eller chatt.
- Klar när: Företagets instruktioner kan sparas, redigeras och ses av rätt sökande. Testa skicka med video, avstå, inget svar, kameran nekad, fel vid uppladdning och avbrott: ansökan skickas i samtliga fall när ordinarie ansökningskrav är uppfyllda, exakt en gång. Senare videokomplettering behåller samma ansökan utan dubbletter och blir tillgänglig endast för behörig mottagare. Ingen automatisk bortsortering, poängsänkning eller sämre ansökningsstatus för avstående/saknad video. Ingen AI-analys av video. Åtkomst, blockering, borttagning och eventuell chattreferens fungerar utan att återinföra permanent profilvideo.
- Samordning 2026-10-18 (F26/N19): Visa bara video och svar som ungdomen uttryckligen delat för aktuell ansökan, även i API/databas och fillänkar. Ungdomen kan förhandsvisa delningen. Saknad video får inte automatiskt neka eller dölja ansökan eller påverka personlighetspoäng; ingen AI-analys av video. Ingen generell företagsåtkomst till jobbprofilen.
- Implementerat: Jobbspecifik videoförfrågan, frivillig förhandsgranskad komplettering efter skickad ansökan och behörighetsstyrd uppspelning. Servern sätter åtkomstfristen till 14 dagar från skickandet. Nya videor kan registreras och skickas när gallringsschemat och filraderingen är konfigurerade.
- Verifierat: SQL med fiktiva konton i DevStaging verifierade gallringsspärr, mottagaråtkomst, blockering, återkallande, tidsgräns och arbetarens hämtning och kvittens. Datainventering, TypeScript, riktad ESLint samt regressionsprov för video och ansökningar passerade.
- Återstår / blockerare: N23 är avstängd. Verifiera att den konfigurerade L12-arbetaren raderar en utgången ansökningsvideofil i Storage samt kör det inloggade webbläsarprovet i [N23.md](N23.md) före aktivering.


## Lagring och gallring – beslutat 2026-10-18

<a id="l12"></a>
### L12 Inför beslutade lagringstider och automatisk gallring

- Granskningsuppföljning 2026-11-17, Vilgot / Codex, [PR #218](https://github.com/vilgotdidrikson/youth-job-mvp/pull/218): N12:s avbrytbara metadata-/bytehämtning och återförsök är granskade mot aktuell dev inklusive Max senaste färgtokenändringar, utan konflikt eller ändrad delnings-/gallringsregel. N13:s inspelnings-/studioprov samt L12:s utgångs-/frigörings-/arbetarprov passerar. Samtliga fem videosviter, TypeScript och riktad lint passerar. Produktionsbygget på den lokalt sammanslagna koden och Linux-kontrollen av designtokens (309 färgliteraler, baslinje 309) passerar. Inga ytterligare produktändringar behövdes i granskningen. Simulerade hooks/HTTP/media är inte fysisk kamera, inloggad browser eller live-RLS; dessa och full acceptans ligger kvar. Huvudkortets status och övriga ägare bevaras.


- Nytt uttryckligt beslut 2026-11-09: Vid återkallad ansökan skrivskyddas textchatten omedelbart för båda parter. Befintliga textmeddelanden ligger kvar enligt den tidigaste av ansökans gallringsdag och tolv månaders chattinaktivitet; ordinarie sexmånadersskrivskydd gäller annars. Företaget notifieras neutralt om återkallandet, samtidigt spärras CV, svar och AI-bedömning direkt. Åtkomstspärr och fysisk radering är skilda åtgärder. Samordna N19/L15 och testa redan öppnad vy, gamla länkar och samtidiga meddelanden.

- Samordnat tillägg 2026-11-09: Beslut och frister preciseras i den samlade GDPR-avstämningen i början av filen. Den kompletterar äldre tabell och öppna frågor där ett nyare beslut finns, men bevarar befintlig status, ägare och verifieringshistorik. L16:s adminärenden är en separat kategori från L05:s modereringsrapporter.

- [ ] Klar
- Prioritet: P1, före skarp lansering; 14-dagarsgallring krävs före aktivering av ansökningsvideo.
- Global ordning: 22.1
- Status: Pågår
- Granskning 2026-12-02: Godkänd granskning av levererad gallring. Ett tillfälligt DevStaging-schema raderade fiktiv utgången ansökan och chatttext och bevarade aktiv ansökan och original-CV. Testschema och testdata rensades. Övriga lagringskategorier och aktivering ligger kvar i huvudkortet.
- Ansvarig: Codex
- Branch/PR: `codex/l12-video-retention-20261018`, [PR #73](https://github.com/vilgotdidrikson/youth-job-mvp/pull/73), kodcommit `25c7d40c79248582948caaad0b9ad94d4305f570`. Reservation före kodarbete; 14-dagars åtkomstgräns och gallring för chattvideo, med återanvändbar grund för N23. Övriga L12-kategorier och N23 aktiveras inte i denna leverans.
- Pågående 2026-10-27: Vilgot / Codex, `codex/l12-application-chat-retention-20261027`, remote-reservation publicerad före kodarbete från dev `56694c6`. Sammanhängande ansöknings-/chattlivscykel och gallringsgrund; ingen aktivering av kontogallring eller produktionsschema. Tidigare videoleverans och verifieringsnivå bevaras.
- Kodreferens 2026-10-27: `78ac09a696ca33035d20d4e8940f992f7f39fb12`, branch `codex/l12-application-chat-retention-20261027`, mål `dev`. Hela L12 förblir För granskning.
- Leverans 2026-10-27: Serverstyrda avslut, sexmånadersgräns för ansökningsunderlag och sex-/tolvmånadersgränser för textchatt; privata klockor, atomisk/idempotent arbetare och ägarskyddad klientstatus. Migration `20261027095353_l12_application_chat_retention.sql` införd i DevStaging. Båda enforcement-flaggorna och cron är avstängda; inga körningsloggar. Se [L12_APPLICATION_CHAT.md](L12_APPLICATION_CHAT.md).
- Verifiering 2026-10-27: Nio SQL-rollbackgrupper, N19/L05-regressioner, faktiska klient-/hooktester, ansöknings-/videoregressioner, riktad ESLint och produktionsbygge med TypeScript/56 routes passerade. Åtta verkliga HTTP-kontroller före gallring passerade inklusive privat PDF. Eftergallringens HTTP-prov återstår efter verktygsfel och miljöavbrott; får inte räknas som godkända. Testungdom raderad via eget konto-API (204), noll testfiler; fyra andra dolda testkonton kvar eftersom mutationsverktyget ger `Invalid or expired requestState`. Rättslig grund, äldre/övergivna ärenden, separata kategorier, kontopåminnelser, samtidighet, visuella mobilprov och backup-/cachekontroll återstår före aktivering. Hela L12 är fortfarande För granskning.
- Verifieringsuppföljning: Codex, `codex/l12-storage-verification-20261018`, [PR #74](https://github.com/vilgotdidrikson/youth-job-mvp/pull/74), verifieringscommit `7b499b0bd8bd25165811094b5c0a999b5c1e460b`. Användaren godkände 2026-10-18 uttryckligen det avgränsade verkliga filtestet i DevStaging: två fiktiva filer genom tillfällig tokenkontrollerad serverfunktion. Automatisk gallring förblir avstängd.
- Beslut: Användaren har godkänt nedanstående produktpolicy. Tiderna är inte lagstadgade GDPR-frister eller en färdig juridisk bedömning. Ändamål, rättslig grund och nödvändighet ska dokumenteras per uppgiftskategori före införandet.
- Beroenden/samordning: L02 (påminnelsemejl), L05 (åtkomst och rapporter), L06/N10 (kontoradering), L04 (anställningshistorik), F20 (integritetsinformation), F26/N19 (ansökningsunderlag), N12/N13/N22/N23 (video). Återanvänd befintlig raderingslogik och bevara andras pågående arbete.

| Uppgifter | Beslutad normalregel | Startpunkt och användarupplevelse |
|---|---|---|
| Skickad video i chatt eller ansökan | Radera efter 14 dagar | Från serverregistrerat skickande, oberoende av uppspelning. Visa exakt utgångsdatum för båda parter; därefter endast en neutral markering, exempelvis Videon har raderats. |
| Avslutad ansökan, dess CV-underlag och AI-bedömningar | Radera efter 6 månader | Från dokumenterat avslut av den enskilda ansökan. Tidigare ansökningar visar avslutsstatus och planerad radering. |
| Textchatt | Skrivskydda direkt vid återkallad ansökan, annars efter 6 månaders inaktivitet. Radera vid tidigaste av ansökans gallringsdag och 12 månaders chattinaktivitet. | Tidigare textmeddelanden följer gallringsregeln även vid återkallande. CV, ansökningssvar och AI-bedömning spärras direkt, även via chattens filreferenser/länkar. Arkivering eller skrivskydd är inte radering. Aktivitet får inte tyst återöppna en återkallad ansökan. |
| Inaktivt ungdomskonto med jobbprofil och aktuellt CV | Radera efter 24 månaders inaktivitet | Från användarens egen definierade aktivitet. Påminn 30 och 7 dagar före; förklara vad som försvinner och hur kontot behålls. Automatiska mejl, AI-jobb och bakgrundsuppdateringar återställer inte tiden. |

#### Omfattning och skydd

- Ansökningsgallring avser den avslutade ansökans kopior, utdrag, kompletteringssvar, underlag, bedömningar och historiska bedömningsversioner samt företagets åtkomst till dessa. Ungdomens aktuella profil/CV och andra legitima ansökningar ska inte raderas för att en ansökan löper ut. Aktivt konto förlänger inte gamla ansökningars lagringstid.
- Definiera avslut för avslag, återkallande, avslutad rekrytering och anställning, samt regel för övergivna ansökningar som aldrig avslutas. Att pausa en annons är inte automatiskt att avsluta alla dess rekryteringar. Vid öppna frågor ska beslut dokumenteras; använd inte en status som gör att uppgifter kan sparas obegränsat.
- Video: radera faktiska lagringsobjekt, eventuella miniatyrbilder och obehövliga metadata/åtkomstreferenser. Utgången video får inte kunna hämtas genom API, gamla direktvägar eller nya signerade länkar. Dokumentera hur redan utfärdade länkar och cache hanteras vid tidsgränsen. Vid flera referenser får delning inte tyst förlänga filens första beslutade utgångstid. Fastställ separat kort städregel för oskickade/avbrutna uppladdningar.
- Förklara att arbetsgivaren kan hinna missa en video efter två veckor. Saknad, avböjd eller utgången video påverkar inte matchpoäng, ansökans synlighet eller möjligheten att skicka ansökan. Ingen AI-analys av video. Redan nedladdade externa kopior kan inte återkallas tekniskt; beskriv ansvarsfördelningen utan att utlova detta.
- Kontogallring ska omfatta autentiseringskonto, profil, CV/filer och relaterade personuppgifter i den omfattning de ska raderas. Samordna med andra deltagare i chatt och delade filer. En ny verklig aktivitet under påminnelseperioden ska stoppa felaktig inaktivitetsradering. Verifiera påminnelseleverans, återförsök och konflikter; inför ingen destruktiv gallring utifrån enbart antagen mejlleverans.
- Separata kategorier återstår: bekräftad anställningshistorik, fakturor/bokföring, konkreta rättsliga anspråk, rapporterat innehåll/moderationsärenden, säkerhetsloggar samt privata utkast/råa textsamtal/avvisade AI-förslag. Bestäm och dokumentera nödvändiga tider och rättsligt stöd för dessa innan skarp användning. Ingen generell permanent lagring eller automatisk förlängning av hela ansökan/chatten/video får motiveras med möjliga framtida tvister. Eventuellt undantag ska vara avgränsat, åtkomstbegränsat, dokumenterat och omprövas med bestämd tidpunkt.
- Inventera säkerhetskopior, cache och relevanta leverantörskopior. Dokumentera raderings-/rotationsfrister och rutin så att återställning inte återinför gallrade uppgifter. Lova inte fullständig radering i samtliga kopior på exakt samma dag utan verifierat stöd.
- Bygg schemalagd, idempotent och återförsökbar gallring med minimal revisionsinformation utan kvarvarande CV-/chattinnehåll. Om fysisk radering misslyckas ska åtkomst ändå spärras vid utgången tid; felet följs upp tills radering lyckas. Testkör först med tydligt fiktiva data i dev/DevStaging.

#### Klar när

- Beslutade tider, exakt aktivitets-/avslutsdefinition, övergivna ärenden och separata kategorier är dokumenterade med ändamål och rättslig grund. Integritetsinformation och UI överensstämmer med faktiskt beteende.
- Verifiera strax före, vid och efter varje tidsgräns; återförsök, avbruten filradering, samtidiga meddelanden/inloggningar, ändrad ansökningsstatus, delade referenser och åtkomst via gamla länkar. Gallringen får inte ta bort aktivt underlag för andra ansökningar.
- Verifiera 30-/7-dagarspåminnelser och avbruten kontogallring efter verklig aktivitet. Testa att bakgrundsjobb och mejlutskick inte räknas som användaraktivitet.
- Verifiera backup-/återställningsrutinen och dokumentera driftsatta scheman, bevakning, genomförda tester och kvarstående begränsningar. Markera inte Klar efter enbart skriven kod eller dokumentation.
- Implementerat 2026-10-18: Videodelens serverstyrda 14-dagars åtkomstgräns, 24 timmar för oskickade uppladdningar, skydd mot förlängning, operationstyrd Storage-hämtning utan nya signerade länkar, exakt utgångstid och neutral markering i spelaren. Gallringsarbetaren är nu driftsatt i DevStaging efter användarens uttryckliga godkännande av filtestet. Schemat förblir avstängt. Migrering `20261018170906_l12_video_retention.sql` införd i DevStaging. Se [L12_VIDEO.md](L12_VIDEO.md) för omfattning och begränsningar.
- Verifierat: Lokala videotester, matchnings-/profilregressioner, TypeScript och berörd ESLint passerar. DevStaging-rollbacktester verifierar åtkomstgränser, tidsmutation, delade referenser, återtagning/återförsök, rapportundantag och metadata. SQL-test simulerar lyckad filradering. Separat godkänt verkligt test: två syntetiska filer uppladdade/raderade, borttagna filer ej hämtbara, metadata rensade och upprepning utan nya jobb. Ordinarie Edge-handler återställd till version 2; verkliga HTTP-prov ger 401 utan/fel token och 200 med rätt token. De fyra befintliga filerna/metadata är oförändrade och enabled=false. Samma 33 säkerhets-WARN; två förväntade INFO för stängda privata arbetartabeller. Webpack-byggnad passerar (50 sidor); PR #73 införd i dev (`3e1c771`), dev-deployment success. Uppföljningen ändrar bara verifieringsdokumentation.
- Återstår / blockerare: Det tidigare automatiska granskningsavslaget är löst genom användarens uttryckliga godkännande och det verkliga filtestet passerar. Schemakonfiguration är fortfarande avstängd; verkligt transportfel/återförsök över tid återstår. Inloggat/visuellt HTTP-/uppspelningsprov, verklig samtidighet, rapportundantagens avgränsning, avvecklade profilfiler samt alla övriga L12-kategorier, rättslig grund och backupinventering återstår. N23 får inte aktiveras på basis av denna del.


## Användarrättigheter och leverantörer – beställt 2026-10-19

Dokumentationsleverans: `codex/l13-l14-gdpr-plan-20261019`. L13/L14 är nya krav och kontroller, inte införda funktioner eller verifierade kontoändringar. Inget nytt konto, abonnemang, leverantörsavtal eller datadelning aktiveras genom detta dokument. Pågående leveranser och L12:s status bevaras.

<a id="l13"></a>
### L13 Automatisk personuppgiftsexport och användarrättigheter
- För granskning 2026-11-22: Automatisk ZIP för avgränsade egna uppgifter och separat kontobunden leverans av granskat CV- eller fritextunderlag. Handläggaren bekräftar exakt PDF och mottagare; ny autentisering vid hämtning, direkt återkallelse och gallring av den tillfälliga PDF-kopian. Se samlade granskningsprov i docs/REVIEW_2026-11-21_BATCH_2.md.
- Lokalt 2026-11-22: Exportprovet tar med egna ja- och nejsvar som kan avgränsas till rätt ansökan. Fritext, uppladdade CV:n och underlag som kan innehålla uppgifter om andra behöver fortsatt innehållsbedömning.
- Beslut 2026-11-22: Egna profiluppgifter, eget CV och egna ansökningssvar kan ingå i den automatiska exporten. Underlag med uppgifter om andra bedöms manuellt. Den lokala exporten lämnar nu ut verifierade egna identitets- och kontaktfält och länkar till handläggning från exportdialogen. Fullständig fil- och svarsexport samt inloggad acceptans återstår.
- Fortsättning för granskning 2026-11-17: [PR #223](https://github.com/vilgotdidrikson/youth-job-mvp/pull/223), `codex/l16-email-case-intake-20261117`. Tre delar byggda: manuellt mejlintag utan konto med fryst idempotent återhämtning; skyddad mejlkö/kontakt och ursprunglig mottagningstid för befintliga datum; registrering av redan externt skickat svar med explicit bekräftelse och faktisk sändningstid. Ingen brevlåda/automatisk mejlsändning eller kontokoppling via adress. 233 lokala API-/modell-/komponentkontroller (57/100/76), 125 lokala PostgreSQL-prov och utökat återställt DevStaging-SQL-prov passerar. CLI-migration `20261117182648_privacy_case_email_intake.sql` införd enbart i DevStaging; grants/invoker/search_path verifierade, inga QA-rester/konfigurerade handläggare och oförändrade säkerhetsråd. Färsk katalog före/efter granskar exakt tre privata fält; 92 relationer/fyra buckets och 33 inventeringskontroller passerar. Befintlig Auth/MFA (114), insamling (122), exportpolicy (232), TypeScript, riktad ESLint, tokens och standardbygge passerar. Positiv inloggad webb/mobil/fysisk MFA, verkliga handläggare, identitetsprövning, bilagor/incidenter/fristanpassning/bakgrundspåminnelser/gallring återstår. Se `docs/L16_L13_F20_PRIVACY_CASES.md` och `docs/L13_EXPORT_INVENTORY.md`; huvudkortens statusar/ägare bevaras, inget helt kort markeras Klar.
- Fortsättning reserverad före kodarbete 2026-11-17: Vilgot / Codex, `codex/l16-email-case-intake-20261117`. Tre delar i befintlig L16-handläggning: manuellt mejlintag utan konto; skyddad kontakt/källavgränsning med ursprunglig mottagningstid och befintliga frister; registrering av redan externt skickat svar med explicit bekräftelse och verklig sändningstid. Inga mejl hämtas/skickas automatiskt, konton kopplas inte genom mejladressen och inga riktiga behörigheter tilldelas. Ny metadata-/exportinventering för avgränsade privata fält. Aktuell dev och öppna PR:er kontrollerade (inga öppna); huvudkortens ägare/statusar och tidigare reservationer bevaras.
- Fortsättning för granskning 2026-11-17, [PR #222](https://github.com/vilgotdidrikson/youth-job-mvp/pull/222), Vilgot / Codex: planerad/genomförd intern uppföljning med separat auditdatum, versionskontroll och säkra återförsök; interna händelser undantas från ägarens projektion/historik; serverköer för passerad svarsfrist respektive uppföljning. Svarsfrist/status/första publika återkoppling ändras inte. 194 lokala route-/klient-/komponentkontroller, 99 lokala PostgreSQL-prov, återställt DevStaging-SQL-prov, 33 inventeringskontroller, sessions-/exportregressioner, TypeScript, riktad lint, designtokens och standardbygge passerar. Migration införd endast i DevStaging, inga nya verkliga behörigheter eller testrester. Ny metadata stämmer med 92 relationer/fyra buckets; auditfält och två redan befintliga Auth-kolumner är explicit granskade i tillägg utan omskrivning av gamla kataloger. Chromium nekades start; positiv browser/mobil/fysisk MFA kvarstår. Se `docs/L16_L13_F20_PRIVACY_CASES.md`; huvudkortens status bevaras.
- Fortsättning reserverad före kodarbete 2026-11-17: Vilgot / Codex, `codex/l16-case-review-planning-20261117`. Tre delar i L16: planera nästa interna uppföljning inom 30 dygn, registrera genomförd uppföljning utan publikt svar samt serverköer för passerad svarsfrist/uppföljning. Revisions-/sessionsbundet och spårbart uppföljningsdatum i befintlig händelselogg; interna händelser hålls utanför ägarens historik. Externa svarsfrister, verkliga handläggare, mejlutskick och produktion ändras inte. Färsk DevStaging-inventering krävs för auditfältet. Aktuell dev och öppna PR:er kontrollerade (inga öppna); huvudkortens status/ägare bevaras.
- Fortsättning för granskning 2026-11-17, [PR #221](https://github.com/vilgotdidrikson/youth-job-mvp/pull/221), Vilgot / Codex: serverfiltrerad handläggarkö med bibehållet filter över sidor och korrekt urval efter åtgärd; exakt konto-/sessionsbundet ärendeuppslag även utanför första sidan; internt femarbetsdagarsmål och första publika återkoppling från hela händelsehistoriken. 167 lokala route-/klient-/komponentkontroller, 79 lokala PostgreSQL-prov, återställt DevStaging-SQL-prov, sessions-/nyautentiseringsregressioner, TypeScript, riktad lint, designtokens och standardbygge passerar. Migrationen är införd enbart i DevStaging; två nya servicebegränsade läsfunktioner och härledd projektion, inga nya tabeller/kolumner/grants till klientroller. Noll QA-rester och noll verkliga handläggare; säkerhetsrådgivarens befintliga nivåer/antal oförändrade. Inloggad browser/mobil/fysisk MFA och bakgrundspåminnelser kvarstår. Se `docs/L16_L13_F20_PRIVACY_CASES.md`; huvudkortens status bevaras.
- Fortsättning reserverad före kodarbete 2026-11-17: Vilgot / Codex, `codex/l16-l13-case-queue-20261117`. Tre delar: serverfiltrerad handläggarkö (L16), behörigt exakt ärendeuppslag för ägare/handläggare (L13/F20) och internt femarbetsdagarsmål för första återkoppling (L16). Återanvänd befintliga ärenden/händelser och ny lösenords-/TOTP-verifiering; inga nya tabeller, datakällor, handläggarbehörigheter, mejl eller ändrade externa frister. Aktuell dev och öppna PR:er kontrollerade (inga öppna). Tidigare ägare/statusar bevaras; N23 inväntar aktiveringsklar gallring, N19/N20 dataskyddsavstämning och L02/L03 verklig leverans respektive fakturabeslut.
- Fortsättning för granskning 2026-11-17, [PR #220](https://github.com/vilgotdidrikson/youth-job-mvp/pull/220), Vilgot / Codex: L13 låser upp en definitivt nekad begäran för rättelse; osäkert resultat behåller samma ID/innehåll och kräver återläsning. L16 bevarar oskickade handläggarsvar i kontobundet minne vid tillfälliga fel/statusläsning, men tömmer vid nekad åtkomst, manuell tömning eller fem minuter. F20 verifierar exakt ärende/händelse/åtgärd/text innan sparbesked; servern skiljer avvisad skrivning från okänt resultat efter dispatch. 122 lokala route-/klient-/komponentkontroller samt sessions-/nyautentiseringsregressioner, TypeScript, riktad lint, designtokens och standardproduktionsbygge passerar. Chromium nekades start av miljön; ingen positiv browser-/mobil-/fysisk MFA-acceptans påstås. Inga schema- eller behörighetsändringar. Se `docs/L16_L13_F20_PRIVACY_CASES.md`. Huvudkortets status bevaras.
- Fortsättning reserverad före kodarbete 2026-11-17: Vilgot / Codex, `codex/l13-l16-f20-case-recovery-20261117`. Tre avgränsade förbättringar: L13 rätta nekad begäran utan låst formulär; L16 bevara oskickat handläggarsvar vid tillfälliga fel med fortsatt tömning vid åtkomstförlust/tidsgräns; F20 verifiera att sparbekräftelse gäller rätt ärende/händelse. Aktuell dev och öppna PR:er kontrollerade (inga öppna). Inga schema-, behörighets- eller mejländringar; huvudkortens status bevaras.

- Verifierat 2026-11-13, [PR #217](https://github.com/vilgotdidrikson/youth-job-mvp/pull/217): L13:s fyra införda rättelsefunktioner matchar migrationskoden, funktionstyp/search_path/grants är kontrollerade i DevStaging. N19/F26:s faktiska ägar-/revisionspolicy och restriktiva gallringspolicy är avstämda. Fem negativa live-SQL-prov utan fixtures passerar; detta är syntetisk SQL-roll/JWT-kontext, inte riktig Auth-inloggning. Ny katalogkontroll matchar 92 relationer/fyra buckets. 35 lokala PostgreSQL-prov och 20 handlerfall passerar. Inga produkt-/schemaändringar; positivt inloggat flöde/notis/AI/samtidighet/webb/mobil ligger kvar i L17. Se docs/L13_APPLICATION_CORRECTIONS.md. Huvudkortets status bevaras.


- Verifiering reserverad 2026-11-13: Vilgot / Codex, `codex/l13-n19-f26-live-verification-20261113`. Kontrollera införda rättelsefunktioner och grants (L13), faktisk delnings-/bedömningspolicy och revisionsgräns (N19/F26), samt färsk DevStaging-inventering. Läsningar och negativa prov utan verkliga användardata; inloggad positiv acceptans är fortsatt L17. Öppna PR:er kontrollerade, inga överlappande PR:er. Befintliga statusar/ägare bevaras.


- Avgränsad rättelseleverans 2026-11-12: `codex/l13-application-corrections-20261112`, Vilgot / Codex. Reproducerat att befintlig omdelning saknar mottagarnotis. Ny revisions-/kontobunden rättelse-RPC återanvänder befintlig delning och köning, med neutral företagsnotis i samma transaktion och återförsök utan dubbletter. Befintlig RLS nekar tidigare AI-revision efter omdelning; andra ansökningar bevaras. Lokalt: 35 PostgreSQL-/RLS-prov i PGlite 0.5.16, komponent-/SDK-prov för delning/rättelse, application-disclosure, assessment-snapshot (20 fall), inventeringsregression (26 fall), riktad lint och webpack-bygge/TypeScript. Migration `20261112180000_l13_application_corrections.sql` är införd i DevStaging enligt Vilgots besked 2026-11-12; agentens egen livekontroll av funktioner och användarflöde återstår. Inventeringskontrollen körd men kräver ny DevStaging-metadatafil; ingen gammal schemabild räknas som live. Inloggad acceptans/verklig modellkörning ligger i L17. Fullständig ärendekoppling/handläggning av AI-rättelse och mottagaruppföljning återstår. Huvudkortet förblir Pågår. Se `docs/L13_APPLICATION_CORRECTIONS.md`. Publicerad för granskning som [PR #213](https://github.com/vilgotdidrikson/youth-job-mvp/pull/213), kodcommit `dc0aa64`; införd i dev via PR #213, merge `73d195a` 2026-11-12. Merge och commitens närvaro i origin/dev är kontrollerade; detta är inte liveacceptans. Publiceringskontroll 2026-11-12: all lokal kod på L13- och N21-brancherna motsvarar remote, F12/N19 `faeb138` och F26/N19 `7e98f81` finns i origin/dev och Vercel-kontrollerna för #212/#213 är gröna. PR #212 är mergad som `fa57e62`; N21 står För granskning efter statusavstämning i PR #214.

- Fortsättning reserverad före kodarbete 2026-11-12: Vilgot / Codex, `codex/l13-application-corrections-20261112`, från origin/dev `dbf8013`. Avgränsad rättelse av redan skickat jobbspecifikt profil-/CV-underlag: uttrycklig granskning och omdelning, versionskonflikt och neutral mottagarnotis i samma transaktion. Återanvänder befintlig delnings-/AI-revision och behörighet; ingen generell adminåtkomst, automatiska mejl eller ändring av avtalsbevis. Öppna PR:er kontrollerade (#212 och #40); ingen överlappande reservation. Övrig L13-rättelse/ärendehantering och inloggad acceptans i L17 kvarstår. Status Pågår och tidigare ägarskap bevaras.

- Fortsättning för granskning 2026-11-12: [PR #204](https://github.com/vilgotdidrikson/youth-job-mvp/pull/204), `codex/l16-l13-f20-case-followup-20261112`, Vilgot / Codex. L16: befintliga svars-/uppföljningsdatum och passerade frister i adminkön, sortering av inlästa öppna ärenden med tydlig sidbegränsning. L13: revisions-/konto-/sessionsbunden äldre historik samt bevarad komplettering vid statusläsning/sidbyte; bekräftad händelse tömmer utkastet. F20: statusanpassat nästa steg, svarsdatum och kontakt-/mejlbesked. 88 lokala API-/klient-/komponentkontroller, 54 lokala PostgreSQL-kontroller, verkligt återställt DevStaging-SQL-prov, sessions-/nyautentiserings-/inventeringsregressioner, riktad lint, TypeScript, designtokens och standardbygge passerar. Migrationen ändrar endast skyddade funktioner, inga tabeller/kolumner/buckets; inga verkliga handläggare eller QA-rester finns kvar. Positiv inloggad browser-/mobil-/fysisk MFA-acceptans kvarstår; previewmiljön stoppades av inkompatibel startflagga. Påminnelser, fristanpassning, femdagarsmål, mejl, incidenter och faktisk gallring är fortsatt öppna. Se `docs/L16_L13_F20_PRIVACY_CASES.md`. Hela kortets status bevaras.


- Fortsättning reserverad före kodarbete 2026-11-12: Vilgot / Codex, `codex/l16-l13-f20-case-followup-20261112`. L16: svarsfrist och uppföljningsbehov i skyddad adminkö. L13: sidvis äldre egen ärendehistorik och bevarad komplettering vid statusläsning. F20: tydlig ärendestatus, svarsdatum och nästa steg. Befintliga behörigheter/nyautentisering bevaras; inga nya handläggare, mejlutskick eller juridiska sluttexter. Aktuell dev och öppna PR:er kontrollerade; huvudkortens status och övriga reservationer bevaras.


- Leverans 2026-11-12, `codex/l16-l13-f20-privacy-cases-20261112`, Vilgot / Codex: egna personuppgiftsbegäranden med status/svar/komplettering (L13), separat handläggarbehörighet och ny lösenords-/TOTP-kontroll för ärendekö/övertagande/svar/avslut (L16), hjälp-/kontoingångar och kontaktfallback utan konto (F20). Tre privata tabeller och två namngivna migrationer införda i DevStaging; färsk inventering 92 relationer/fyra buckets. 54 lokala modell-/route-/komponentkontroller, 40 lokala PostgreSQL-kontroller och faktiskt återställt DevStaging-SQL-prov passerar; inga QA-rester eller verkliga handläggarbehörigheter kvar. Browserstart stoppades av testmiljön och räknas inte som godkänd acceptans. Nya begäranden nekas tills en kvalificerad handläggare är konfigurerad. Bilagor, mejlintag, påminnelser, incidenter och automatisk ärendegallring återstår. Se `docs/L16_L13_F20_PRIVACY_CASES.md`. Huvudkortet förblir Pågår; inget generellt export-/rättighetsärende blir automatiskt färdigt genom intake.

- Leveransavstämning 2026-11-12: PR #191 kräver befintlig tvåfaktor före exportskapande/återhämtning. #197 tillför privata CV-utkast till inventering/insamling och begränsad automatisk metadataprojektion. #200 tillför egen sluten projektion av notismarkeringar i insamling/ZIP; 23 faktiska paketkontroller passerar. Fritextgranskning, övriga källor/rättigheter, gallring och fullständigt exportflöde återstår; ingen komplett export påstås. Status Pågår bevaras.

- Leverans 2026-11-12, Vilgot / Codex, `codex/n10-l06-l13-indicator-preferences-20261111`: kontosparade olästmarkeringar (N10), kontobunden sparning och återläsning efter osäkert svar (L06), egen sluten inställningsprojektion i exporten (L13). Lokala regressioner, TypeScript, lint, bygge och 23 faktiska DevStaging-kontroller passerar. Se `docs/N10_L06_L13_INDICATOR_PREFERENCES.md`. Inloggad browser/fysisk mobil och övriga kortkriterier återstår; inte Klar.

- Samordnat tillägg 2026-11-09: Automatisk export fortsätter enligt befintligt mål. Nya L16 tillför skyddad manuell handläggning och fristbevakning, inte en parallell exportmotor. Manuell rutin ska kunna komplettera ofullständiga paket och ge fullständiga svar inom tillämplig frist när automatiken inte räcker. L12 styr ärendebilagor/arbetskopior. Rättelse av aktuella AI-bedömningar och underrättelse till mottagare ska verifieras; status och pågående ägare bevaras.

- CV-filinsamling reserverad före kodarbete 2026-10-29: Vilgot / Codex, `codex/l13-reviewed-cv-files-20261029`, offentlig reservation 3d44b9c. Serverintern hämtning av granskade egna PDF-referenser med användarklient, identitet före/efter, validerat manifest, neutrala filnamn, explicita saknade filer och byte-/väntgränser. 20 lokala filprov inklusive installerad SDK/simulerad HTTP, 76 paketregressioner, lint, TypeScript och bygge passerar. Inga livefiler eller DB-ändringar. Faktisk koppling till granskade ägda CV-poster, andra filformat/media, live-RLS, export-UI/API och gallring återstår. Se docs/L13_EXPORT_CV_FILES.md. L13 fortsatt Pågår.

- Ny kontoverifiering reserverad före kodarbete 2026-10-29: Vilgot / Codex, `codex/l13-fresh-account-verification-20261029`, offentlig reservation bd53f3c. Gemensam serverdel med originalidentitet före/efter lösenord, isolerad verifieringsklient och local logout av skapad verifieringssession. Återanvänd i kontoradering; felaktig sessionsstädning stoppar före privilegierad åtkomst. 24 riktade prov, faktisk DELETE-/klient-/dialogregression, 42 sekretessprov, kontoregressioner, lint, TypeScript och bygge passerar. Gammal handler reproducerar cleanup-regressionen (204 i stället för 502). Auth/HTTP är simulerade; ingen live-session/databas/produktion ändrad. Inte en återanvändbar exportgrant; sessionsrevokering, exportkoppling, innehållsgranskning, hämtning och gallring återstår. Se docs/L13_FRESH_ACCOUNT_VERIFICATION.md. L13 fortsatt Pågår.

- Privat fortsättning reserverad före kodarbete 2026-10-29: Vilgot / Codex, `codex/l13-private-review-reader-20261029`, offentlig reservation fd66c7e. Service-only SECURITY INVOKER-RPC för ungdomens egna privata delningsunderlag och historiska AI-bedömningar; fasta källor/fält, ungdomsfilter, UUID-sidor och nekad vanlig klient. Separat valfri serverklient i insamlingen, verifierad begärande identitet före/efter, fortsatt pending-granskning. 34 vanliga/36 med privat läsning. 120 lokala insamlingsprov, 76/21 regressioner, lint, TypeScript och bygge passerar. Verkliga SQL-/rollprov med 105 egna äldre bedömningar och främmande ungdom passerar före/efter DevStaging-migration 20261029101100; allt transaktionellt återställt, noll QA-rester. Anonym HTTP nekas 401. Positiv service-HTTP, innehållsgranskning, övriga källor, ny autentisering, hämtning och gallring återstår. Ingen användarexport eller produktion aktiverad. Se docs/L13_EXPORT_PRIVATE_READER.md. L13 fortsatt Pågår.

- Liveverifiering reserverad före arbete 2026-10-29: Vilgot / Codex, `codex/l13-live-collection-20261029`, offentlig reservation f75c4c7. 96 faktiska Auth/Data API/RLS-kontroller passerar för två ungdomar och två företag. Alla 34 valda källor lästes utan källfel; egna/främmande CV/fakturor/företagsmatchprofiler/tre opublicerade annonser/kravprofiler och 13 historiksnapshots kontrollerades. Fyra konton raderade via egen API; separat SQL: noll QA-konton, annonser, historiksnapshots och CV-meddelanden. Lint, Node-syntax och diff-check passerar. Ingen produktkod/behörighet/AI eller produktion ändrades. Positiva fixtures saknas för övriga valda källor; fullständig insamling, innehållsgranskning, Auth, hämtning och gallring återstår. Se docs/L13_EXPORT_LIVE_VERIFICATION.md. L13 fortsatt Pågår.

- Fortsättning reserverad före kodarbete 2026-10-29, Vilgot / Codex, `codex/l13-job-history-export-20261029`, publicerad reservation cc69c3e i docs/L13_EXPORT_JOB_HISTORY.md. Insamling av kravprofiler och versionshistorik via fullständigt lästa egna annonser; validerad numerisk sidnyckel, versionsdubbletter per annons och globala UUID-dubbletter bevarade. Totalt 34 relationer. 109 insamlingsprov, paketets 76/inventeringens 21 regressioner, lint, TypeScript och bygge passerar. Båda aktuella databasprojektionerna passerar med authenticated/RLS och tomt fiktivt konto i read-only DevStaging. Positiva innehålls-/HTTP-prov och resterande exportarbete återstår. Ingen publik export, nya privilegier eller databasändring. L13 fortsatt Pågår.

- Fortsättning reserverad offentligt före kodarbete 2026-10-29 i docs/L13_EXPORT_OWNED_SOURCES.md, Vilgot / Codex, `codex/l13-owned-export-20261029`, reservation 8b8191a. Intern insamling från 32 relationer: tio ytterligare egna företags-/rekryterings-/premiummetadatakällor, videometadata, rapporter och blockeringar. 94 lokala insamlingsprov, paketets 76/inventeringens 21 regressioner, lint, TypeScript och bygge passerar. Tio faktiska projektioner/filter passerar med authenticated/RLS och tomt fiktivt konto i read-only DevStaging-SQL; positiva innehålls-/HTTP-prov återstår. Legacy profilvideo nekades och lämnas not_collected utan nya privilegier. Ingen publik export eller databasändring; kvarvarande källor, innehållsgranskning, Auth, hämtning och gallring återstår. Se docs/L13_EXPORT_OWNED_SOURCES.md. L13 fortsatt Pågår.

- Fortsättning #150: intern insamling utökad från 15 till 22 källor med egna ansökningar/svar och deltagaravgränsade intresse-, match-, konversations-, meddelande- och anställningsuppgifter. Föräldra-/avsändarkontroll, globala meddelande-ID:n och fel utan delresultat. 70 lokala insamlingsprov passerar, inklusive installerad SDK mot simulerad HTTP; paketets 76 och inventeringens 21 regressioner, riktad ESLint, TypeScript och produktionsbygge/57 routes passerar också. Nytt liveprov för rekryterings-/chattfixtures återstår. Ingen publik export eller databasändring. Se docs/L13_EXPORT_COLLECTION.md. L13 fortsatt Pågår.

- Fortsättning reserverad före kodarbete 2026-10-29: Vilgot / Codex, `codex/l13-recruitment-export-20261029`. Utöka den interna exportinsamlingen med egna ansökningar/svar och avgränsade gemensamma intresse-/match-/chatt-/anställningskällor. Kontrollera båda deltagarrollerna, meddelandens konversation och avsändare, föräldrafel och historik utan breda profiljoins. Befintlig RLS och pending-granskning bevaras; ingen ny publik export, behörighet eller databasändring. Aktuell dev och öppna PR:er kontrollerade; ingen annan aktiv reservation övertas.

- Fortsättning reserverad före kodarbete 2026-10-29: Vilgot / Codex, `codex/l13-export-collection-20261029`. Serverintern insamling av uttryckligen valda egna datakällor med ägarfilter, stabil sidindelning, fel-/täckningsredovisning och separat granskningsgräns före paketering. Ingen ny publik exportväg, privilegieutökning, databasändring eller lagring av paket; återstående kategorier och autentisering/gallring/UI kvarstår. Aktuell dev och öppna PR:er kontrollerade.
- Leverans: [PR #149](https://github.com/vilgotdidrikson/youth-job-mvp/pull/149), serverintern insamling från 15 egna konto-/faktura-/CV-arbets-/aktivitets-/aviseringskällor. Ägarfilter/projektion i varje query, CV-meddelanden via egna sessioner, keyset till tom sida även med lägre servergräns, högst fyra samtidiga läsningar, källfel utan delrader och gemensamma budgetar. Auth verifieras före/efter. Alla 24 kategorier/85 relationer redovisas med kvarvarande granskning och ej insamlade källor. Ingen ny sida/API, paketlagring, databas-/behörighetsändring eller aktiverad export. Se docs/L13_EXPORT_COLLECTION.md.
- Lokal verifiering för #149: 45 insamlingskontroller inklusive installerad Supabase-SDK/simulerad HTTP, 1 005 poster med serversidor om sju, samtidighetsgräns, konto-/barnägarskap, sidfel/budgetar/JSON-fällor/avbrytning. Paketets 76 och inventeringens 21 regressioner, riktad ESLint, TypeScript och standardbygge/57 routes passerar. Fullständig insamling/rättighetsbedömning, ny autentisering, konsistens vid samtidiga ändringar, privat paket med beslutad frist/gallring och UI återstår. L13 förblir Pågår.
- Faktisk DevStaging-verifiering för #149 2026-10-29: 36 kontroller med två fiktiva ungdomskonton och ett företag, riktig Auth/Data API/RLS och faktura-RPC. Samtliga 15 valda källor lästes utan källfel; 105+1 egna CV-meddelanden, ingen främmande CV-historik/fakturadata, nekad anonym/fel-konto och direkt främmande session. Tre slutkonton raderade via egen API, separat SQL: 0 QA-konton/meddelanden/fakturaunderlag. Tidigare seed-/timeoutförsök är städade och dokumenterade, inte räknade som godkända. Pool/färre redundanta anrop löser reproducerad tidsgräns i slutprovet; ingen generell prestanda-/fullständighetsgaranti. Se docs/L13_EXPORT_COLLECTION.md.



- Fortsättning reserverad före kodarbete 2026-10-28: Vilgot / Codex, `codex/l13-export-package-20261028`. Återanvändbar paketering av uttryckligen avgränsade egna exportuppgifter: läsbar sammanställning, JSON, befintliga filbytes, komplett kategoriredovisning samt validering av konto, hemliga fält, storlek och arkivvägar. Ingen rå tabellinsamling, rättighets-/maskeringsautomatik, aktivering eller ny datadelning; autentisering, tillfällig lagring/gallring och UI följer separat. Ingen överlappning med #146:s laddnings-/privatvy/login-CSS.
- Leverans: [PR #147](https://github.com/vilgotdidrikson/youth-job-mvp/pull/147), paketeringsbibliotek för läsbar HTML, JSON och befintliga egna filbytes i ZIP. Separat serverförankrad kontoidentitet, 24 obligatoriska kategoristatusar, post-/filkonsistens, markering av saknade delar/filer, strukturellt hemlighets-/metadata-/arkivvägsskydd och explicita storleksgränser. Formatteringen gör inga data-/AI-/Storage-anrop och är ännu inte inkopplad i någon sida/API. Se docs/L13_EXPORT_PACKAGE.md.
- Verifierat för #147: 76 lokala kontroller, 79 med faktisk Chromium på extraherad HTML vid 375/1280 px; oberoende Python ZIP-/CRC-/UTF-8-extraktion, eget text-/filbevarande, scope/sekretess/path/storleksfel och browser-XSS/nätverks-/overflowkontroller. Visuell mobil-/desktopgranskning, inventerings-/serverfelsregressioner, riktad ESLint, TypeScript och standardbygge/57 routes passerar. Endast lokala fiktiva uppgifter. Auth/RLS, verklig insamling/maskering, lagring/gallring och export-UI återstår; L13 förblir Pågår.


- Native-dialogens avgränsade browserprov 2026-10-28: [PR #145](https://github.com/vilgotdidrikson/youth-job-mvp/pull/145). Båda rollerna vid 375/768/1280 px: modalitet, Tab/Escape/fokusretur, konto/lösenord, verkligt nekat lösenord och ett anrop vid dubbelklick. Kontot bevaras; formuläret töms. Lyckad UI-radering, fysisk mobil/flerflik och full L13 återstår. Se docs/L08_BROWSER.md.

- Fortsättning reserverad före arbete 2026-10-28: Vilgot / Codex, `codex/l13-export-inventory-20261028`. Datainventering inför automatisk export: aktuellt schema, ägarrelationer, privata/historiska underlag, filer, tredjepartsgränser och maskerings-/bedömningsbehov. Återanvändbart källregister och kontroll mot schemadrift. Ingen export av verkligt innehåll, ny datadelning eller ändrad databas/behörighet; exportfunktionens UI/paketfrist och verksamhetsbedömningar kvarstår. Öppna PR:er kontrollerade.
- Leverans: [PR #143](https://github.com/vilgotdidrikson/youth-job-mvp/pull/143). Schemainventering av DevStaging: 85 relationer (50 public/private, 35 Auth/Storage) och tre buckets, klassificerade i 21 grupper med ägar-/tredjepartsgränser, historiska/privata underlag, lokala utkast och externa/driftkällor. Inga användarrader/hemligheter lästa. Inget export-UI/API eller nytt dataflöde. Se docs/L13_EXPORT_INVENTORY.md.
- Verifierat för #143: aktuell metadata matchar hela registret; 21 negativa/positiva kontroller av driftverktyget, riktad ESLint och diff-check passerar. Ingen databasändring. Verktyget kräver uttrycklig metadatafil och är ingen live-anslutning eller export-/rättighetsverifiering. Externa/logg-/innehållsbedömningar, paketfrist, ansvar/kontakt och implementation återstår; L13 förblir Pågår.


- Samordnad F26-fortsättning 2026-10-28: [PR #142](https://github.com/vilgotdidrikson/youth-job-mvp/pull/142) skyddar mot blandade/inaktuella delningsversioner och ändrade krav i bedömnings-API:t. Modellfelvägen kontrollerar också aktuell åtkomst. Kontrollerade samtidighetsprov är simulerade; fullständigt rättelseflöde och automatisk export kvarstår. Se docs/F26.md.

- Faktisk HTTP-verifiering 2026-10-28: [PR #141](https://github.com/vilgotdidrikson/youth-job-mvp/pull/141). 13 kontroller passerar med två fiktiva konton/samma lösenord och privat PDF: fel konto/lösenord, egen radering, nekad Auth/färsk filåtkomst och upprepad radering. Tidigare cachad fil-URL nekas efter cirka 59 s; omedelbar spärr av cacheträffar påstås inte. Efterkontroll visar noll QA-konton/filer. Inloggad native-dialog/mobil och övrig L13/export återstår. Se docs/L13_DELETION.md.
- Nödvändig verifieringsuppföljning reserverad 2026-10-28: Vilgot / Codex, `codex/l13-cache-verification-20261028`. Faktiskt HTTP-prov efter PR #140 visar att filobjekt/Auth-konton raderas, medan en tidigare hämtad privat URL kan ge cacheträff direkt efter radering. Färsk URL med nonce ger 400/not_found och metadata visar noll testfiler/konton. Verifiera även gammal URLs eventualitet, korrigera testets omedelbarhetsantagande och dokumentera cachebegränsningen; inga produktionsinställningar eller utökade behörigheter.

- [ ] Klar
- Prioritet: P1, före skarp lansering
- Global ordning: 22.2
- Status: Pågår
- Granskning 2026-12-02: Granskad inom levererad omfattning. Huvudkortets övriga rättighets- och driftarbete följs separat.
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/l13-safe-account-deletion-20261028`, reserverad före kodarbete. Första leverans: återanvänd befintlig lösenordsverifiering/radering, ersätt prompt/confirm med lösenordsskyddad dialog, bind UI/API till uttryckligen bekräftat konto och skydda mot dubbla/sena anrop. Automatisk export, paketfrist och övriga rättighetsdelar byggs inte i denna leverans.
- Beslut: Automatisk export är huvudlösningen, inte enbart ett manuellt ärende. Manuell hjälp finns som komplement för frågor, fel, avgränsningar och begäranden som kräver särskild bedömning.
- Samordning: L05/L06 (behörighet, session och befintlig radering), L12 (gallring och undantag), F20 (information/kontakt), N19/F26 (profil och härledda bedömningar), N10 (övriga kontoval). Håll gemensam export-/raderingslogik återanvändbar för framtida mobilapp.

#### Funktion och omfattning

- Lägg Integritet och personuppgifter under Inställningar i båda rollerna. Ge ingångar till Ladda ned mina uppgifter, rättelse, Radera mitt konto och kontakt om integritet. En person utan åtkomst till sitt konto ska också kunna kontakta verksamheten; kräv inte enbart inloggad självbetjäning.
- Export kräver ny autentisering med en säker metod som passar kontot. Kontrollera ägarskap/behörighet vid beställning och hämtning; skydda mot gissade export-ID:n och obehörig hämtning. Be inte användaren skicka lösenord, API-nycklar eller rutinmässigt ID-kopior i chatt/mejl.
- Leverera en lättläst sammanställning, strukturerade uppgifter (exempelvis JSON) och relevanta befintliga filer. Inventera samtliga datakällor: konto, aktuell profil/CV, ansökningar och svar, matchningar, chattar, relevanta aktivitets-/statusuppgifter och personuppgifter i AI-bedömningar inklusive relevanta historiska versioner och privat arbetsmaterial som fortfarande behandlas. Exportera inte redan gallrade filer eller återskapa dem från backup för detta ändamål.
- Registerutdrag är mer än att hämta CV eller göra en databasdump. Ta även med tillämplig information om ändamål, uppgiftskategorier, mottagare, lagringstider/kriterier, källor där relevant, rättigheter och klagomål till IMY samt information om profilering/automatiserade beslut i den utsträckning som krävs. Skilj rätten till tillgång från dataportabilitet; en JSON-fil uppfyller inte ensam alla informationskrav.
- Bedöm andra personers rättigheter innan chattar, företagsanteckningar eller gemensamma underlag lämnas ut. Gör avgränsade maskeringar där det behövs; undanta inte all konversationshistorik slentrianmässigt och exportera aldrig andra personers hela profiler, hemligheter eller interna åtkomstnycklar.
- Skapa exportpaket privat och tillfälligt, med kortlivad behörig hämtning och automatisk fysisk radering efter en dokumenterad kort tidsfrist. Bestäm exakt tidsfrist före införandet. Visa skapande, klart, fel och utgånget paket; tillåt nytt försök utan dubbla obegränsat kvarvarande paket. Skicka inte exportinnehåll till externa analys-/AI-tjänster för formatering. Logga minimala tekniska uppgifter, inte innehållet.
- Rättelse: låt användaren redigera profil/CV och anmäla fel i matchningsunderlaget. Hantera uppdatering av härledda AI-bedömningar och eventuell information till mottagare enligt tillämpliga krav; gammal bedömning får inte fortsätta visas som aktuell efter rättat underlag.
- Kontoradering: tydlig konsekvensbeskrivning och säker bekräftelse med ny autentisering. Återanvänd och granska befintlig funktion före ny implementation. Omfatta konto, sessioner/åtkomst, profil, CV, media, exportpaket och relaterade uppgifter som ska raderas. Enbart dold profil eller raderat Auth-konto räcker inte. Hantera delade data, säkerhetskopior och separat motiverat bevarande enligt L12; informera vad som eventuellt behålls, varför och hur länge. L12:s normala lagringstider är inte ett generellt hinder mot tidigare radering.
- Erbjud kontakt för tillgång, rättelse, radering, begränsning, invändning och dataportabilitet där tillämpligt. Utse intern ansvarig och bevaka begäranden utan onödigt dröjsmål, normalt inom en månad. Automatiken får inte ersätta individuell prövning när det behövs. Verifiera identitet proportionerligt utan onödig insamling.

#### Klar när

- Jämför exporten mot en dokumenterad datainventering med fiktiva ungdoms-/företagskonton; profil/CV ensamt är inte godkänt. Kontrollera begriplig sammanställning, JSON, svenska tecken, filer och rättighetsinformation.
- Negativa tester: anonym, annan ungdom, annat företag, utgången länk, gammal session, dubbla jobb, fel under skapande/hämtning och samtidig kontoradering. Inga tredjepartsuppgifter eller hemligheter läcker; tillfälliga paket städas faktiskt även efter fel.
- Verifiera rättelse och hantering av inaktuella bedömningar samt självbetjäningsradering inklusive filer/åtkomst och dokumenterade undantag. Kontaktväg och intern rutin fungerar även när automatiken eller inloggningen inte gör det.
- Leverans: [PR #140](https://github.com/vilgotdidrikson/youth-job-mvp/pull/140).
- Implementerat: Samlad lösenordsskyddad raderingsdialog för samtliga roller, uttrycklig kontokoppling i klient/API, verifiering före privilegierad åtkomst och separat lösenordsverifieringsklient. Synkron dubbelklicksspärr, kontonycklad instans, tömda lösenord/val, 30 s väntetid och sanningsenligt okänt resultat utan automatisk omradering/global logout. Befintlig fil-/Auth-radering/adminspärr bevaras. Se docs/L13_DELETION.md.
- Verifierat: Faktisk gammal handler reproducerar kontomismatch (204 i stället för 409) med simulerad Auth. Ny handler, klient och UI-callbackprov, profile-journey, account-recovery, riktad ESLint och standardbygge/TypeScript/57 routes passerar med fiktiva publika byggvärden. Faktiskt dev-HTTP-protokoll för två fiktiva konton/privat PDF finns i PR #141 och docs/L13_DELETION.md; browser-/mobilkontroll räknas inte som utförd.
- Återstår / blockerare: Datainventeringen på schemanivå finns i PR #143; innehålls-/leverantörs-/rättighetsbedömning, kontaktadress/ansvarig, exakt exportpaketsfrist, automatisk export, rättelse och resterande verifiering återstår. Native-dialogens fokus/felväg i Chromium-viewport är verifierade i PR #145. Lyckad UI-radering, fysisk mobil och flerflikskontroll återstår; hela L13 är fortsatt Pågår.

<a id="l14"></a>
### L14 Verifiera leverantörsavtal och produktionskonton

- Dokumentkontroll 2026-11-09: Leverantörer lagring och rutiner är uppdaterat till v0.3 med ny publik källkontroll och skrivskyddade projektmetadata. Secondary/DevStaging bekräftas i eu-central-1 och Primary i eu-west-1; metadata är inget tillgänglighetstest. Vercels två projekt finns i samma team men abonnemang/DPA är inte kontoverifierade. Kontrollera det planerade Pro-bytet mot DPA:s Pro/Enterprise-omfattning och Hobby-begränsningen. Supabase DB-backup omfattar inte Storage-filer; OpenAI store false är inte nollagring; Zoho beskriver möjlig supportåtkomst utanför EES. Mapbox aktuell DPA-PDF kunde inte fulltextverifieras. Kontobunden kundpart, avtal, datadelning, länder/överföringsstöd, loggar och backupfrister återstår. Daterade källor och lista över kontobevis finns i dokumentet. Inga avtal, abonnemang eller inställningar ändrades.

- Komplettering 2026-11-09: Verifiera faktisk kontokund, avtalsanslutning och datainställningar per redan listad leverantör; koppla daterat kontrollresultat och kvarstående luckor till behandlingsförteckningen och F20:s saktext. Verkliga användaruppgifter får inte återanvändas för test/förbättring av MatchnWorks AI; leverantörens delningsval kontrolleras separat. Intresselistan är enbart för lanseringsbesked. Användningsstatistik är framtida möjlighet, inte beställd behandling eller infört analysverktyg.

- Samordnat tillägg 2026-11-09: Inventeringen omfattar Supabase, Vercel, OpenAI, Mapbox, Zoho, Loopia, GitHub och eventuella utvecklingsassistenter, analysverktyg och mejlvidarebefordringar. För varje behandling verifieras kundpart, roll, DPA-version/anslutning, underleverantörer/länder, överföringsstöd, åtkomst, loggar, backup och radering. Publik DPA är inte bevis på kontots avtal. CV-genereringens bredare strukturerade underlag/konversation ska få en kontrollerad gräns före externa anrop enligt N19/F26. OpenAI store: false bevisar inte noll säkerhetslagring eller EU-exklusiv behandling. Mapbox kräver granskning av SDK/plats/telemetri/cookies. Zoho-inkorg och SMTP tillför mottagare och innehåll; undvik CV/känsliga uppgifter i vanliga notismejl. Databasbackup och Storage-filbackup inventeras separat.

- [ ] Klar
- Prioritet: P1, före behandling av riktiga användaruppgifter i skarp tjänst
- Global ordning: 22.3
- Status: Pågår
- Ansvarig: Vilgot / Codex – kodens logggräns
- Branch/PR: `codex/l14-private-error-boundary-20261028`, reserverad före kodarbete 2026-10-28. Avgränsad servergranskning av egna felloggar och svar: fasta metadata i stället för råa felobjekt/leverantörssvar, bevarade produktflöden och syntetiska sekretess-/regressionstester. Inga avtals-/konto-/produktionsinställningar ändras. Öppna PR:er kontrollerade.
- Samordning: L10 (Vercel/lansering), L12 (lagring/backup), F20 (integritetstext), L13 (export/radering hos leverantörer). Slutlig avtalspart/personuppgiftsansvar för UF-verksamheten fastställs separat; kontots visningsnamn eller en framtida ägarandel avgör inte i sig GDPR-rollen.

#### Känt från användaren – ännu inte kontoverifierat

- Supabase, Vercel, OpenAI och Mapbox står i användarens namn; extern utvecklare har även owner-roll hos Supabase/Vercel. Separata personliga inloggningar, tvåfaktorsautentisering och minsta nödvändiga behörighet är målet; delade lösenord är inte ett teamupplägg. Utred behovet av dubbla owner-roller.
- Produktionsdatabasen anges ligga i West EU (Ireland). Kontrollera primär lagring, filer, backup, supportåtkomst, CDN, loggar och underleverantörer separat; EU-region är inte en garanti att all behandling stannar inom EU/EES.
- Vercel är Hobby och ska flyttas till Pro. Verifiera flytt och tillämpligt DPA före skarp behandling; kontrollera även tjänstevillkorens begränsning av Hobby till personlig icke kommersiell användning. Gratis tjänst innebär inte automatiskt icke kommersiell verksamhet.
- Ny OpenAI-organisation/kundupplägg planeras, liksom flytt/separering av Mapbox. Ett nytt personligt inloggningskonto är inte i sig ett rättsligt krav; kontrollera rätt organisation/projekt, avtalspart, fakturering och åtkomst. Flytta/rotera projektnycklar säkert utan driftavbrott och håll dev/produktion separata.
- Användaren uppger ingen separat besöksstatistik, felövervakning eller spårning. Verifiera kod, beroenden, plattformsinställningar, cookies och kartans nätverksanrop; tekniska loggar kan ändå behandla personuppgifter.
- Användaren minns inte DPA-acceptans. Status är inte verifierad, inte konstaterat saknat avtal. Fastställ om DPA ingår i tillämpliga standardvillkor eller kräver separat anslutning; signera inte dubbelt av slentrian.

#### Kontroller före lansering

- Dokumentera per leverantör: tjänst och ändamål, datafält som skickas, roll(er), rätt kund/avtalspart, tillämpligt DPA med version/datum/acceptansunderlag, underleverantörer, behandlingsländer, överföringsmekanismer och eventuell ytterligare bedömning, åtkomst, lagring samt export-/raderingsmöjligheter. Publicerade standardavtal är inte bevis på att rätt avtal gäller för kontot.
- Supabase: verifiera aktuellt avtal för respektive organisation, region och behandling utanför regionen. Vercel: verifiera Pro-kundupplägg/DPA, serverregioner och logginnehåll; abonnemangsbyte ensamt gör inte tjänsten GDPR-anpassad.
- OpenAI: stäng av frivillig delning av indata/utdata, feedback och utvärderings-/finjusteringsdata för MatchnWorks produktionsprojekt. Rekommenderad produktionsinställning är API call logging avstängd; felsökning med fiktiva data kan ske avgränsat i dev. Kontrollera verklig effekt och aktuella villkor. Datadelning för träning, dashboardloggar, säkerhetsloggar och API-funktioners lagring är separata frågor; avstängd loggning innebär inte noll lagring.
- Granska kodens AI-anrop, inklusive `store: false` där det stöds och passar funktionen, eventuell promptcache och andra lagringsfunktioner. Minimera skickade uppgifter; identitetsfält kan finnas i fri CV-/PDF-text trots att strukturerade fält utelämnas. Kontrollera logglagring, geografisk behandling och avtalsvillkor innan information till användare fastställs.
- Egna felsökningsloggar ska prioritera request-ID, felkod, tid och annan minimal teknisk metadata; undvik CV-text, chattinnehåll, hemligheter och hela AI-payloads. Metadata kan också vara personuppgifter och behöver avgränsad åtkomst/lagring.
- Mapbox: verifiera roll/DPA och vilka IP-, plats-, sök- och telemetriuppgifter som faktiskt skickas. Framtida mejlleverantör läggs till innan den används med riktiga uppgifter.
- Referenser att återkontrollera vid genomförandet: https://supabase.com/legal/customer-resources/data-processing-addendum ; https://supabase.com/legal/privacy-resources/data-residency-and-transfers-faq ; https://vercel.com/legal/dpa ; https://vercel.com/docs/plans/hobby ; https://openai.com/policies/data-processing-addendum/ ; https://developers.openai.com/api/docs/guides/your-data ; https://www.mapbox.com/legal/dpa .

#### Klar när

- Avtals- och dataflödesförteckningen är genomgången mot faktiska konton, kod och inställningar. Konkreta luckor är lösta eller innebär dokumenterad lanseringsblockerare; rekommendationer får inte markeras som redan utförda.
- Bekräfta rätt organisation/projekt, nycklarnas miljöseparering, åtkomst, Vercel Pro/DPA och OpenAI-inställningar utan att lägga hemligheter i dokument eller rapporter. Underbygg integritetstextens uppgifter om mottagare, träning, lagring och tredjeland.
- Implementerat: [PR #144](https://github.com/vilgotdidrikson/youth-job-mvp/pull/144), sex serverhandlers med fast metadata-/incidentgräns i stället för råa felobjekt, namn och leverantörsbodyer. Ansöknings-API:t ger fast svensk feltext och fångar kastande transport. Röstsessionens misslyckade body läses inte. Inga konto-/avtals-/databas-/RLS-inställningar ändrade. Se docs/L14_SERVER_FAILURES.md.
- Verifierat: Endast planering och tidigare genomläsning av offentliga leverantörsvillkor; inga signerade avtal, abonnemang eller privata kontoinställningar verifierade genom denna dokumentationsleverans.
- Återstår / blockerare: Rätt avtalspart/UF-ansvar, faktisk konto-/DPA-kontroll, planerade organisationsflyttar, inställningar och kod-/dataflödesgranskning.


<a id="l15"></a>
### L15 Avtal och rättsligt underlag för behandling på sidan

- Uppföljning 2026-12-08: Vilgot uppger att teamet med upprepade prov gick igenom samtliga flöden de bedömde som möjliga riskkällor och inte såg några problem. Ett exempel var personnummer i CV-skapandet. Teamets rapporterade observationer har lagts till i konsekvensbedömningen v0.4. Produktionskontroller och bedömning per berörd behandling hanteras enligt det underlaget.

- DPIA-underlag 2026-11-09: MatchnWork_konsekvensbedomning_v01.docx är förifyllt med omfattning, behovsbedömning, dataflöden, nödvändighet/alternativ och åtta riskområden R1–R8 med åtgärder och verifieringskrav. Riskvärdena är preliminär intern prioritering; kvarstående risk är inte fastställd. Målgruppssynpunkter, ansvariga, volymer, rättsliga grunder, minderårigflöde, AI-klassificering, kontobevis, verifierade skydd och ansvarigt slutbeslut återstår. Kontroller: primärkällor och produktbeslut, renderad DPIA sex sidor och leverantörsunderlag sju sidor visuellt granskade. Ingen produktkod, modellkörning eller funktionstest ingår. Dokumentationsbranch codex/l14-l15-dpia-documents-20261109; befintliga ägare, reservationer och statusar behålls.

- Dokumentläge 2026-11-09: Separata informationsutkast v0.1 finns nu enligt F20. Granskningsfält och faktiskt införande återstår; L15 är inte färdigställt genom dessa utkast.

- Komplettering 2026-11-09: Färdigställ behandlingsförteckningen mot faktiska flöden och förbered DPIA med behov/alternativ, barns risker, åtgärder, kvarstående risk och ansvarigt beslut. Arbetsutkast finns enligt dokumentförteckningen i den samlade GDPR-avstämningen; de är inte slutligt juridiskt godkända. F20 äger informationstexter/företagsmall och L14 faktisk leverantörskontroll; skapa inga parallella uppgifter. Vid nästa avtals-/bilagerevidering förs det senaste beslutet om omedelbart chattskrivskydd vid återkallande in.

- [ ] Klar
- Prioritet: P1, före berörd behandling och skarp kandidatåtkomst.
- Global ordning: 22.4. Rättsligt underlag är beroende även för berörda delar av L12–L14/F20/F26/N19 oavsett tabellordning; tekniska förberedelser får ske med syntetiska data.
- Status: Pågår
- Ansvarig: Vilgot / Codex – underlag
- Branch/PR: Dokumentunderlag `codex/l14-l15-dpia-documents-20261109`, [PR #195](https://github.com/vilgotdidrikson/youth-job-mvp/pull/195). Status Pågår avser påbörjat rättsligt underlag; produktimplementation är inte reserverad genom denna statusändring.
- Åtgärd: Omsätt granskat företagsavtal/artikel 26-bilaga samt ungdomsvillkor/integritetsinformation till versionshanterat godkännande och information. Roller ska motsvara faktisk behandling.

- Registrerings- och publiceringsfix 2026-12-09, För granskning. Vilgot / Codex på `codex/signup-terms-job-publishing`. Accepten för båda kontotyperna ligger i kontoregistreringen. Avtalstexten öppnas på begäran i en dialog. Företagsregistreringen visar formuläret för rekryteringsinformation till sökande. Annonser kan sparas under granskningen och blir synliga när företagets verifiering, avtal och rekryteringsinformation är klara. Pausade annonser förblir dolda.
- Prov för denna fix: verifierings- och publiceringsskript, inloggad mobil-/datorvy med simulerade API-svar samt återställda SQL-prov med fiktiva konton i DevStaging. Migration `20261209140132_l15_registration_and_job_publication.sql` är införd i DevStaging. Main behöver samma migration före driftsättning av webbändringen. Produktionsflödet och det faktiska e-postbekräftelsemejlet återstår att verifiera.

#### Företagets godkännande

- Visa företagsidentitet, organisationsnummer, företrädarens namn/roll, exakt avtal/bilaga och sparbar identisk kopia. Företagets registrerade kontaktmejl används för dataskyddsfrågor om en annan adress inte anges; inget extra krav på namngiven dataskyddsperson. Företaget länkar relevant egen rekryteringsinformation eller fyller i mallen enligt F20, med eventuellt dataskyddsombud där tillämpligt. Visa informationen före ansökan; företag utan extern policysida ska kunna använda mallen.
- Inloggad företrädare med verifierad mejl accepterar med två initialt tomma rutor: avtal inklusive bilaga respektive behörighetsintyg. Knapp: Godkänn och skicka för granskning. Mejlverifiering/egen försäkran bevisar inte ensamma firmateckningsrätt; admin följer dokumenterad kontrollmetod. Ingen extern signeringstjänst är beställd; rådgivaren bekräftar tillräcklig kontrollnivå.
- Servern sparar oföränderlig avtalstext/bilaga, versioner, företag, företrädare, konto och tidpunkt. Ge kopia/bekräftelse. Beslutad produktregel: bevara tidigare godkända versioner och kräv ny accept vid väsentliga ändringar före fortsatt användning av rekryteringsfunktionerna. L12 anger önskad bevarandetid under avtalsrelationen plus tre år efter avslut, med juridisk kontroll kvar.
- Publicering och kandidatåtkomst kräver både giltigt avtal och godkänd företags-/behörighetskontroll. Återkallad verifiering eller avslutat avtal ska spärra kandidatåtkomst. Spärren ska gälla även RPC/API/RLS/Storage, direktlänkar och gamla klienter. Testa också redan öppnad vy och återanvändning av utfärdade länkar; dokumentera deras faktiska giltighet utan att lova återkallelse av redan levererade externa kopior. Avtal får inte lova absolut nedladdningsskydd för levererade PDF-filer.
- Grundavtalet är inte en avgiftsbelagd beställning. Pris och separat rekryteringsbekräftelse återanvänder L03/L04/F06; ingen parallell fakturamotor eller framtida premiumbeställning införs.
- Företagsvillkor enligt senaste beslut: endast aktuell rekrytering, ingen egen kandidatbank/marknadsföring och ingen överföring till externa AI-tjänster. Efter anställning får bara nödvändiga uppgifter för anställningsavtal/personaladministration överföras under företagets separata ansvar, inte hela kandidatunderlaget eller AI-bedömningen. Företag får inte efterfråga känsliga uppgifter eller onödiga personnummer i plattformens frågor. Återkallad ansökan spärrar CV/svar/AI direkt och notifierar neutralt; textchatten skrivskyddas enligt L12. Misstänkt personuppgiftsmissbruk får medföra tillfällig kandidatspärr under utredning.

#### Ungdom och rättsligt underlag

- Minimiålder 15 år: validera födelsedatum även på server/databas och skydda direktanrop och senare ändring av profil. Slutligt flöde för 15–17-åringar fastställs juridiskt; samtyckesålder är inte samma sak som avtalsförmåga.
- Separera integritetsinformation, avtalsaccept och specifika frivilliga val där samtycke behövs. Dokumentera och möjliggör återkallande; informera om ändamål och konsekvenser. N19 hanterar separat val för återanvändbara profilsvar.
- Fastställ ansvariga operatörsparter, artikel 26-gräns och ansvarsfördelning, ändamål/grunder för varje behandling och behandlingsregister. Artikel 26-sammanfattning ska vara tillgänglig och rättigheter kunna utövas mot varje gemensamt ansvarig.
- Färdigställ faktisk DPIA med nödvändighet/alternativ, risk före/efter åtgärder, testbevis och ansvarigt beslut. Bedöm eventuellt dataskyddsombud och förhandssamråd vid kvarstående hög risk. Samtycke eller en mall gör inte otillåten behandling laglig.
- Bedöm CV-formatering och rekryteringsbedömning separat enligt AI-förordningen. Verifiera aktuell klassificering, skyldigheter och tillämpningsdatum mot gällande rätt; tidigare preliminära datum är inte fastställt besked.

#### Klar när

- Namngivna ansvariga, gränser/grunder, minderårigas flöde och nödvändiga texter är fastställda för verklig funktion; rådgivarbesked och kvarstående frågor är spårbara.
- Fiktiva företag/ungdomar verifierar accept, exakt kopia/version, adminprövning, ändringar, åldersgräns och information före AI/ansökan. Fel konto/företag/version, gammal session, dubbla anrop och direkt API-/Storage-väg är negativt testade. L12:s frister följs.
- Implementerat: Dokumentunderlag/DPIA-utkast finns enligt PR #195 och kortets dokumentläge. Versionshanterad avtalsaccept, företags-/åldersspärrar och övrig produktkod i detta kort återstår; inga avtal eller godkännanden aktiveras genom underlaget.
- Verifierat: Dokumentkrav avstämda mot befintlig plan och samtalets beslut; inga nya funktions-/användartester.
- Återstår / blockerare: Juridiska besked, sluttexter, implementation och verklig dev-verifiering.

<a id="l16"></a>
### L16 Skyddade personuppgiftsärenden och incidenthantering
- För granskning 2026-11-22: Skyddade ärenden, incidentkö och separata PDF-bilagor kompletterade med schemalagda, innehållsfria påminnelser till behöriga handläggare i appens notiser. Sammanhängande rollprov och schemaverifiering görs i DevStaging.
- Lokalt 2026-11-22: Separat incidentkö med vetskapstid, intern dokumentation, tilldelning, uppföljning och avslut. Privata bilagor i avskilda databastabeller med ny tvåfaktor vid varje listning, uppladdning och hämtning. Listvyn uppmärksammar inlästa frister inom sju dagar. Externa påminnelser, fullständig incidentövning och inloggad verifiering återstår.
- Lokalt 2026-11-22: Det sparade gallringsdatumet visas i handläggarvyn och gallringsåtgärden blir tillgänglig när datumet har passerats. Datumet lämnas inte ut i sökandens projektion. Privata bilagor, fristpåminnelser, incidenthantering och verifiering med handläggarnas tvåfaktorskonton återstår.
- För granskning 2026-11-18: [PR #224](https://github.com/vilgotdidrikson/youth-job-mvp/pull/224), `codex/l16-case-input-safety-20261118`. Tre robusthetsdelar: lokala datum måste motsvara inmatad kalendertid (även sommartidsgap); ändrat mejlsvar/sändningsdatum kräver ny sändningsbekräftelse; oväntat registreringsfel bevarar samma UUID/underlag och kräver återläsning. 241 lokala kontroller (57 API, 106 modell/klient, 78 komponentcallback), TypeScript, riktad ESLint, diffkontroll och standardbygge passerar. Kontrollerade Auth/hooks/HTTP; ingen inloggad browser-/mobil-/fysisk MFA-acceptans påstås. Inga schema-/behörighets-/produktionsändringar. Huvudkortet förblir Pågår; tidigare kvarvarande arbete gäller. Se `docs/L16_L13_F20_PRIVACY_CASES.md`.
- Reserverad före kodarbete 2026-11-18: Vilgot / Codex, `codex/l16-case-input-safety-20261118`. Tre delar: strikt lokal datumvalidering i ärendeformulär; ny sändningsbekräftelse efter ändrat mejlsvar/datum; säkert okänt resultat vid oväntat kast från registreringsanrop. Dev och öppna PR:er kontrollerade, inga öppna. Inga schema-/behörighetsändringar; huvudkortets status bevaras.
- Fortsättning för granskning 2026-11-17: [PR #223](https://github.com/vilgotdidrikson/youth-job-mvp/pull/223), `codex/l16-email-case-intake-20261117`. Tre delar byggda: manuellt mejlintag utan konto med fryst idempotent återhämtning; skyddad mejlkö/kontakt och ursprunglig mottagningstid för befintliga datum; registrering av redan externt skickat svar med explicit bekräftelse och faktisk sändningstid. Ingen brevlåda/automatisk mejlsändning eller kontokoppling via adress. 233 lokala API-/modell-/komponentkontroller (57/100/76), 125 lokala PostgreSQL-prov och utökat återställt DevStaging-SQL-prov passerar. CLI-migration `20261117182648_privacy_case_email_intake.sql` införd enbart i DevStaging; grants/invoker/search_path verifierade, inga QA-rester/konfigurerade handläggare och oförändrade säkerhetsråd. Färsk katalog före/efter granskar exakt tre privata fält; 92 relationer/fyra buckets och 33 inventeringskontroller passerar. Befintlig Auth/MFA (114), insamling (122), exportpolicy (232), TypeScript, riktad ESLint, tokens och standardbygge passerar. Positiv inloggad webb/mobil/fysisk MFA, verkliga handläggare, identitetsprövning, bilagor/incidenter/fristanpassning/bakgrundspåminnelser/gallring återstår. Se `docs/L16_L13_F20_PRIVACY_CASES.md` och `docs/L13_EXPORT_INVENTORY.md`; huvudkortens statusar/ägare bevaras, inget helt kort markeras Klar.
- Fortsättning reserverad före kodarbete 2026-11-17: Vilgot / Codex, `codex/l16-email-case-intake-20261117`. Tre delar i befintlig L16-handläggning: manuellt mejlintag utan konto; skyddad kontakt/källavgränsning med ursprunglig mottagningstid och befintliga frister; registrering av redan externt skickat svar med explicit bekräftelse och verklig sändningstid. Inga mejl hämtas/skickas automatiskt, konton kopplas inte genom mejladressen och inga riktiga behörigheter tilldelas. Ny metadata-/exportinventering för avgränsade privata fält. Aktuell dev och öppna PR:er kontrollerade (inga öppna); huvudkortens ägare/statusar och tidigare reservationer bevaras.
- Fortsättning för granskning 2026-11-17, [PR #222](https://github.com/vilgotdidrikson/youth-job-mvp/pull/222), Vilgot / Codex: planerad/genomförd intern uppföljning med separat auditdatum, versionskontroll och säkra återförsök; interna händelser undantas från ägarens projektion/historik; serverköer för passerad svarsfrist respektive uppföljning. Svarsfrist/status/första publika återkoppling ändras inte. 194 lokala route-/klient-/komponentkontroller, 99 lokala PostgreSQL-prov, återställt DevStaging-SQL-prov, 33 inventeringskontroller, sessions-/exportregressioner, TypeScript, riktad lint, designtokens och standardbygge passerar. Migration införd endast i DevStaging, inga nya verkliga behörigheter eller testrester. Ny metadata stämmer med 92 relationer/fyra buckets; auditfält och två redan befintliga Auth-kolumner är explicit granskade i tillägg utan omskrivning av gamla kataloger. Chromium nekades start; positiv browser/mobil/fysisk MFA kvarstår. Se `docs/L16_L13_F20_PRIVACY_CASES.md`; huvudkortens status bevaras.
- Fortsättning reserverad före kodarbete 2026-11-17: Vilgot / Codex, `codex/l16-case-review-planning-20261117`. Tre delar i L16: planera nästa interna uppföljning inom 30 dygn, registrera genomförd uppföljning utan publikt svar samt serverköer för passerad svarsfrist/uppföljning. Revisions-/sessionsbundet och spårbart uppföljningsdatum i befintlig händelselogg; interna händelser hålls utanför ägarens historik. Externa svarsfrister, verkliga handläggare, mejlutskick och produktion ändras inte. Färsk DevStaging-inventering krävs för auditfältet. Aktuell dev och öppna PR:er kontrollerade (inga öppna); huvudkortens status/ägare bevaras.
- Fortsättning för granskning 2026-11-17, [PR #221](https://github.com/vilgotdidrikson/youth-job-mvp/pull/221), Vilgot / Codex: serverfiltrerad handläggarkö med bibehållet filter över sidor och korrekt urval efter åtgärd; exakt konto-/sessionsbundet ärendeuppslag även utanför första sidan; internt femarbetsdagarsmål och första publika återkoppling från hela händelsehistoriken. 167 lokala route-/klient-/komponentkontroller, 79 lokala PostgreSQL-prov, återställt DevStaging-SQL-prov, sessions-/nyautentiseringsregressioner, TypeScript, riktad lint, designtokens och standardbygge passerar. Migrationen är införd enbart i DevStaging; två nya servicebegränsade läsfunktioner och härledd projektion, inga nya tabeller/kolumner/grants till klientroller. Noll QA-rester och noll verkliga handläggare; säkerhetsrådgivarens befintliga nivåer/antal oförändrade. Inloggad browser/mobil/fysisk MFA och bakgrundspåminnelser kvarstår. Se `docs/L16_L13_F20_PRIVACY_CASES.md`; huvudkortens status bevaras.
- Fortsättning reserverad före kodarbete 2026-11-17: Vilgot / Codex, `codex/l16-l13-case-queue-20261117`. Tre delar: serverfiltrerad handläggarkö (L16), behörigt exakt ärendeuppslag för ägare/handläggare (L13/F20) och internt femarbetsdagarsmål för första återkoppling (L16). Återanvänd befintliga ärenden/händelser och ny lösenords-/TOTP-verifiering; inga nya tabeller, datakällor, handläggarbehörigheter, mejl eller ändrade externa frister. Aktuell dev och öppna PR:er kontrollerade (inga öppna). Tidigare ägare/statusar bevaras; N23 inväntar aktiveringsklar gallring, N19/N20 dataskyddsavstämning och L02/L03 verklig leverans respektive fakturabeslut.
- Fortsättning för granskning 2026-11-17, [PR #220](https://github.com/vilgotdidrikson/youth-job-mvp/pull/220), Vilgot / Codex: L13 låser upp en definitivt nekad begäran för rättelse; osäkert resultat behåller samma ID/innehåll och kräver återläsning. L16 bevarar oskickade handläggarsvar i kontobundet minne vid tillfälliga fel/statusläsning, men tömmer vid nekad åtkomst, manuell tömning eller fem minuter. F20 verifierar exakt ärende/händelse/åtgärd/text innan sparbesked; servern skiljer avvisad skrivning från okänt resultat efter dispatch. 122 lokala route-/klient-/komponentkontroller samt sessions-/nyautentiseringsregressioner, TypeScript, riktad lint, designtokens och standardproduktionsbygge passerar. Chromium nekades start av miljön; ingen positiv browser-/mobil-/fysisk MFA-acceptans påstås. Inga schema- eller behörighetsändringar. Se `docs/L16_L13_F20_PRIVACY_CASES.md`. Huvudkortets status bevaras.
- Fortsättning reserverad före kodarbete 2026-11-17: Vilgot / Codex, `codex/l13-l16-f20-case-recovery-20261117`. Tre avgränsade förbättringar: L13 rätta nekad begäran utan låst formulär; L16 bevara oskickat handläggarsvar vid tillfälliga fel med fortsatt tömning vid åtkomstförlust/tidsgräns; F20 verifiera att sparbekräftelse gäller rätt ärende/händelse. Aktuell dev och öppna PR:er kontrollerade (inga öppna). Inga schema-, behörighets- eller mejländringar; huvudkortens status bevaras.

- Fortsättning för granskning 2026-11-12: [PR #204](https://github.com/vilgotdidrikson/youth-job-mvp/pull/204), `codex/l16-l13-f20-case-followup-20261112`, Vilgot / Codex. L16: befintliga svars-/uppföljningsdatum och passerade frister i adminkön, sortering av inlästa öppna ärenden med tydlig sidbegränsning. L13: revisions-/konto-/sessionsbunden äldre historik samt bevarad komplettering vid statusläsning/sidbyte; bekräftad händelse tömmer utkastet. F20: statusanpassat nästa steg, svarsdatum och kontakt-/mejlbesked. 88 lokala API-/klient-/komponentkontroller, 54 lokala PostgreSQL-kontroller, verkligt återställt DevStaging-SQL-prov, sessions-/nyautentiserings-/inventeringsregressioner, riktad lint, TypeScript, designtokens och standardbygge passerar. Migrationen ändrar endast skyddade funktioner, inga tabeller/kolumner/buckets; inga verkliga handläggare eller QA-rester finns kvar. Positiv inloggad browser-/mobil-/fysisk MFA-acceptans kvarstår; previewmiljön stoppades av inkompatibel startflagga. Påminnelser, fristanpassning, femdagarsmål, mejl, incidenter och faktisk gallring är fortsatt öppna. Se `docs/L16_L13_F20_PRIVACY_CASES.md`. Hela kortets status bevaras.


- Fortsättning reserverad före kodarbete 2026-11-12: Vilgot / Codex, `codex/l16-l13-f20-case-followup-20261112`. L16: svarsfrist och uppföljningsbehov i skyddad adminkö. L13: sidvis äldre egen ärendehistorik och bevarad komplettering vid statusläsning. F20: tydlig ärendestatus, svarsdatum och nästa steg. Befintliga behörigheter/nyautentisering bevaras; inga nya handläggare, mejlutskick eller juridiska sluttexter. Aktuell dev och öppna PR:er kontrollerade; huvudkortens status och övriga reservationer bevaras.


- Leverans 2026-11-12, `codex/l16-l13-f20-privacy-cases-20261112`, Vilgot / Codex: egna personuppgiftsbegäranden med status/svar/komplettering (L13), separat handläggarbehörighet och ny lösenords-/TOTP-kontroll för ärendekö/övertagande/svar/avslut (L16), hjälp-/kontoingångar och kontaktfallback utan konto (F20). Tre privata tabeller och två namngivna migrationer införda i DevStaging; färsk inventering 92 relationer/fyra buckets. 54 lokala modell-/route-/komponentkontroller, 40 lokala PostgreSQL-kontroller och faktiskt återställt DevStaging-SQL-prov passerar; inga QA-rester eller verkliga handläggarbehörigheter kvar. Browserstart stoppades av testmiljön och räknas inte som godkänd acceptans. Nya begäranden nekas tills en kvalificerad handläggare är konfigurerad. Bilagor, mejlintag, påminnelser, incidenter och automatisk ärendegallring återstår. Se `docs/L16_L13_F20_PRIVACY_CASES.md`. Huvudkortet förblir Pågår; inget generellt export-/rättighetsärende blir automatiskt färdigt genom intake.

- Komplettering 2026-11-09: Dokumentera rutin när känsliga uppgifter/personnummer ändå lämnas i CV/fritext: begränsa åtkomst, hjälp ungdomen ta bort/ersätta innehållet, följ upp delade ansökningskopior och mottagare och undvik nya onödiga kopior. Frågeförbud och företagets begränsade användning anges i L15. Vid misstänkt missbruk kan kandidatåtkomst tillfälligt spärras under dokumenterad utredning; detta ger inte bredare generell adminläsning.

- [ ] Klar
- Prioritet: P1, fungerande rutin före berörd skarp behandling; automatisering kan ske stegvis.
- Global ordning: 22.5
- Status: Pågår
- Granskning 2026-12-02: Granskad enligt Vilgots separata test av personuppgiftsärenden. Databasproven verifierade behörig respektive nekad åtkomst. Återstående arbete i huvudkortet följs separat.
- Ansvarig: Vilgot / Codex – säkerhetsgrund
- Branch/PR: Säkerhetsgrund `codex/n10-l06-l16-totp-20261109`, [PR #189](https://github.com/vilgotdidrikson/youth-job-mvp/pull/189). Ärende-/incidentprodukt och handläggarbehörigheter återstår; denna statusändring tilldelar ingen åtkomst.
- Beslut 2026-11-09: Separat skyddad del av adminsidan för support- och personuppgiftsärenden; uppgifter lagras i Supabase. Eventuella bilagor lagras privat med samma åtkomstgräns. Alla fem (Vilgot, William, Melker, Tom och Max) ska uttryckligen ges ärende-/incidentbehörighet via varsitt personligt adminkonto med obligatorisk tvåfaktorsautentisering; alla fem får även åtkomst till den gemensamma mejlen. Det tidigare förslaget om bara Vilgot och Max ersätts av detta beslut. Juridiskt ansvar är en separat bedömning. L12 anger beslutade ärendefrister.
- Avgränsning: Återanvänd L13:s export/radering och L05:s rapport-/adminskydd. Ingen ny generell rätt att läsa kandidater och ingen separat exportmotor.

#### Ärendeflöde och åtkomst

- info@matchnwork.se är möjlig ingång. Spara mottagningsdag, berörd användare/kontakt, begäran, handläggare, status, åtgärder, beslut, avslut och gallringsdag. För över bara relevant mejlinnehåll; även inkorg/vidarebefordran behöver gallras.
- Privata bilagor i avskild lagring med ärendebehörighet i API/databas/Storage. Inga publika URL:er; spara inte hela CV:n/chattar eller ID-handlingar rutinmässigt. Logga nödvändiga åtkomst-/åtgärdshändelser utan innehållskopior.
- Alla fem har uttryckligen beslutad handläggarbehörighet, oavsett övrig teamroll; en framtida vanlig admin eller utvecklare får inte automatiskt samma behörighet. Andra ungdomar/företag och obehöriga konton nekas. Kandidatunderlag får öppnas bara vid dokumenterat konkret support-/incidentbehov. Kontrollera handläggarbehörighet och uppfylld tvåfaktorsautentisering på servern för läsning, ändringar och privata bilagor; en UI-spärr ensam räcker inte.
- Hantera tillgång, rättelse, radering, begränsning, invändning och dataportabilitet enligt respektive förutsättningar. Proportionerlig identitetskontroll och normalt en månads frist; tillåten förlängning/skäl meddelas inom första månaden. Vidarebefordran till arbetsgivare startar inte ny frist. Kontakt fungerar även utan inloggning.
- Automatisk export kvarstår i L13. Manuell rutin måste kunna komplettera ofullständiga paket och ge fullständiga svar i tid medan automatiken byggs. Säker leverans efter identitetskontroll; inga exportpaket till AI för granskning eller rutinmässigt som öppen mejlbilaga. Underrätta mottagare om rättelser/radering när det krävs.
- Beslutad intern målsättning: första återkoppling inom fem arbetsdagar. Följ upp öppna integritetsärenden och incidenter minst var 30:e dag. Visa sista tillämpliga svarsdatum och påminn före tidsfristen; fem arbetsdagar/30-dagarsuppföljning ersätter eller förlänger inte externa frister. Den som är tillgänglig markerar ”Jag hanterar detta”; tillåt spårbart övertagande och undvik dubbel handläggning vid samtidiga anrop.
- Begäran görs normalt inloggad; via mejl krävs separat proportionerlig identitetskontroll utan rutinmässig ID-kopia. Behåll kontaktväg utan konto. Notismejl innehåller bara ärendenummer och länk till skyddad adminvy, inte ärendeinnehåll/personuppgifter/bilagor. Överflödiga inkorgskopior/bilagor raderas inom 30 dagar efter överföring till ärendet. Tillfälliga exportfiler följer entimmesfristen i L12/L13.
- Anmälan om fel i skickad ansökan/AI-bedömning ska kunna kopplas till rätt ansökan, handläggas, rättas och följas av meddelande till berörda företag; återanvänd F26/N19/L13.

#### Incidenter

- Misstänkt dataläcka eller obehörig åtkomst rapporteras internt omedelbart till Vilgot och Max som samordnar. Om båda är frånvarande kan någon av övriga tre ta över direkt. Möjliggör omedelbara skyddsåtgärder inom behörighet utan gruppmöte: spärra åtkomst, pausa berört flöde och återkalla nycklar/sessioner vid behov.
- Dokumentera vetskapstid, händelse, berörda uppgifter/personer, risk, åtgärder och kontakter. Samordna med arbetsgivare/leverantörer men bevaka varje parts skyldigheter. Bedöm IMY-anmälan utan onödigt dröjsmål och när tillämpligt inom 72 timmar från vetskap; information till berörda vid hög risk utan onödigt dröjsmål. Dokumentera även skäl att avstå.
- Incidentbevis begränsas och skyddas separat. Beslutad önskad normalfrist är tolv månader efter avslut enligt L12, med juridisk kontroll kvar. Dokumentera avgränsat undantag, skäl och nästa omprövning när längre lagring behövs. Normalfristen får inte medföra radering under pågående tillsyn eller dokumenterat rättsligt ärende.

#### Klar när

- Fiktiva ärenden kan tas emot, tilldelas, följas upp, avslutas och gallras. Frister och skyddade bilagor fungerar; vanliga ärenden skiljs från incidenter och modereringsrapporter.
- Positiva tester för samtliga fem personliga handläggarkonton med tvåfaktor och negativa tester för admin utan särskild ärendebehörighet, otillräcklig tvåfaktor, anonym, ungdom, företag, fel ärende/bilage-ID och gammal session. Prova samtidig övertagning, uteblivna påminnelser/återförsök och att notismejl saknar innehåll. Inga direktanrop kringgår handläggarbehörighet.
- Verifiera avslut/återöppning utan tyst evig förlängning, radering/återförsök, backup-/mejlkopior och rättelse till mottagare. Incidentövning sker med syntetiska data; skicka inte verklig IMY-anmälan som test.
- Implementerat: Serverkontroll av aktiv AAL2/tvåfaktorssession och kontobunden autentiseringsapp som förberedelse i PR #189. Ärendehantering, obligatorisk MFA på alla relevanta adminvägar, handläggarbehörighet, bilagor och fristflöden är ännu inte byggda genom denna leverans.
- Verifierat: PR #189: riktiga SDK-/komponent-/serverfunktioner med simulerad transport, regressioner, TypeScript/lint/bygge samt nekat oinloggat liveanrop. Ingen fysisk autentiseringsapp eller behörig ärendehantering har verifierats. Se `docs/N10_L06_L16_TOTP.md`.
- Återstår / blockerare: Faktiska handläggarbehörigheter, implementation, dev-verifiering och fastställelse av kvarvarande juridiska gränser.


## Designaudit 2026-10-22 – kort

Kort skapade 2026-10-25 från [docs/DESIGN_AUDIT_2026-10-22_1.md](DESIGN_AUDIT_2026-10-22_1.md). Audit-dokumentet har fynd, filer och mått; korten nedan har status och ansvar. Följ AGENTS.md och reservera ett kort innan arbetet börjar. Ordningen följer audit-dokumentets förslag: DA-04 → DA-05 → DA-06 som ett designsystemblock, DA-12 parallellt en vy i taget, därefter P3-punkterna. Korten är placerade sist i den gemensamma ordningen (61–72) och kan prioriteras om. DA-19–DA-21 lades till 2026-11-12 från webbläsargranskningen i driftsatt dev (global ordning 73–75).

Fynd som enligt audit-dokumentet hör till befintliga kort har inga egna kort utan ligger som tillägg där: DA-03, DA-10 och DA-17 i [D05](#d05), DA-07 i [D07](#d07), DA-08 och DA-09 i [F20](#f20).

<a id="da-01"></a>
### DA-01 Landningssidans illustrationer är tomma under 1024px

- [x] Klar
- Prioritet: P1
- Global ordning: 61
- Status: Klar
- Ansvarig: Max / Claude
- Branch/PR: `claude/da01-platform-visuals-20261022`, [PR #95](https://github.com/vilgotdidrikson/youth-job-mvp/pull/95), mergad till dev `50d6a49`.
- Källa: [docs/DESIGN_AUDIT_2026-10-22_1.md](DESIGN_AUDIT_2026-10-22_1.md#da-01), som har fynd, filer och mått.
- Åtgärd: Ge varje SVG-instans i plattformssektionen egna gradient-id så att mobilillustrationerna inte pekar på gradienter i den dolda desktopkolumnen.
- Klar när: Alla fem mobilillustrationer visar sina gradienter vid 375 och 800px; inga dubblerade id.
- Samordning / beroenden: Se reservationen DA-01 under Gemensam prioriteringsordning (implementation, test och verifiering i driftsatt dev 2026-10-22).
- Implementerat: Se Branch/PR.
- Verifierat: Se Branch/PR.
- Återstår / blockerare: —

<a id="da-02"></a>
### DA-02 Favicon, appikoner, delningsbild och sidtitlar

- [x] Klar
- Prioritet: P1
- Global ordning: 62
- Status: Klar
- Ansvarig: Max / Claude
- Branch/PR: branch `Max`, se reservationen DA-02 under Gemensam prioriteringsordning.
- Källa: [docs/DESIGN_AUDIT_2026-10-22_1.md](DESIGN_AUDIT_2026-10-22_1.md#da-02), som har fynd, filer och mått.
- Åtgärd: Ersätt standardfavicon, lägg till appikoner, manifest och delningsbild samt egna sidtitlar för publika sidor.
- Klar när: Varje publik sida har egen titel, ikon-, manifest- och delningslänkar fungerar och pekar på publikt nåbara adresser.
- Samordning / beroenden: Kontroll i driftsatt dev (inklusive att `og:image` är publikt nåbar) återstår; se reservationen.
- Implementerat: Se Branch/PR.
- Verifierat: Se Branch/PR. Verifierat i driftsatt dev 2026-10-26 (Max / Claude), Chromium vid 375 px, 54/54: egen titel på `/`, `/features`, `/pricing`, `/login`, `/signup`, `/forgot-password` och `/privacy` (sju olika); favicon, SVG-ikon, Apple-ikon, manifest och delningsbild svarar 200 med rätt typ på publik adress; manifestets ikoner svarar 200.
- Återstår / blockerare: Fysisk mobil/appinstallation är inte provad.

<a id="da-04"></a>
### DA-04 Samla färgtokens och ta bort hårdkodade och drivande färger

- [x] Klar
- Prioritet: P2
- Global ordning: 63
- Status: Klar
- Ansvarig: Max / Claude
- Branch/PR: branch `Max`; reserverad före kodarbete 2026-10-25 (DA-04, DA-05 och DA-06 som ett designsystemblock enligt audit-dokumentet, på användarens uttryckliga begäran). Ingen databasändring. Fortsatt 2026-10-29 och 2026-11-13 på branch `Max`. Fortsättning reserverad före kodarbete 2026-11-16, Max / Claude, branch `Max` från origin/dev `890675e`: företagssidans färgvärden i `components/recruitment.module.css`, `app/company/company-design.css` och `components/company-verification-status.css` till theme-tokens. `product-design.css` (DA-12) och `globals.css` ingår inte. Öppna branches kontrollerade; ingen överlappande CSS. Fortsättning reserverad före kodarbete 2026-11-16, Max / Claude, branch `Max` (efter `1436f59`): ungdomssidans färgvärden i `app/profile/profile.css`, `components/profile-journey.module.css`, `components/recruitment-profile.module.css`, `app/applications/applications-design.css` och `app/notifications/activity.module.css` till theme-tokens; jobbkortets och annonsens bildfärger ligger kvar som illustration. Ingen logik ändras; profilflödets ägare (F15/F16/F18) berörs bara visuellt. Öppna branches kontrollerade; ingen överlappande CSS.
- Källa: [docs/DESIGN_AUDIT_2026-10-22_1.md](DESIGN_AUDIT_2026-10-22_1.md#da-04), som har fynd, filer och mått.
- Åtgärd: Bestäm värdena i `app/styles/theme.css` (ett värde för `--color-surface-soft` och de saknade tokens som används), ta bort tokenblocket på `.mnw-product` och lokala `--ink`/`--muted`/`--rose`/`--accent`, ersätt hex-värden fil för fil med början i chatten (avvikande palett) och `product-design.css`, och lägg till ett kontrollskript som larmar om antalet hex-värden utanför `theme.css` ökar.
- Klar när: Bara `theme.css` definierar färgvärden (undantag: SVG-illustrationer och kartan), chattens palett stämmer med resten och tokenkontrollen körs.
- Samordning / beroenden: Görs före DA-05 och DA-06. Profilbyggets tokens i `components/profile-steps/profile-steps.module.css` flyttas hit när DA-04 införs.
- Implementerat: Nya tokens i `app/styles/theme.css` (`--color-rose`, `--color-rose-track`, `--color-brand-accent`, `--color-brand-on-rose`, `--color-divider`, `--color-dashed`, `--color-ring`, `--color-plum-900`, `--color-success-strong`, `--color-text-muted-strong`, `--color-warning`, `--color-warning-soft`, `--color-white`). Tokenblocket på `.mnw-product` borttaget; produktytor som använde den överskrivna `--color-surface-soft` använder nu `--color-rose` (samma rosa som förut), marknadssidorna behåller `--color-surface-soft`. Lokala `--ink`/`--muted`/`--rose`/`--accent` borttagna ur modulerna och profilbyggets `--pb-*` pekar på theme-tokens. 727 hexvärden som exakt motsvarade en token ersatta med `var(--…)` i 27 filer (vitt efter sammanhang: bakgrund `--color-surface`, annars `--color-white`). Chattens avvikande palett (`#4e3341`, `#927887`, `#ac4066`) följer nu brand-paletten. Kontrollskript `scripts/check-design-tokens.mjs` (`npm run check:design-tokens`) med baslinje `scripts/design-token-baseline.json` som underkänner fler färgvärden per fil eller fler olika textstorlekar, radier och vikter. 2026-10-29: upptäck (`job-discovery.module.css`: CV-ikonens kant och bakgrund, åtgärdsknappar, felruta, filterval och dialogknappar), lösenordsfältets hover och profilstegens felruta använder tokens (närmaste palettvärde: `--color-brand-soft`, `--color-canvas`, `--color-success-border`, `--color-border`, `--color-ring`, `--color-surface-soft`, `--color-brand-on-rose`). Jobbkortets bildfallback, gradient och skugga över bilden ligger kvar som illustrationsfärger. Tillsammans med DA-05:s ändringar: 555 → 538 färgvärden, baslinjen sänkt. 2026-11-13: chatten (`app/chats/chat.module.css`, 47) och videon (`components/video.module.css`, 57: chattens verktygsrad och videodialog, videoinspelningen `/video/record`, spelare och filval) har inga egna färgvärden kvar. De närliggande tonerna mappades till befintliga tokens utan nya: kanter `--color-border`/`--color-divider`, ljusa ytor `--color-rose`/`--color-canvas`/`--color-rose-track`, dämpad text `--color-text-muted`/`--color-text-muted-strong`, ikoner och platshållare `--color-text-subtle`, accenter `--color-brand`, status och fel success-/danger-tokens, videoytan `--color-plum-900`, skuggor `rgba(var(--color-text-rgb),…)`/`--shadow-dialog`. Videokortets lila gradient följer nu den rosa paletten. 538 → 434 färgvärden, baslinjen sänkt. Två befintliga fel i samma filer rättade: chattens `.page button { font:inherit }` gjorde ”Välj video” större än ”Spela in video” (nu samma storlek, 14px, och 12px på mobil i stället för 10,7px), och den gemensamma `.mnw-modal-dialog` tog bort videodialogens ram, bakgrund och padding så att innehållet låg direkt på bakgrunden (nu kort med 560px bredd); filfältet stack dessutom ut ur dialogen vid 375px. Ingen komponentlogik ändrad; N12:s vyer berörs bara visuellt. 2026-11-16: företagssidans filer `components/recruitment.module.css` (26: rekryteringspanel, avslutsdialog, verifieringsmärket ”Jobb via MatchnWork”, erfarenhetskort, adminkort och begränsningsruta), `app/company/company-design.css` (18: flikar, vald kandidat, kriteriestatus, arbetsplatsfält, kopierings-/redigeringsnotis, annonsutkast och publiceringskvitto) och `components/company-verification-status.css` (14: verifieringsrutans fyra lägen) har inga egna färgvärden kvar. Nya tokens för de färger som saknades: `--color-warning-border` samt `--color-info`, `--color-info-soft` och `--color-info-border` (neutral information och verifieringsmärket, så att den blå betydelsen behålls). Övrigt mappat till befintliga tokens: text `--color-text`, dämpad text `--color-text-muted-strong`, kanter `--color-border`, fältkanter `--color-ring`, fel och begränsning danger-tokens, lyckat `--color-success-strong`, väntande verifiering och notiser warning-tokens, kryssrutor `--color-brand`. 434 → 376 färgvärden, baslinjen sänkt. `product-design.css` (DA-12) ändras inte. 2026-11-16, andra leveransen: ungdomssidans `app/profile/profile.css` (19: profilomslag, jobbprofilens delar, profildialogen och företagsprofilens fälthjälp), `components/profile-journey.module.css` (16: profilbyggets stegrad och nästa steg), `components/recruitment-profile.module.css` (11: fält, val, fel, sparat och stegrad), `app/applications/applications-design.css` (9: flikar, fel vid slutförande, kontroll och bekräftelse) och `app/notifications/activity.module.css` (9: notisernas etiketter, lästa kort och sidfot) samt annonsens pausnotis och status i `app/jobb/[jobId]/job-detail.module.css` har inga egna färgvärden kvar. Inga nya tokens. Omslagens gradienter använder `--color-brand-soft`/`--color-surface-rose`, profildialogen `--shadow-dialog`/`--color-backdrop`, profilbyggets primärknapp `--color-brand` (förut en egen mörkare rosa), neutrala etiketter `--color-divider`, fel danger-tokens och annonsens pausnotis warning-tokens. Annonsens och jobbkortets bildfärger ligger kvar som illustration. 376 → 309 färgvärden, baslinjen sänkt.
- Verifierat: TypeScript, produktionsbygge, riktad ESLint, `check:design-tokens`, `test:profile-steps`, `test:job-practical`, `test:company-public-profile`, `test:accessibility` och `test:job-discovery`. Visuell jämförelse mellan produktionsbyggen före och efter (webpack, lokalt, kopplade till DevStaging, fiktiva konton raderade efteråt) på 15 sidor (publika sidor, ungdomens upptäck/ansökningar/chattar/profil/profilsteg/notiser och företagets annonser/annonsbyggare/inställningar) vid 375 och 1280 px: 0,00–1,31 % pixlar skiljer, och differensbilderna visar att det bara är dämpad text och ikoner som blivit något mörkare (DA-06) samt chattens text; bakgrunder, kanter och layout är oförändrade. 2026-10-29 (lokalt, ej infört i dev): samma kontroller som DA-05 samma dag; i Chromium mot produktionsbygget ger varje ändrad regel ett giltigt palettvärde. Ingen inloggad visuell jämförelse av upptäck den här gången. 2026-11-13 (lokalt, ej infört i dev): `check:design-tokens` (434), TypeScript och produktionsbygge. Inloggad jämförelse i Chromium av driftsatt dev (före) och lokalt produktionsbygge kopplat till DevStaging (efter), med tillfälliga fiktiva QA-konton och en fiktiv match med meddelanden (raderade efteråt, 0 kvar), vid 1280, 900 och 375px: inkorg, samtal med alternativmeny, skrivfält, tomvyer, videodialog och videoinspelningens båda flikar. Layout och struktur oförändrade; dämpad text något mörkare och egen bubbla något ljusare rosa. Uppmätt kontrast: datum och tid 5,30 (förut 3,01) och 4,71 i egen bubbla (förut 2,58), räknare 5,55, status 5,98, fel 4,94, eyebrow 5,11 och promptnummer 4,53. Fysisk kamera och uppspelning av riktig video ingick inte. 2026-11-16 (lokalt på branch `Max`, ej infört i dev): `check:design-tokens` (376), produktionsbygge, `test:recruitment`, `test:recruitment-review`, `test:company-navigation`, `test:company-verification` och `test:accessibility`. Före/efter i Chromium med samma markup för varje ändrad regel och CSS-filerna före respektive efter ändringen, vid 375 och 1280px: layouten är oförändrad och alla 223 ändrade färgegenskaper ger ett giltigt palettvärde. Uppmätt kontrast: verifieringsmärket 8,12 (förut 5,30), lyckad verifiering 5,98 (förut 4,72), väntande 5,75, fel och begränsning 4,94, dämpad text 5,29–6,46. Inte kontrollerat inloggat i appen eller i driftsatt dev; selektorerna är oförändrade, så bara färgvärdena skiljer. Andra leveransen 2026-11-16 (lokalt på branch `Max`, ej infört i dev): `check:design-tokens` (309), produktionsbygge, `test:profile-journey`, `test:application-overview`, `test:job-discovery`, `test:job-practical`, `test:notifications` och `test:accessibility`. `test:profile-steps` fallerar likadant på dev utan ändringen (letar efter felkoden 40001-texten i profilredigerarens TSX, som inte ändras här). Regelvis jämförelse i Chromium av varje ändrad deklaration före/efter (67 st) med theme-tokens laddade: alla ger ett giltigt värde; kontrollen provades först med felstavade tokens och underkände dem. Skärmbild före/efter av stegrad, nästa steg, notiser och ansökningsrutor: samma layout. Uppmätt kontrast: inaktiva steg 5,48 (förut 3,56), valt val och stegnummer 6,12, primärknappen 5,28, fel 4,94, sparat 5,98, pausnotis 5,75. Inte kontrollerat inloggat eller i driftsatt dev.
- Återstår / blockerare: Inget för kriteriet. De tidigare raderna om 309 färgvärden är inaktuella; efter `d5a2797` återstår 20 hex-träffar utanför `theme.css`, alla i kartans regler i `globals.css` eller i selektorer i `product-design.css` som matchar inline-stilar (DA-12). Fynd utanför leveransen kvarstår: profilbyggets stegrad har text under 12 px (DA-06). Videomeddelanden i chatten är inte visuellt kontrollerade.
- För granskning 2026-11-22: De sista deklarationerna med hårdkodade färger utanför kartan använder temavärden. Tokenkontrollen underkänner nya sådana deklarationer. Ny inloggad visuell kontroll återstår före Klar. Se `docs/REVIEW_F12_L07_L08_L17_DA04.md`.
- Verifierat i driftsatt dev 2026-11-23 (Max / Claude): Chromium mot https://youth-job-mvp-dev.vercel.app (DevStaging, dev `d5a2797`) med tillfälliga fiktiva QA-konton, raderade efteråt (0 kvar). 30 inloggade vyer vid 375 och 1280 px utan horisontell scroll: företagsvyn, kandidatvyn, företagsuppgifter med verifieringsruta, fakturor, notiser, chattar, `/private`, ungdomens profil, profilbygget, ansökningar och swipe, samt adminens företags- och rekryteringslista. Skärmbilder granskade: färgerna följer temat, även chattens palett. `check:design-tokens` passerar (20/139/56/10). Adminens rekryteringslista har layoutfel som inte gäller färg; se [granskningsprotokollet](REVIEW_F12_L07_L08_L17_DA04.md#inloggad-webbgranskning-2026-11-23-max--claude). Status Klar satt av ägaren.

<a id="da-05"></a>
### DA-05 Inför skala för typografi, vikter, radier och skuggor

- [x] Klar
- Prioritet: P2
- Global ordning: 64
- Status: Klar
- Ansvarig: Max / Claude
- Branch/PR: branch `Max`; reserverad före kodarbete 2026-10-25 (DA-04, DA-05 och DA-06 som ett designsystemblock enligt audit-dokumentet, på användarens uttryckliga begäran). Ingen databasändring. Fortsatt 2026-10-29 på branch `Max` (reserverad före arbetet samma dag, användarens beställning att ta fem auditkort).
- Källa: [docs/DESIGN_AUDIT_2026-10-22_1.md](DESIGN_AUDIT_2026-10-22_1.md#da-05), som har fynd, filer och mått.
- Åtgärd: Lägg till skalan för textstorlekar, vikter, radier och skuggor i `theme.css` enligt förslaget i audit-dokumentet och migrera till den tillsammans med DA-04.
- Klar när: Ny och ändrad CSS använder bara skalans värden, och antalet olika textstorlekar och radier minskar för varje migrerad fil (mäts med DA-04:s kontrollskript).
- Samordning / beroenden: Beroende: DA-04.
- Implementerat: Skalan för textstorlekar, spårning, vikter, radier och skuggor finns i `theme.css` enligt audit-dokumentet. `check:design-tokens` räknar olika textstorlekar (140), radier (57) och vikter (10) och underkänner om antalet ökar. 2026-10-29: `check:design-tokens` räknar bara litterala värden; ett värde som bara är en theme-token (`var(--…)`) är skalan och räknas inte, och `@font-face`-deskriptorer (`font-weight: 100 900`) räknas inte. Tidigare gjorde varje ny användning av skalan att kontrollen fallerade. `--shadow-sm` och `--shadow-md` var ogiltiga (`rgb(var(--color-text-rgb) / …)` med kommaseparerat värde) och beräknades till `none`; nu `rgba(var(--color-text-rgb), …)`, så de skuggor som använder dem (`application-disclosure-view`, ansökans förhandsvisning) syns. Nya värden sedan baslinjen fick tokens: kartnålens antal `11px` → `--text-xs`, logotypens svarta ruta och hörn → `--color-logo-mark`/`--radius-logo-mark`, återkallningsdialogen i `applications-design.css` → `--color-border`, `--color-surface`, `--color-text`, `--shadow-dialog`, `--color-backdrop` och `--color-brand`.
- Verifierat: 2026-10-29 (lokalt, ej infört i dev): `check:design-tokens` PASS (538 färgvärden, 140 textstorlekar, 56 radier, 10 vikter; baslinjen sänkt med `--update`), produktionsbygge (webpack), ESLint på skriptet, `test:profile-steps`, `test:job-discovery`, `test:map-fallback`, `test:platform-visuals`, `test:local-fonts`, `test:profile-journey`. Beräknade stilar i Chromium mot produktionsbygget: skuggorna, dialogen, logotypen och kartnålen (12px) får giltiga värden. `test:accessibility` fallerar likadant med och utan ändringen (företagets ansökningsflikar, N25). Tidigare: kontroll i driftsatt dev 2026-10-26 utan avvikelser.
- Verifierat i dev 2026-11-08 (Max / Claude): `check:design-tokens` PASS på dev `a8febe6` (538 färgvärden, 140 textstorlekar, 56 radier, 10 vikter, oförändrad baslinje). I driftsatt dev beräknas `--shadow-sm`, `--shadow-md` och `--shadow-dialog` till giltiga skuggor och `--text-xs` till 12 px (Chromium, inloggat fiktivt QA-konto, raderat efteråt).
- Återstår / blockerare: Inget för DA-05. Återkallningsdialogens färger (N02) ändrades något mot paletten (text #30262b → `--color-text`, fokusring #9d315d → `--color-brand`); N02:s ägare (Vilgot / Codex) behöver informeras; ingen avstämning gjord i denna insats. Migrering av äldre värden sker i DA-12.

<a id="da-06"></a>
### DA-06 Rätta textfärger som inte klarar WCAG AA

- [x] Klar
- Prioritet: P2
- Global ordning: 65
- Status: Klar
- Ansvarig: Max / Claude
- Branch/PR: branch `Max`; reserverad före kodarbete 2026-10-25 (DA-04, DA-05 och DA-06 som ett designsystemblock enligt audit-dokumentet, på användarens uttryckliga begäran). Ingen databasändring.
- Källa: [docs/DESIGN_AUDIT_2026-10-22_1.md](DESIGN_AUDIT_2026-10-22_1.md#da-06), som har fynd, filer och mått.
- Åtgärd: Gör `--color-text-muted` mörkare (`#7f616d`), använd `--color-text-subtle` bara för ikoner, kanter, platshållare och stor text, och höj minsta textstorlek till 12px (DA-16).
- Klar när: All brödtext når 4.5:1 mot sin faktiska bakgrund, kontrollerat med Lighthouse eller axe på publika sidor och ett urval inloggade sidor.
- Samordning / beroenden: Samordna med F23 (tillgänglighet) och L08. Beroende: DA-04.
- Implementerat: `--color-text-muted` mörkare (`#896a76` → `#7f616d`), även där värdet tidigare var hårdkodat. `--color-text-subtle` används inte längre för brödtext (ögonbryn, statistikkälla, prisnot, bottenmeny, byggarens etiketter och hjälptexter flyttade till dämpad text); kvar bara för platshållare och dekorativa tecken. Därtill rättat: profilhuvudets initial och grå texter, annonsbyggarens ögonbryn, startsidans copyrightrad och funktionssidans ögonbryn på rosa.
- Verifierat: TypeScript, produktionsbygge, riktad ESLint, `check:design-tokens`, `test:profile-steps`, `test:job-practical`, `test:company-public-profile`, `test:accessibility` och `test:job-discovery`. Visuell jämförelse mellan produktionsbyggen före och efter (webpack, lokalt, kopplade till DevStaging, fiktiva konton raderade efteråt) på 15 sidor (publika sidor, ungdomens upptäck/ansökningar/chattar/profil/profilsteg/notiser och företagets annonser/annonsbyggare/inställningar) vid 375 och 1280 px: 0,00–1,31 % pixlar skiljer, och differensbilderna visar att det bara är dämpad text och ikoner som blivit något mörkare (DA-06) samt chattens text; bakgrunder, kanter och layout är oförändrade. Kontrastskanning (egen Playwright-kontroll av varje synlig textnod mot dess faktiska bakgrund; liten text 4.5:1, stor text 3:1) på samma 15 sidor vid 375 px: 33 text under AA före, 2 efter. De två återstående är inga brödtextfel: startsidans vita logotyp ligger på WebGL-gradienten som skannern inte kan läsa, och tankstrecket mellan ålders-/lönefälten är dekorativt. axe color-contrast i driftsatt dev 2026-10-26 (Max / Claude) med fiktiva QA-konton (raderade): publika sidor 7/7 utan anmärkning; inloggade sidor för ungdom (swipe, ansökningar, notiser, chattar, profil, annons) och företag (annonser, annonsbyggare, företagsuppgifter, chattar, notiser) vid 375 och 1280 px utan anmärkning utom chattens avatar-initialer, 3,8:1 vid 12,5 px. Rättat på branch `Max` (`--color-text-muted-strong`, 5,3:1); axe utan anmärkning på `/chats` lokalt efter rättningen. Efter merge till dev (`1e4f49d`): axe utan anmärkning på `/chats` för ungdom och företag vid 375 och 1280 px i driftsatt dev, och publika sidor 7/7.
- Återstår / blockerare: Startsidans logotyp mot gradienten bedöms i D05. Ej provat med fysisk mobil.

<a id="da-11"></a>
### DA-11 Serverrendera marknadssidorna och ladda Mapbox-CSS bara med karta

- [x] Klar
- Prioritet: P2
- Global ordning: 66
- Status: Klar
- Ansvarig: Max / Claude
- Branch/PR: branch `Max`; reserverad före kodarbete 2026-10-26 enligt användarens beställning att genomföra kort från designauditen. Startsidans innehåll, animationer och D05:s tillägg (DA-03, DA-10, DA-17) ingår inte; bara uppdelning i server- och klientkomponenter. Ingen databasändring.
- Källa: [docs/DESIGN_AUDIT_2026-10-22_1.md](DESIGN_AUDIT_2026-10-22_1.md#da-11), som har fynd, filer och mått.
- Åtgärd: Gör `app/page.tsx`, `app/features/page.tsx` och `app/pricing/page.tsx` till serverkomponenter med egen `metadata` och flytta bara de interaktiva delarna till små klientkomponenter. Flytta importen av Mapbox-CSS från `app/globals.css` till kartkomponenten.
- Klar när: Sidorna visar sin text utan JavaScript, har egen metadata och Mapbox-CSS laddas bara på sidor med karta. Lighthouse mobil jämförs före och efter i driftsatt dev.
- Samordning / beroenden: Samordna startsidan med D05.
- Implementerat: `app/page.tsx`, `app/features/page.tsx` och `app/pricing/page.tsx` är serverkomponenter med egen `metadata` (startsidan: titel och canonical; funktioner/priser: titel och beskrivning från befintlig sidtext). Segmentlayouterna som bara satte titlar är borttagna. Klientdelar: `app/landing-hero.tsx` (animerad rubrik och sessionsberoende knappar) och `app/pricing/pricing-plans.tsx` (kundtypsväxeln med planer); bakgrund, plattformsvisning, tidslinje och räknare var redan klientkomponenter. Startsidans rubrik börjar fullt utskriven så att serverns HTML visar den, `NumberTicker` serverrenderar slutvärdet, och en `<noscript>`-stil visar scrollanimerad text utan JavaScript. `components/ui/platform-visuals.tsx` är en klientmodul så att mobil- och desktopkopian får egna SVG-id:n (annars återkom DA-01-felet). Mapbox-CSS importeras i `components/job-map.tsx` i stället för `app/globals.css`; kartkontrollernas regel fick högre specificitet eftersom Mapbox-CSS nu laddas efter appens CSS. `test:map-fallback` stubbar CSS-importen. Texter, länkar och animationer i övrigt är oförändrade. Rättat 2026-10-26 efter Lighthouse: startsidans `alternates.canonical: "/"` gav en relativ canonical-länk (ingen `NEXT_PUBLIC_SITE_URL` i dev) och SEO 92; raden är borttagen på branch `Max`.
- Verifierat: TypeScript, ESLint (inga nya varningar), produktionsbygge (webpack), `test:accessibility`, `test:map-fallback` och `test:local-fonts`. Lokala produktionsbyggen före och efter i Chromium: skärmbilder av `/`, `/features`, `/pricing`, `/login` och `/kartan` (omdirigering) vid 375 och 1280 px är pixelidentiska (0,00 %); utan JavaScript visar startsidan nu rubriken, statistikrubriken, siffrorna (24,9 % och 206 500) och manifestet, som tidigare saknades; funktions- och prissidan oförändrade. Mapbox-CSS finns inte i någon stilmall på `/`, `/features`, `/pricing`, `/login`, `/signup` eller `/privacy`, bara i `/kartan`s chunk. Prisväxeln byter rubrik och visar företagsavsnitten, rubrikanimationen skriver nästa rubrik, räknarna når slutvärdet och inga sidfel. Kartkontrollerna behåller appens radie och knappstorlek när Mapbox-CSS laddas efter appens CSS (kontrollerat med byggets stilmallar, inte med inloggad karta). `check:design-tokens` fallerar redan på dev av andra punkters filer (`applications-design.css`, `brand-logo.module.css`); den här ändringen tillför inga nya värden. Efter merge till dev (`1e4f49d`), driftsatt dev 2026-10-26: utan JavaScript visar `/` rubrik, statistik (24,9 %, 206 500) och manifest; egna titlar och beskrivningar på `/features` och `/pricing`; ingen Mapbox-stilmall på `/`, `/features`, `/pricing`, `/login`, `/signup` eller `/privacy`; skärmbilder vid 375 och 1280 px identiska med lokalt bygge (0,00–0,01 %). Lighthouse mobil (Chromium, tre körningar per sida, lokala webpack-byggen av dev före `a1b06d8` och efter `1e4f49d` mot DevStaging, eftersom föregående driftsättning inte längre finns): `/` prestanda 70–91 → 91–92, LCP 3,47–3,70 → 3,39–3,43 s, CLS 0,018 → 0,011; `/features` LCP 3,38–3,39 → 3,16–3,32 s; `/pricing` oförändrat (91–93 → 92), 1–5 KB mindre per sida; tillgänglighet 100 före och efter. Startsidans SEO sjönk 100 → 92 av canonical-länken; efter rättningen 100 (lokalt). Driftsatt dev före rättningen: `/` 93/SEO 92, `/features` 96/100, `/pricing` 95/100. Canonical-rättningen finns i dev (`5e1276f`). Driftsatt dev 2026-10-29 (Max / Claude): ingen `<link rel="canonical">` på `/`; utan JavaScript visar `/` rubrik och statistik (24,9 %, 206 500); egna titlar och beskrivningar på `/`, `/features` och `/pricing`; Mapbox-biblioteket finns inte i någon stilmall på `/`, `/features`, `/pricing`, `/login`, `/signup` eller `/privacy` (bara appens sju egna `.job-map-canvas`/`.job-map-popup`-regler i `globals.css`). Lighthouse 12.2.1 mobil, en körning per sida: SEO 100 på alla tre (92 före rättningen), prestanda `/` 68, `/features` 94, `/pricing` 96; LCP 2,9 / 3,0 / 2,7 s. Startsidans prestanda varierar mellan körningar (70–92 tidigare).
- Återstår / blockerare: Inget. Inloggad visuell kontroll av `/kartan` med karta är fortfarande inte gjord (kartans reglage kontrollerade mot byggets stilmallar); det hör till L08.

<a id="da-12"></a>
### DA-12 Flytta äldre inline-stilar till CSS-moduler och ta bort överskrivningar
- Lokalt 2026-11-22: Röstsamtalets CV-vy använder CSS-modul och designtokens. Motsvarande globala överskrivningar är borttagna. De granskade introduktionsvyerna behåller endast dynamisk progress och beskärningsgeometri som inline-stilar. Visuell kontroll på mobil och desktop återstår.
- För granskning 2026-11-18. Fem delar i ungdomsflödet använder nu en CSS-modul. Stegraden har tillgängligt förloppsvärde och 44 px tillbakaknapp. CV-granskningen får gemensam fält- och knappstil samt synlig felstatus. Kamera och beskärning använder samma dialogstil med mobilanpassad padding. Filväljarna för intyg och övriga meriter får lokal stil och uppladdningsstatus. Globala överskrivningar för stegrad, fotodialog och PDF-etikett är borttagna. Förloppsbredd och beskärningsgeometri är fortsatt dynamiska. TypeScript, manuell CV-svit, CV-dokument, 17 uppladdningsbindningsprov, tillgänglighetskontroll, designtokens (308), diffkontroll och standardbygge passerar. Kontrollerade 152 befintliga JSX-bindningar mot basversionen och att 31 nya stilreferenser finns. ESLint har noll fel och samma åtta varningar som basversionen. Chromium nekades start av arbetsmiljön. Visuell kontroll med inloggning, mobil och faktisk kamera återstår, liksom andra delvyer med inline-stilar. DA-12 förblir Pågår. [PR #227](https://github.com/vilgotdidrikson/youth-job-mvp/pull/227)
- Reserverad före kodarbete 2026-11-18: Vilgot / Codex, `codex/da12-youth-cv-forms-20261118`, från dev `0871c0c`. Befintlig ungdomsvy, CV-utkast, ModalDialog och globala överskrivningar granskade. Inga öppna PR:er. Fem delar i ungdomsflödet: stegrad, CV-granskning, kamera, beskärning och PDF-väljare för intyg/meriter. Ägare och status bevaras.
- För granskning 2026-11-18: [PR #226](https://github.com/vilgotdidrikson/youth-job-mvp/pull/226), `codex/da12-cv-entry-20261118`, Vilgot / Codex. Tre delar: kontokvittens och CV-metodval använder `components/youth-cv-entry.module.css`; mellanflödets laddning återanvänder PageLoading. Metodkortens grid/avstånd/kanter och mobilvariant flyttade från product-design.css till modulen, gamla överskrivningar borttagna. Uppladdningsmarkering via data-uploading; inga ändrade routes, feature flags, filvalscallbacks eller spar-/Auth-gränser. Färger/typografi följer tokens; färgbaslinje 309 → 308. TypeScript, manuellt CV, 17 uppladdningsbindningsprov, tillgänglighet, tokens, diffkontroll och standardbygge passerar. ESLint: noll fel, åtta befintliga varningar verifierade även på basversionen. Inloggad visuell jämförelse/mobil/fysisk kamera återstår; övriga delvyer i ungdomsfilen är ännu inte migrerade. DA-12 förblir Pågår och tidigare ägare bevaras.
- Reserverad före kodarbete 2026-11-18: Vilgot / Codex, `codex/da12-cv-entry-20261118`, från dev `58002fb`. Befintlig ungdomsfil, PageLoading och product-design.css granskade; inga öppna PR:er. Tre presentationsdelar: kontokvittens, laddning och CV-metodval till CSS-modul/gemensam laddningsvy. Motsvarande metodkortsöverskrivningar flyttas samtidigt. Spar-, uppladdnings-, Auth- och navigationslogik bevaras. Huvudkortets status/ägare bevaras.
- Fortsättning för granskning 2026-11-18: [PR #225](https://github.com/vilgotdidrikson/youth-job-mvp/pull/225), Vilgot / Codex, `codex/da12-profile-auth-20261118`. Efter granskning av befintlig implementation: profilformulärets färger/avstånd till `app/profile/profile-form.module.css`, kort vid fel kontotyp till samma modul, auth-laddning till befintlig PageLoading med role=status. Noll renderade inline-stilar kvar i dessa två TSX-filer. Två ersatta formregler i profile.css borttagna, inklusive fem !important; generella product-design.css-regler behålls eftersom andra vyer använder dem. Etiketter och fält följer befintlig typografisk skala (14/16 px), färger theme-tokens. Ingen spar-/behörighets-/Auth-logik ändrad. TypeScript, riktad ESLint, företagsnavigation/verifiering, tillgänglighetsregressioner, tokens (309 oförändrat), diffkontroll och standardbygge kontrolleras före merge. Visuell inloggad jämförelse/mobil återstår; huvudkortet förblir Pågår. Användarens tillåtelse att arbeta även med andras pågående punkter tillämpad; tidigare ägarskap bevaras.
- Reserverad före kodarbete 2026-11-18: Vilgot / Codex, `codex/da12-profile-auth-20261118`, från dev `8254190`. Användaren godkänner nu arbete även på andras pågående punkter efter kodgranskning. Granskat befintlig profil, auth, PageLoading och product-design.css; inga öppna PR:er. Tre delar: företagsprofilens inline-formulärstilar till CSS-modul, fel-kontotyp-kort till samma modul, auth-laddning till befintlig PageLoading. Endast presentation; tidigare ägare/status bevaras.

- [x] Klar
- Prioritet: P2
- Global ordning: 67
- Status: Klar
- Ansvarig: William / Claude (tre leveranser införda); inget kodarbete pågår just nu
- Branch/PR: Företagsvyn (`claude/da12-company-view-20261026`) och företagets onboarding (`claude/da12-company-onboarding-20261026`) i [PR #126](https://github.com/vilgotdidrikson/youth-job-mvp/pull/126), merge `f40f1d3`. Gemensamt laddningsläge och privatvyn (`claude/da12-loading-private-20261028`) i [PR #146](https://github.com/vilgotdidrikson/youth-job-mvp/pull/146), merge `7f342c2`. Statussynk 2026-11-12: kortet stod kvar som Ej påbörjad fast tre leveranser var införda i dev.
- Källa: [docs/DESIGN_AUDIT_2026-10-22_1.md](DESIGN_AUDIT_2026-10-22_1.md#da-12), som har fynd, filer och mått.
- Åtgärd: Migrera en vy i taget till en CSS-modul med DA-04/DA-05-tokens och ta bort motsvarande `!important`- och `[style*=]`-överskrivningar i `app/product-design.css` i samma PR. Börja med `app/company/page.tsx` och ta `components/youth-onboarding-flow.tsx` sist.
- Klar när: Varje migrerad vy saknar inline-färger och -avstånd, och dess överskrivningar är borta ur `product-design.css`.
- Samordning / beroenden: Löper parallellt med DA-04/DA-05, en vy per leverans. Berör filer som ägs av andra punkter; samordna per vy. Visuell riktning: [företagsdemons hierarki och gruppering](DESIGN_AUDIT_2026-10-22_1.md#demo-design-direction), inom befintlig omfattning och med auditens visuella kontroller vid vymigrering. Befintliga produktregler, navigation och tillgänglighetskrav bevaras.
- Implementerat: Tre vyer/delar migrerade: `app/company/page.tsx` (inga renderade inline-stilar, status via `data-state`, matchande överskrivningar borttagna), `app/company/onboarding/page.tsx` (bara förloppsindikatorns bredd kvar) samt gemensamt `components/page-loading.tsx` och privatvyn `app/private/page.tsx`. Detaljer i [DA-12 i audit-dokumentet](DESIGN_AUDIT_2026-10-22_1.md#da-12).
- Verifierat: Lokala produktionsbyggen enligt audit-dokumentet. Driftsatt dev 2026-11-12 (William / Claude, Chromium, 375 och 1280 px) med fiktivt QA-företag som raderades efteråt: annonslista tom och med en opublicerad annons, kandidatflik, annonsbyggare, onboardingens fyra frågor, valt chip, ogiltigt organisationsnummer och slutskärm, samt kortet utan åtkomst med ungdomskonto. 0 inline-stilar i annonslistan och på kortet utan åtkomst, 1 i byggaren (underkomponent), bara förloppsbredden i onboardingen; ingen horisontell scroll, inga sidfel. Laddningskortet kontrollerat i driftsatt dev utan JavaScript 2026-10-28; privatvyn bara lokalt.
- Granskningsprov: Kontrollera företagsvyer, profil, autentisering, röst-CV och ungdomsonboarding vid 375 och 1280 px. Prova förloppsindikator, bildbeskärning och röstvyns olika lägen. I lokal källkontroll återstår bara beräknade mått för progress och beskärning. Chromium nekas start i arbetsmiljön; visuell acceptans återstår. Ändringen finns på den lokala arbetsbranchen inför den samlade dev-leveransen.

<a id="da-13"></a>
### DA-13 Gör prissidans huvudknapp till primär knapp

- [x] Klar
- Prioritet: P3
- Global ordning: 68
- Status: Klar
- Ansvarig: William / Claude
- Branch/PR: [PR #111](https://github.com/vilgotdidrikson/youth-job-mvp/pull/111), merge `ba70209`. Statusen synkad 2026-10-26 från audit-dokumentet, där genomförande och verifiering i driftsatt dev redovisas (commit `2c92874`).
- Källa: [docs/DESIGN_AUDIT_2026-10-22_1.md](DESIGN_AUDIT_2026-10-22_1.md#da-13), som har fynd, filer och mått.
- Åtgärd: Använd den markerade stilen för den rekommenderade planen (flagga `highlighted` i `lib/pricing-data.ts`) och minska tomrummet under kortet på mobil. Ändra inte prisförklaringen.
- Klar när: Rekommenderad plan har primär knapp och mobilvyn saknar stort tomrum.
- Samordning / beroenden: Prisförklaringen hör till F06 (blockerad).
- Implementerat: Se implementationsuppdateringen under [DA-13 i audit-dokumentet](DESIGN_AUDIT_2026-10-22_1.md#da-13).
- Verifierat: Enligt audit-dokumentet: TypeScript, ESLint, produktionsbygge och Chromium-kontroll vid 375 och 1280 px, lokalt och i driftsatt dev efter merge.
- Återstår / blockerare: Ej kontrollerat i Safari/Firefox eller på fysisk telefon.

<a id="da-14"></a>
### DA-14 Rätta autentiseringssidornas kort, pil och textsymboler

- [x] Klar
- Prioritet: P3
- Global ordning: 69
- Status: Klar
- Ansvarig: William / Claude
- Branch/PR: [PR #112](https://github.com/vilgotdidrikson/youth-job-mvp/pull/112), merge `8c2be47`. Statusen synkad 2026-10-26 från audit-dokumentet, där genomförande och verifiering i driftsatt dev redovisas (commit `2c92874`).
- Källa: [docs/DESIGN_AUDIT_2026-10-22_1.md](DESIGN_AUDIT_2026-10-22_1.md#da-14), som har fynd, filer och mått.
- Åtgärd: Under 480px: ta bort kortets ram och skugga så att formuläret använder hela bredden. Visa logotypen ovanför rubriken (DA-07/D07). Ta bort ”↗” på skickaknapparna eller använd `UiIcon name="arrow"`, och ersätt textsymboler med `UiIcon` på marknads- och autentiseringssidorna.
- Klar när: Formulären använder hela bredden på mobil, och inga knappar visar en symbol som antyder extern länk.
- Samordning / beroenden: Rollvalet lämnas till F23.
- Implementerat: Se implementationsuppdateringen under [DA-14 i audit-dokumentet](DESIGN_AUDIT_2026-10-22_1.md#da-14).
- Verifierat: Enligt audit-dokumentet: TypeScript, ESLint, produktionsbygge och Chromium-kontroll vid 375 och 1280 px, lokalt och i driftsatt dev efter merge.
- Återstår / blockerare: Ej kontrollerat i Safari/Firefox eller på fysisk telefon.

<a id="da-15"></a>
### DA-15 Korta och variera funktionssidan

- [x] Klar
- Prioritet: P3
- Global ordning: 70
- Status: Klar
- Ansvarig: William / Claude (genomförande); statussynk Max / Claude 2026-10-29
- Branch/PR: `claude/da15-da16-mobile-features-20261026`, [PR #124](https://github.com/vilgotdidrikson/youth-job-mvp/pull/124), mergad till dev.
- Källa: [docs/DESIGN_AUDIT_2026-10-22_1.md](DESIGN_AUDIT_2026-10-22_1.md#da-15), som har fynd, filer och mått.
- Åtgärd: Ge varje funktion en egen ikon, gruppera korten i två kolumner från 640px och inled varje målgruppsavsnitt med en riktig produktbild i stället för ett tolfte kort. Alternativt slå ihop sidan med startsidan och prissidan.
- Klar när: Funktionssidan har varierade ikoner, kortare scroll på mobil och visar produkten.
- Samordning / beroenden: Samordna produktbild med D05.
- Implementerat: Se audit-dokumentets genomförandeuppdatering under [DA-15](DESIGN_AUDIT_2026-10-22_1.md#da-15). Kortet stod kvar som Ej påbörjad fast arbetet var infört och verifierat; statusen synkades 2026-10-29.
- Verifierat: Enligt audit-dokumentet i driftsatt dev 2026-10-28. Kontrollerat igen i driftsatt dev 2026-10-29 (Max / Claude, Chromium): vid 375, 639, 640 och 1280 px inga textsymboler, ingen horisontell scroll och två produktvyer med tillgängliga namn; 19 olika ikoner på sidan (14 funktionsikoner plus övriga); sidhöjd vid 375 px 5 623 px (5 784 px före).
- Återstår / blockerare: Safari/Firefox och fysisk telefon inte kontrollerade.

<a id="da-16"></a>
### DA-16 Större text och tryckytor på mobil

- [x] Klar
- Prioritet: P3
- Global ordning: 71
- Status: Klar
- Ansvarig: William / Claude (genomförande); statussynk Max / Claude 2026-10-29
- Branch/PR: `claude/da15-da16-mobile-features-20261026`, [PR #124](https://github.com/vilgotdidrikson/youth-job-mvp/pull/124) och `/login`-rättningen i [PR #146](https://github.com/vilgotdidrikson/youth-job-mvp/pull/146) (merge `7f342c2`).
- Källa: [docs/DESIGN_AUDIT_2026-10-22_1.md](DESIGN_AUDIT_2026-10-22_1.md#da-16), som har fynd, filer och mått.
- Åtgärd: Gör varje tryckbart element minst 44×44px (padding räcker) och använd aldrig mindre än 12px för synlig text, bland annat i sidfötter, upptäck-filter, CV-banner och kortchips.
- Klar när: Inga tryckytor under 44px och ingen synlig text under 12px vid 375px på publika sidor och upptäck.
- Samordning / beroenden: Samordna med L08 och DA-06.
- Implementerat: Se audit-dokumentets genomförandeuppdatering under [DA-16](DESIGN_AUDIT_2026-10-22_1.md#da-16). Kortet stod kvar som Ej påbörjad fast arbetet var infört och verifierat; statusen synkades 2026-10-29.
- Verifierat: Enligt audit-dokumentet i driftsatt dev 2026-10-28 (39/39). Kontrollerat igen i driftsatt dev 2026-10-29 (Max / Claude, Chromium, 375 px): ingen tryckyta under 44 px, ingen synlig text under 12 px och ingen horisontell scroll på `/`, `/features`, `/pricing`, `/login`, `/signup`, `/forgot-password` och `/privacy`.
- Återstår / blockerare: Safari/Firefox och fysisk telefon inte kontrollerade. Inloggad upptäck verifierad bara lokalt.

<a id="da-18"></a>
### DA-18 Ska utloggade besökare kunna se publicerade jobb?

- [ ] Klar
- Prioritet: Beslut
- Global ordning: 72
- Status: Ej påbörjad
- Ansvarig: —
- Branch/PR: —
- Källa: [docs/DESIGN_AUDIT_2026-10-22_1.md](DESIGN_AUDIT_2026-10-22_1.md#da-18), som har fynd, filer och mått.
- Åtgärd: Besluta om en skrivskyddad förhandsvisning av några publicerade annonser för utloggade (utan ansökan). Gäller bara publicerat annonsinnehåll, aldrig ungdomsdata.
- Klar när: Ett dokumenterat produkt- och integritetsbeslut finns. Kod påbörjas först efter beslutet.
- Samordning / beroenden: Beslutas tillsammans med F26/N19, som definierar vilken jobbinformation som är publik.
- Implementerat: —
- Verifierat: —
- Återstår / blockerare: —

<a id="da-19"></a>
### DA-19 Större tryckytor som hittades i webbläsargranskningen

- [x] Klar
- Prioritet: P3
- Global ordning: 73
- Status: Klar
- Ansvarig: William / Claude
- Branch/PR: `claude/da19-da21-design-fixes-20261112`, reserverad 2026-11-12 före kodarbete från dev `717f61a`. Endast CSS och markup; ingen text, logik eller databas ändras. `/privacy`, `/help` (F20) och kartan (L08) ändras bara i storlek. Införd via [PR #207](https://github.com/vilgotdidrikson/youth-job-mvp/pull/207), merge `7328d75`.
- Källa: [docs/DESIGN_AUDIT_2026-10-22_1.md](DESIGN_AUDIT_2026-10-22_1.md#da-19), som har fynd, filer och mått (skapat 2026-11-12 av William / Claude).
- Åtgärd: Ge minst 44×44 px tryckyta med padding, `min-height` eller `min-width`: länken Hjälp och kontakt i slutet av `/privacy` (19 px), två länkar på `/help` (20 px), jobbtiteln på swipe-kortet (30 px vid 375 px), Till era annonser i företagets kandidatflik (20 px), Ändra jobbtyp i annonsbyggaren (24 px), kartans zoomknappar (42 px), logolänken i datornavigeringen och onboardingens sidhuvud (42 px) samt branschchipset IT (39 px brett). Den synliga storleken kan vara kvar.
- Klar när: Inget av de listade elementen är under 44 px vid 375 och 1280 px i driftsatt dev.
- Samordning / beroenden: `/privacy` och `/help` med [F20](#f20); kartan med [L08](#l08); i övrigt samma regel som [DA-16](#da-16).
- Implementerat: Se implementationsuppdateringen 2026-11-12 under [DA-19 i audit-dokumentet](DESIGN_AUDIT_2026-10-22_1.md#da-19).
- Verifierat: Lokalt (TypeScript, ESLint, produktionsbygge, regressionstester, tokenkontroll, Chromium mot lokalt produktionsbygge) och i driftsatt dev 2026-11-12 med fiktivt QA-företag och QA-ungdom (raderade efteråt), Chromium vid 375 och 1280 px; se audit-dokumentet.
- Återstår / blockerare: Safari/Firefox och fysisk telefon inte kontrollerade.

<a id="da-20"></a>
### DA-20 Text under 12 px i inloggade företagsvyer och på kartan

- [x] Klar
- Prioritet: P3
- Global ordning: 74
- Status: Klar
- Ansvarig: William / Claude
- Branch/PR: `claude/da19-da21-design-fixes-20261112`, reserverad 2026-11-12 före kodarbete från dev `717f61a`. Endast CSS och markup; ingen text, logik eller databas ändras. `/privacy`, `/help` (F20) och kartan (L08) ändras bara i storlek. Införd via [PR #207](https://github.com/vilgotdidrikson/youth-job-mvp/pull/207), merge `7328d75`.
- Källa: [docs/DESIGN_AUDIT_2026-10-22_1.md](DESIGN_AUDIT_2026-10-22_1.md#da-20), som har fynd, filer och mått (skapat 2026-11-12 av William / Claude).
- Åtgärd: Höj till minst `--text-xs` (12 px): etiketten Er rekrytering, annonsantalet i fliken och jobbtypschipsen i `app/company/company-design.css`, verifieringskortets etikett i `components/company-verification-status.css`, byggarens stegbeskrivningar, AI-knapp och (valfritt) i `app/globals.css`, onboardingens etikett Er nästa kollega börjar här samt etiketten och jobbantalet på `/kartan`.
- Klar när: Ingen synlig text under 12 px på `/company` (annonslista, kandidatflik och byggare), `/company/onboarding` och `/kartan` vid 375 och 1280 px.
- Samordning / beroenden: Reglerna är äldre än DA-12; samordna med [DA-12](#da-12) för företagsvyn och med [F08](#f08) för verifieringskortet.
- Implementerat: Se implementationsuppdateringen 2026-11-12 under [DA-20 i audit-dokumentet](DESIGN_AUDIT_2026-10-22_1.md#da-20).
- Verifierat: Lokalt (TypeScript, ESLint, produktionsbygge, regressionstester, tokenkontroll, Chromium mot lokalt produktionsbygge) och i driftsatt dev 2026-11-12 med fiktivt QA-företag och QA-ungdom (raderade efteråt), Chromium vid 375 och 1280 px; se audit-dokumentet. Kartans jobblista hade text under 12 px; rättad i [PR #208](https://github.com/vilgotdidrikson/youth-job-mvp/pull/208) (merge `3547ad4`) och kontrollerad i driftsatt dev med ny fiktiv QA-ungdom (raderad efteråt): ingen text under 12 px på `/kartan` vid 375 och 1280 px.
- Återstår / blockerare: Safari/Firefox och fysisk telefon inte kontrollerade.

<a id="da-21"></a>
### DA-21 Enhetliga fältetiketter i annonsbyggarens första steg

- [x] Klar
- Prioritet: P3
- Global ordning: 75
- Status: Klar
- Ansvarig: William / Claude
- Branch/PR: `claude/da19-da21-design-fixes-20261112`, reserverad 2026-11-12 före kodarbete från dev `717f61a`. Endast CSS och markup; ingen text, logik eller databas ändras. `/privacy`, `/help` (F20) och kartan (L08) ändras bara i storlek. Införd via [PR #207](https://github.com/vilgotdidrikson/youth-job-mvp/pull/207), merge `7328d75`.
- Källa: [docs/DESIGN_AUDIT_2026-10-22_1.md](DESIGN_AUDIT_2026-10-22_1.md#da-21), som har fynd, filer och mått (skapat 2026-11-12 av William / Claude).
- Åtgärd: Ge Krav i annonsen och Anställningsform – välj ovan eller skriv eget samma etikettstil och avstånd som Arbetstitel. Ge jobbtypsblocket i `components/job-category-field.tsx` byggarens sekundära stil, med mindre stödtext och Ändra jobbtyp som sekundär kontroll. Ingen ändring av text eller fält.
- Klar när: Alla fältetiketter i steg 1 har samma stil och avstånd vid 375 och 1280 px, och jobbtypsblocket ser ut som en del av formuläret.
- Samordning / beroenden: Annonsbyggaren ligger i företagsvyn ([DA-12](#da-12)); samordna med ägarna av byggarens fält.
- Implementerat: Se implementationsuppdateringen 2026-11-12 under [DA-21 i audit-dokumentet](DESIGN_AUDIT_2026-10-22_1.md#da-21).
- Verifierat: Lokalt (TypeScript, ESLint, produktionsbygge, regressionstester, tokenkontroll, Chromium mot lokalt produktionsbygge) och i driftsatt dev 2026-11-12 med fiktivt QA-företag och QA-ungdom (raderade efteråt), Chromium vid 375 och 1280 px; se audit-dokumentet.
- Återstår / blockerare: Safari/Firefox och fysisk telefon inte kontrollerade.

<a id="n24"></a>
### N24 Företagets egna kompletteringsfrågor före matchning

- Leveransavstämning 2026-11-12: PR #192 skiljer sparat kompletteringssvar från misslyckad återläsning, bevarar utkast och återläser utan nytt utskick. Kontobyte, dubbelklick och återkallande täcks av SDK-/callbackprov; full webb-/mobilacceptans återstår. Se `docs/F12_N24_N02_SUPPLEMENT_RECOVERY.md`. Status För granskning bevaras.

- [ ] Klar
- Prioritet: P2
- Global ordning: 29.1, samordnas med F12/N19.
- Status: För granskning
- Granskning 2026-12-02: Omprov av företagets visning av samma dubblerade kompletteringssvar följer [F12](#f12).
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/n24-company-questions-20261027`, reserverad före kodarbete från dev `e05bd3a`. Kärnleverans: manuell fråga, frivilligt svar/avstående, notis och rapportering med befintlig ansöknings-/gallringsgrund. Profilåteranvändning inväntar fortsatt F12/N19:s dataskyddsbeslut; inga nya AI-anrop vid frågesändning.
- Åtgärd: Lägg Ställ en kompletteringsfråga på en befintlig skickad ansökan. Företaget kan skriva en egen jobbrelevant fråga till just den sökanden utan att matcha eller öppna fri chatt. Skilj från annonsens befintliga högst tre ansökningsfrågor och automatiska kompletteringar. Ungdomen får en notis/länk till rätt ansökan och svarar eller avstår under Ansökningar. Företaget läser uttryckligen skickade svar i samma jobbspecifika ansökningsunderlag.
- Regler: Endast ansvarigt företag och rätt inskickad ansökan, med ägar-/mottagarkontroll även i API/RPC/RLS. Ingen allmän kandidatkontakt eller profilåtkomst. Stoppa nya frågor/svar vid återkallad ansökan eller blockerad kontakt och följ befintlig annonsstatus-/delningshantering. En fråga, ett svar eller avstående skapar aldrig matchning; inget svar/låg matchgrad/saknad video får dölja eller neka ansökan. Bevara versions-/källsammanhang och redan delade svar.
- Profilåteranvändning: Följ F12/N19 – fråga efter svar om ungdomen vill spara granskade generella fakta i profilen för återanvändning. Inget förvalt ja, inget sparande vid nej/uteblivet val och ingen automatisk delning till andra företag eller omskrivning av CV/skickade ansökningar.
- Klar när: Företag skickar fråga före matchning, rätt ungdom får notis, kan svara/avstå, och rätt företag kan läsa svaret utan att match/chatt har skapats. Inga upprepade kända frågor eller tysta profiluppdateringar; följ upp inaktuell/motstridig uppgift. Verifiera anonym, fel företag, fel jobb/ungdom, återkallelse/blockering, dubbelklick/återförsök, versionskonflikter och notisens lässtatus på dator/mobil.
- Avgränsning beslutad för denna implementation: 500 tecken/fråga, högst två obesvarade och fem frågor totalt per ansökan, högst 20 frågor per företag/rullande 24 timmar och minst 60 sekunder mellan nya frågor på samma ansökan. Frågor ändras/ersätts inte efter sändning; tidigare svar bevaras. Paus stoppar nya frågor, stängning stoppar nya frågor/svar; historik följer befintlig behörighet/gallring. Olämpliga frågor ska kunna rapporteras med serverlagrad avgränsad snapshot.
- Ursprunglig planering före implementation: Bestäm och dokumentera begränsningar för antal/längd/takt, hantering av obesvarade/ersatta frågor, annonsens stängning och rapportering av olämpliga frågor. Återanvänd befintliga fråge-/notis-/delningsflöden och håll AI utanför manuell frågesändning. Dataskyddsavstämning samordnas med N19/F12/L05.
- Kodreferens: `d62e34fbfb72ea4021deb8f3c4f4a63575c4db38`, målbranch `dev`; källträdet matchar det verifierade lokala bygget.
- Slutgranskning 2026-10-27: `codex/n24-bulk-replies-20261027`, publicerad före rättningen från dev `3409f18`. Reproducerat att sex automatiska + fem företagsfrågor inte kunde avstås från i samma skickning (22023); även 11 långa svenska svar överskred den gamla bytegränsen. Migration `20261027140402_n24_combined_question_answers.sql` införd i DevStaging: högst 11 avståenden och 80 KB totalt, med oförändrade 1500 tecken per svar och ägar-/livscykelkontroller. Det utökade rollbacktestet passerar med båda bulkfallen. Sju grupper totalt.
- Implementerat 2026-10-27: Manuella frågor på vald skickad ansökan, befintligt frivilligt svar/avstående och riktade notiser utan match/chatt. Servern kontrollerar ägare, verifiering, status, blockering och livscykel samt längd/antal/takt. Stabil begäransnyckel gör återförsök idempotenta; skickad frågetext är oföränderlig. Ungdomen kan rapportera frågan och admin ser en avgränsad serversnapshot. Frågor/svar ligger i befintlig application_followups och omfattas av L12; inga nya AI-anrop vid frågesändning. Migration `20261027134933_n24_company_application_questions.sql` införd i DevStaging. Se [N24.md](N24.md).
- Verifierat: Sex grupper riktiga DevStaging-rollbackprov passerar före/efter migrationen: rätt/fel roller och ansökan, idempotens/dublett/taktgränser, riktad notis, frivilligt svar/avstående utan match eller profiländring, blockering/verifieringsändring/paus/stängning/återkallelse, rapportering och bevarad avgränsad evidens efter L12-gallring. Befintliga N02- (38 kontroller), L05- (12 grupper) och L12-prov (9 grupper) passerar, där L05/L12 kördes med nya migrationen. `test:company-questions` kör faktiska UI-callbacks och installerad SDK med simulerad HTTP; stabil retry-nyckel, dubbelklick, fel scope, avmontering, rapport-RPC och stängd frågas läsläge kontrolleras. Supplement-, moderations-, annonskandidat- och ansökningsöversiktsregressioner, riktad ESLint och standardproduktionsbygge/TypeScript/56 routes passerar. Inga nya säkerhetsadvisories. Noll kvarvarande N24-QA-konton/frågor; automatisk gallring är avstängd.
- Återstår: Inloggad visuell kontroll på dator/mobil, notisöppning/lässtatus över hela flödet och verkliga flerparts-/samtidighetsprov. Exakta textdubletter stoppas; semantiskt likvärdiga/kända fakta kräver fortsatt F12/N19 och arbetsgivarens granskning av underlaget. Valet för profilsparning/återanvändning inväntar befintlig dataskyddsavstämning och är inte implementerat här; svar sparas enbart för ansökan. Ingen ny live-HTTP-/browseracceptans påstås. N24 markeras inte Klar.


<a id="n25"></a>
### N25 Välj annons före kandidatgranskning

- [x] Klar
- Prioritet: P2
- Global ordning: 32.1, samordnas med N03/F04, F05/F26/N19 och DA-12.
- Status: Klar
- Ansvarig: Vilgot / Codex
- Branch/PR: `codex/n25-ad-candidates-20261027`, publicerad reservation `a491bc8` före kodarbete. Tidigare planbeslut: [PR #120](https://github.com/vilgotdidrikson/youth-job-mvp/pull/120), merge `9469ab7`.
- Reservation före kodarbete 2026-10-27: `codex/n25-ad-candidates-20261027`, från dev `2af9031`. Avgränsad annonsbaserad kandidatvy med befintliga datakällor och säkerhetsgränser, samordnad med auditens visuella riktning. Öppna PR:er kontrollerade; inget annat aktivt produktarbete övertas. Avsteg från tidigare ej påbörjade kort: N23 kräver aktiveringsklar videogallring; N20/N21 och profilutökningar inväntar befintlig dataskyddsavstämning; L02/L03 kräver konfigurerad e-postleverans respektive pris/fakturauppgifter; L13/L14 har kvarstående inventerings-/verksamhetsbeslut. N25 inför inga nya persondatafält, externa tjänster eller AI-anrop.
- Åtgärd: Låt företaget först välja en egen annons i annonsöversikten och därefter granska endast de kandidater som har skickat en ansökan till den annonsen. Visa annonsens titel som tydlig kontext och en enkel väg tillbaka till annonserna. Ett generellt kandidatregister eller en blandad lista över alla annonser ska inte vara standardingången. Behåll eventuell samlad översikt enbart som ett uttryckligt separat val om det behövs.
- Avgränsning: Samma ungdom kan söka flera annonser; varje ansökan, CV-/delningsunderlag, fråga, matchning, konversation och anställningsstatus behåller sitt jobb- och ansökningssammanhang. Annonsbyte ska rensa föregående kandidat och inaktuellt underlag direkt. Senare inkomna svar får inte visas under fel annons. Utkast och annonser utan sökande får begripliga tomvyer; pausade/stängda annonser behåller behörig historik enligt befintliga regler.
- Regler: Återanvänd befintliga jobb-/ansökningsrelationer och ägar-/åtkomstkontroller även i API/RPC/RLS. Ett UI-filter är inte en behörighetsgräns. Ingen kandidat får falla bort på grund av låg matchgrad, saknad AI-bedömning, okänd uppgift eller utebliven frivillig video. Återkallade ansökningar och blockerad kontakt följer redan beslutade regler i F26/N19/N24.
- Design: En vald annons, en tydlig kandidatlista och ett läsbart ansökningsunderlag. Få textnivåer, rymliga kontroller och återhållna etiketter; undvik upprepade kontextpaneler, småtexter och statistik som inte hjälper den aktuella uppgiften. Samordna med auditens [visuella riktning](DESIGN_AUDIT_2026-10-22_1.md#demo-design-direction), DA-05/DA-12/DA-16. Förenkling får inte dölja nödvändigt samtycke, status, källa, fel eller åtkomstinformation.
- Klar när: Företaget kan välja mellan minst två egna annonser och får rätt sökande, antal och ansökningsunderlag per annons, inklusive samma ungdom på två jobb. Annonsbyte, tom annons, direktlänk/omladdning, snabb växling med sena svar och återgång fungerar på dator/mobil med tangentbord. Fel företag, anonym, fel jobb-/ansöknings-ID och återkallad åtkomst är negativt testade. Befintliga CV-, matchnings-, chatt- och anställningsflöden behåller rätt sammanhang.
- Kodreferens: `5499f872611f4460206b22c6c6be07d54728d6e6`, målbranch `dev`; samma källträd som det lokalt verifierade bygget.
- Implementerat 2026-10-27: Annonsval före kandidatlistan, direktlänk från egna annonskort, titel/antal per valt jobb, jobbspecifik sökning och tillbaka/byt annons. Kandidater hämtas först efter val av egen annons i stället för parallellt för alla jobb. Kontrollerad läsning med konto-/jobbnyckel, timeout, retry och skydd mot sena svar; CV stängs vid ändrat underlag och hämtas med tidsgräns. Beslut, delningsunderlag, bedömningar, chatt och uppföljning behåller jobb-/ungdomspar. Endast faktiskt skickade ansökningar visas, utan AI-/videofilter. Befintliga dolda äldre swipe-/chattrenderare ersätts av den separata arbetsytan. Inga nya AI-anrop, migrationer, externa integrationer eller RLS-ändringar. Se [N25.md](N25.md).
- Verifierat 2026-10-27: `test:ad-candidates` kör riktiga komponent-/hookcallbacks och installerad SDK mot simulerad transport: två annonser/samma ungdom, scopebyte före effekter, sent svar, kontobyte, timeout/retry, återkallad åtkomst, eget/annat jobb, skickad kontra oskickad ansökan, CV-payload och dubbelt beslutsförsök. `test:company-navigation`, `test:recruitment-review`, `test:job-drafts`, riktad ESLint utan fel (befintlig img-varning) och standardproduktionsbygge med TypeScript/56 routes passerar. Riktiga läsprov avbröts utan slutresultat vid sessions-/användningsavbrottet; de räknas inte som godkända backendtester.
- Återstår: Inloggad visuell kontroll på 375/1280 px och fysisk mobil/tangentbord, fullständigt verkligt flerannonsflöde inklusive negativa API-/RLS-prov och återkallad åtkomst. Tidigare L05/L12-verifiering återanvänds som bakgrund, inte som nytt N25-acceptanstest. Ingen ny testkohort eller fil skapad i denna leverans. N25 markeras inte Klar.
- Granskning 2026-11-23 (Max / Claude, L17): Underkänt. Byte mellan annonser fungerar, men i en annons kandidatvy byter varken klick eller Enter på en annan kandidat i listan den visade kandidaten. URL:en skrivs om utan `candidate`. En direktlänk med `&candidate=<id>` fungerar. Återskapat i Chromium mot driftsatt dev `d5a2797`. Ägare och status är oförändrade. Se [granskningsprotokollet](REVIEW_F12_L07_L08_L17_DA04.md#inloggad-webbgranskning-2026-11-23-max--claude).
