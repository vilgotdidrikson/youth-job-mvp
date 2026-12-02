# MatchnWork: design-handoff till kodnings-AI

> **Läs hela filen innan du ändrar kod.** Den här mappen innehåller en ny visuell design för MatchnWork (mobil + desktop). Uppdraget är att få appen att se ut och kännas som framesen. Logik, dataflöden och validering ska inte ändras.

Underlaget är byggt från `dev`-branchen (commit `2544beb`). Det vidareutvecklar dagens rosa-vita uttryck och gör inget omtag.

---

## 1. Innehåll i mappen

| Sökväg | Vad | Hur du använder den |
|---|---|---|
| `HANDOFF.md` | Den här filen | Börja här |
| `design-system/README.md` | Designspecen: principer, ton, färgroller, typografi, layout, komponentregler, tillgänglighet | **Regelverket.** Följ det vid varje beslut |
| `design-system/tokens.json` | Alla tokens med exakta värden och en kommentar om användning | Källa för `app/styles/theme.css` |
| `design-system/components.css` | Referens-CSS för komponenterna (knapp, fält, chip, badge, jobbkort, nav, chatt, kandidatrad, AI-ruta) | Visar exakta mått och lägen. Översätt till projektets CSS-moduler, kopiera inte rakt av |
| `assets/mnw.css` | Hela stilmallen som framesen använder (tokens + komponenter + layouthjälpare) | Läs för att förstå en frame. Ska inte in i appen |
| `assets/fonts/`, `assets/matchnwork-logo.png` | Samma typsnitt och logo som redan finns i `public/` | Används bara av framesen |
| `frames/ungdom/*.html`, `frames/foretag/*.html` | 27 statiska HTML-mockups (öppna i en webbläsare) | Exakta texter, ordning, mått och klassnamn |
| `screenshots/**.png` | En bild per frame (mobil i 2x) | Visuell facit. Jämför din implementation mot dem |

Mobilframes är 390×844 px, desktopframes 1440 px breda.

---

## 2. Globala regler (gäller alla vyer)

1. **Tokens bara i `app/styles/theme.css`.** Inga nya hex-värden i komponenter. Använd `var(--color-…)` och skalorna `--text-*`, `--radius-*`, `--shadow-*`, `--page-*`.
2. **Lägg till två nya tokens** i `theme.css` (se avsnitt 3) och använd dem.
3. **Ändra inte** API-anrop, Supabase-frågor, validering, felhantering, routing eller texter i felmeddelanden, om inte vyn nedan säger något annat.
4. **Ta bort legacy-teal och sand** (`#16343d`, `#f7f4ed`, `#73aab9`, `--color-legacy-teal-*`, `--color-legacy-neutral-949`) där du rör en vy. Auth- och kartvyerna använder dem fortfarande. De ska bli `canvas`/`text`/`brand`.
5. **Navigationen finns redan** (`components/youth-navigation.tsx` och `components/mobile-nav.tsx`, bottennav ≤720px, toppnav 88px ≥721px). Behåll strukturen och justera bara utseendet enligt frames.
6. **Brytpunkter:** mobil ≤720px, tablet 721–900px, desktop ≥901px. Innehållsbredd: `--page-width` 1060px (enkolumn) / `--page-width-wide` 1180px (tvåkolumn).
7. **Tillgänglighet:**
   - Klickytor minst 44px och synlig fokusring (3px brand).
   - `aria-label` på ikonknappar.
   - Statusar visas med både text och färg.
   - Swipe har alltid knappar och stöd för piltangenterna.
8. **Rörelse:** 140–200 ms ease-out. Respektera `prefers-reduced-motion`.
9. **Inga emoji, inga gradienter utöver de som finns i frames, ingen ny typsnittsfamilj.**
10. Exempeldata i framesen (Alex S., Kaféet på hörnet, lönesiffror) är påhittad. Rendera riktig data.

---

## 3. Tokenändringar i `app/styles/theme.css`

```css
/* NYTT – kant på formulärfält, 3.2:1 mot vit (WCAG 1.4.11). Dagens --color-border ger 1.3:1. */
--color-border-control: #ab8392;

/* NYTT – grön text på --color-success-soft (6.0:1). --color-success ger bara 4.3:1 där. */
--color-success-text: var(--color-success-strong); /* #226a54 */
```

