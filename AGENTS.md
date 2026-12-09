# MatchnWork agentinstruktioner

## Arbetsflöde efter lansering

Arbeta utifrån aktuell dev och användarens nya beställningar, inte tidigare lanseringsplaner. Kontrollera öppna PR:er och samordna överlappande arbete. Beskriv planen före kodarbete, klargör otydliga krav, ändra endast berörda områden och skriv minsta nödvändiga kod. Bevara andras ändringar och undvik force-push.

## GDPR och beslut om personuppgifter

Bevara gällande juridiska beslut, avtal och integritetsdokumentation. Skilj uttryckliga beslut från förslag, juridiska besked och verifierad drift. Ändra inte personuppgiftsbehandling utan att kontrollera relevanta krav och dokumentera beslut.

## Status och verifiering

Skilj mellan skriven kod, körda kontroller, driftsättning och verifierat användarflöde. Rapportera ändringar, tester, PR/commit och konkreta blockerare. Markera inte oprövade flöden som godkända.

## Arkitektur och säkerhet

MatchnWork ska senare kunna få en mobilapp med React Native och Expo. Håll typer, validering och affärslogik återanvändbara utanför Next.js-vyer. Återanvänd befintliga komponenter och datakällor.

Bevara autentisering, ägarkontroller och RLS. Exponera aldrig service-role-nycklar i klienten. Ändra inte säkerhetsregler för att dölja ett hämtningsfel. Databasändringar ska vara spårbara och samordnade; gör inga orelaterade produktionsändringar.

Vid ändrade tabeller, kolumner, ägarrelationer eller Storage-buckets: följ `docs/L13_EXPORT_INVENTORY.md` och kontrollera en ny metadatafil från DevStaging med `check:personal-data-inventory`. Granska avvikelser innan källregistret/schemabilden uppdateras; en lokal gammal schemabild är ingen live-verifiering.

Använd tydligt fiktiva QA-konton i dev för användartester. Hantera inte riktiga rekryteringar eller betalningar som testdata. Dela aldrig lösenord, token eller API-nycklar i rapporter eller commits.

## Design vid löpande utveckling

Nya och ändrade funktioner, knappar och komponenter ska från början följa designriktningen i `docs/DESIGN_AUDIT_2026-10-22_1.md#demo-design-direction`. Återanvänd gemensamma komponenter, färgtokens och typografisk skala. Förbättra layout, luft, hierarki och kontroller inom den berörda vyn när funktionalitet byggs. Detta är en visuell riktning, inget krav på fler guider eller hjälptexter. Bevara produktregler, tillgänglighet.


## Miljöer för dev och produktion

Miljökopplingen finns i [PRELAUNCH.md](docs/PRELAUNCH.md). Välj alltid rätt
Supabase-anslutning uttryckligen och verifiera projektet innan databas- eller
Edge Function-ändringar. Väntelistan i produktion hör till Primary / MatchnWork.
Använd separata data och inloggningsuppgifter för produktion och DevStaging.
Arbeta som standard i dev. Produktionsändringar och utskick kräver behörighet
enligt uppdraget.