Applicera:

- `input`, `select`, `textarea`, checkbox i viloläge: `border-color: var(--color-border-control)`. Vid fokus: `var(--color-brand)` + `box-shadow: 0 0 0 3px rgb(184 65 100 / .12)`.
- All grön text på ljusgrön bakgrund (statusbrickor, bekräftelser): `var(--color-success-text)`.

Inga andra värden ändras. Allt annat i `tokens.json` matchar redan `theme.css`.

**Statusbrickor** ska se likadana ut överallt (kandidater, ansökningar, chattar):

| Status | Bakgrund | Text | Kant |
|---|---|---|---|
| Ny | `--color-rose` | `--color-brand-on-rose` | – |
| Matchad / Anställd | `--color-success-soft` | `--color-success-text` | `--color-success-border` |
| Kontakt pågår | `--color-info-soft` | `--color-info` | `--color-info-border` |
| Intervju | `--color-warning-soft` | `--color-warning` | `--color-warning-border` |
| Avslutad | `--color-canvas` | `--color-text-muted` | `--color-border` |

Pill-form, 24px hög, 12px text i vikt 500. Bygg en gemensam komponent, till exempel `components/status-badge.tsx`, och använd den överallt.

---

## 4. Vy för vy: frame → kod

Gör **en vy per PR**, i den här ordningen. Den börjar med det som syns mest och återanvänds mest.

### Ungdom

| # | Frame | Route | Filer att ändra | Vad som ska hända |
|---|---|---|---|---|
| 0 | – (förarbete) | – | `app/styles/theme.css`, ny `components/status-badge.tsx` | Tokens enligt avsnitt 3 och gemensam statusbricka |
| U4 | `Ungdom-04-Upptack-*` | `/swipe` | `components/job-discovery.tsx`, `components/job-swipe-deck.tsx`, `components/job-discovery.module.css` | Jobbkort med `radius-xl` och en illustrerad bildyta (45 %), ett bakomliggande "nästa kort", runda knappar (64px *Inte nu*, 72px *Intresserad* i brand, 64px *Spara*) med etiketter under. Segmentkontroll Kort/Karta/Sparade och filterknapp med prick när filter är aktiva. **Desktop:** kortet max 440px till vänster och en panel till höger med *Om det här jobbet*, AI-rutan *Därför passar det dig*, en infobox om vad ansökan delar och *Sparat för senare* |
| U5 | `Ungdom-05-Jobbdetalj-*` | `/jobb/[jobId]` | `app/jobb/[jobId]/page.tsx`, `components/public-job-information.tsx`, `components/job-company-card.tsx`, `components/job-requirements-insight.tsx` | Fyra faktarutor (Plats, Tider, Lön, Start) och kortet *Vi söker dig som* med bock/info/frågetecken per krav. **Mobil:** fast bottenbar med *Inte nu* + *Intresserad*. **Desktop:** sidokolumn 360px med matchprocent (Fraunces-siffra), mätare och knappar |
| U6 | `Ungdom-06-Karta-*` | `/kartan` | `app/kartan/page.tsx`, `components/job-map.tsx`, kartstilar i `app/globals.css` (`.map-page`, `.job-map-card`) | Byt kartans egna sand/brun-variabler mot tokens. Pins är vita pills med skugga, den valda i brand och egen position i `--color-info`. **Mobil:** sökfält överst och bottom sheet med jobbkort. **Desktop:** lista 420px till vänster och kartan till höger med ett flytande kort |
| U8 | `Ungdom-08-Meddelanden-*` | `/chats` | `app/chats/page.tsx`, `lib/chat.ts` (bara presentation) | **Desktop:** lista 360px + konversation i en ram med `radius-lg`. Listraden visar statusbricka, oläst-prick och fetstil på oläst förhandsvisning. Bubblor: motpart i `surface` med kant, egna i `rose`, 6px hörn mot avsändaren. Systemhändelser (match, bokad intervju) är egna rutor i flödet |
| U1 | `Ungdom-01-Skapa-konto-*` | `/signup`, `/login` | `components/auth-page.tsx`, `.auth-*` i `app/globals.css` och `app/product-design.css` | Ta bort teal-paletten. Rollval som två radiokort (Hitta jobb / Anställa), fält 52px, primärknapp i full bredd. **Desktop:** delad layout med hero till vänster ("Ditt första jobb *börjar här.*", där betoningen är i brand-färg) och formulärkort till höger |
| U2 | `Ungdom-02-Onboarding-*` | `/youth/onboarding` | `components/youth-onboarding-flow.tsx`, `components/youth-onboarding-flow.module.css` | En fråga per skärm, eyebrow "Om dig · 4 av 9", progress 6px, chips med bock när de är valda och räknare "3 av 5 valda". **Mobil:** knapparna *Hoppa över* och *Fortsätt* fasta i botten. **Desktop:** frågekortet till vänster och en profilpanel till höger som växer allteftersom ("Din profil hittills") |
| U3 | `Ungdom-03-CV-med-AI-*` | `/profile/build`, `/cv-builder` | `components/profile-chat.tsx`, `components/profile-builder.tsx`, `components/youth-cv-hub.tsx` | Segment AI-chatt / Fyll i själv / Granska. AI-meddelanden i `.mnw-ai`-stil (rose-yta, gnistikon, "MatchnWork AI"). Svarsförslag som chips och composer med mikrofon och skicka. **Desktop:** chatten till vänster och ett live-utkast av CV:t till höger, där nya poster får brickan "Ny" |
| U7 | `Ungdom-07-Match-*` | – (ny) | Ny `components/match-celebration.tsx` | **Ny UI.** Visas när en matchning skapas (ungdomens intresse + företagets accept). Mörk plommon-yta (`--color-plum-900`), två valv-avatarer som speglar logons m, "Det är en match!" och knapparna *Skriv ett meddelande* och *Fortsätt upptäcka*. Mobil: helskärm. Desktop: dialog 520px. Trigga från samma ställe som match-notisen skapas. Visa en gång per match |

### Företag

| # | Frame | Route | Filer att ändra | Vad som ska hända |
|---|---|---|---|---|
| F1 | `Foretag-01-Annonser-*` | `/company?view=annonser` | `app/company/page.tsx`, `app/company/company-design.css` | KPI-rad med fyra kort (Fraunces-siffror): aktiva annonser, nya ansökningar, pågående samtal, anställda. **Desktop:** tabell med statusbricka och "X att granska". **Mobil:** kortlista. AI-tipsruta längst ned om annonser saknar lön |
| F2 | `Foretag-02-Ny-annons-*` | `/company?view=skapa` | `app/company/page.tsx` (job builder), `.job-builder-*` i `app/product-design.css` | Stegnav i rose-fält med de tre befintliga stegen (Jobbet / Matchning / Detaljer). Titelfältet 56px/18px och anställningsform som chips. AI-förslaget visas i en `.mnw-ai`-ruta med *Använd texten* / *Skriv om*. **Desktop:** live-förhandsvisning (jobbkortet som unga ser det) i en kolumn på 380px, med varningsbricka för fält som saknas |
| F3 | `Foretag-03-Kandidater-*` | `/company?view=kandidater` | `components/company-job-candidates.tsx` (+ `.module.css`), `components/candidate-recruitment-profile.tsx` | **Desktop:** tre kolumner – lista 340px, kandidatprofil och matchningsunderlag 360px. Vald rad: `rose` + kant i `brand-accent`. Beslutsknappar under profilen. **Mobil:** bara listan, och ett tryck öppnar F4 |
| F4 | `Foretag-04-Bedomning-mobil` | (samma, vald kandidat) | `components/candidate-assessment-panel.tsx`, `components/candidate-assessment-history.tsx` | Underlaget visas som "4/5" med Fraunces-siffra och brickan Gott/Delvis/Begränsat underlag. Ett krav per rad med ikon (bock = stöd, info = delvis, frågetecken = okänd) och etiketten till höger. **Behåll exakt dagens formuleringar** ("Stöd i underlaget", "Okänd uppgift – …"). Mobil: segment Underlag/Profil/CV/Svar och fast beslutsbar |
| F5 | `Foretag-05-Foretagsprofil-*` | `/profile` (företag) | `app/profile/page.tsx` (företagsflikarna), `components/company-match-profile-form.tsx` | Omslagsyta + logoplatta, namn och verifieringsbricka. **Behåll dagens flikar** (Översikt, Företagsuppgifter, Matchprofil, Fakturor, Inställningar). Framens sidonav visar bara riktningen för desktop, och på mobil blir flikarna en segmentkontroll. Värderingar som chips. Knappen *Visa som ungdom* öppnar den befintliga förhandsvisningen av jobbkortet, om den finns |
| F6 | `Foretag-06-Chatt-*` | `/chats` (företag) | `app/chats/page.tsx`, `components/recruitment-panel.tsx`, `components/company-recruitment-status.tsx` | Samma chattkomponenter som U8. Statusväljaren i headern är färgad som statusbrickan. **Desktop:** högerkolumn 280px med rekryteringssteg (Matchad → Kontakt → Intervju → Erbjudande → Anställd), *Registrera anställning* och snabbsvar. **Mobil:** snabbåtgärder som en horisontellt scrollbar chip-rad under headern |

---

## 5. Komponenter att bygga eller städa

Bygg dem en gång och återanvänd. Mått står i `design-system/components.css` och `design-system/README.md` §6.

- `Button`: primary / secondary / text / pill. 48px (44 kompakt), `--radius-md`.
- `IconButton`: rund, 64/72px för swipe och 44px kompakt.
- `TextField`: etikett ovanför (13px/500), fält 52px, hjälptext eller fel under.
- `Chip` (valbar, `aria-pressed`, bock när vald) och `Tag` (passiv).
- `StatusBadge`: se tabellen i avsnitt 3.
- `AiNote`: rose-yta, gnistikon och rubrik. Alltid en mänsklig åtgärd (*Använd*, *Redigera*, *Inte nu*).
- `JobCard`: används i Upptäck, i förhandsvisningen i Ny annons och i kartkortet (kompakt variant).
- `ChatBubble` + `SystemEvent`.
- `CandidateRow`.
- `Segmented`: rose-spår, valt segment i `surface` med `--shadow-sm`.

Ikoner: linjeikoner med 1,75px stroke i 20/24px (utöka `components/ui-icon.tsx`). Saknade ikoner som används i framesen: gnista, bokmärke, filter, karta, kalender, gem, mikrofon, sköld (verifierad).

---

## 6. Klar-kriterier per PR

- [ ] Vyn matchar mobil- och desktopskärmdumpen inom rimlig marginal (layout, avstånd, färger, typografi).
- [ ] Inga nya hex-värden. Bara tokens.
- [ ] Inga ändringar i logik, API eller validering (diffen rör bara JSX-struktur och CSS).
- [ ] Testad på 390px, 768px och 1440px.
- [ ] Tangentbord: allt nås med Tab, fokusringen syns, swipe fungerar med piltangenter.
- [ ] Kontrast: text minst 4,5:1 och kanter på formulärfält minst 3:1.
- [ ] `npm run lint` och `npm run build` passerar.

---

## 7. Prompt att klistra in i kodnings-AI:n

```
Du arbetar i repot youth-job-mvp (Next.js App Router, Tailwind v4, CSS-moduler), branch dev.
Läs docs/design/HANDOFF.md och docs/design/design-system/README.md först.

Uppgift: implementera vy <U4 Upptäck> enligt avsnitt 4 i HANDOFF.md.
- Referens: docs/design/frames/ungdom/Ungdom-04-Upptack-mobil.html och -desktop.html
  samt motsvarande PNG i docs/design/screenshots/.
- Använd bara tokens från app/styles/theme.css (lägg till de två nya enligt avsnitt 3 om de saknas).
- Ändra inte logik, dataflöden, validering eller felmeddelanden.
- Kopiera inte HTML från framesen rakt av; bygg om i befintliga komponenter.
- Gör en PR. Lista de filer du ändrat och visa före/efter på 390px och 1440px.
Fråga om något i framesen strider mot hur koden fungerar i dag – gissa inte.
```

Byt `<U4 Upptäck>` mot nästa vy i ordningen när en PR är klar.

---

## 8. Länkar (för människor)

- Designspec (interaktiv): https://claude.ai/artifact/HBgoPyAhCTNAfbTbta6ti1
- Frames-canvas: https://claude.ai/artifact/TQEt9mBbteu4QfTSzzknPb
