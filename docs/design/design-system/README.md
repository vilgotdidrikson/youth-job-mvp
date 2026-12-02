# MatchnWork

Designspec för MatchnWork, jobbmatchningen för unga i Sverige (15–24 år) och företag som anställer för deltids-, extra- och sommarjobb. Specen bygger vidare på det som redan finns i koden (`app/styles/theme.css`, `app/product-design.css`, dev-branchen). Den gör inget nytt omtag. Den systematiserar, stramar upp och fyller luckorna.

> **Kärnan:** varm, lugn och trygg. Rosa-vit bas, plommonfärgad text, en tydlig accent (brand `#b84164`). Unga ska känna sig välkomna, och företag ska känna att det är seriöst.

---

## 1. Principer

1. **Potential före erfarenhet.** UI:t lyfter fram egenskaper, tillgänglighet och intressen lika mycket som tidigare jobb. Tomma CV-fält är aldrig ett misslyckande. De är en inbjudan ("Har du hjälpt till med något förut?").
2. **En sak i taget på mobil.** Onboarding, CV och swipe visar en fråga eller ett jobb per skärm. Desktop får visa mer, men aldrig mer än en primärknapp per vy.
3. **Trygghet syns.** Verifierat företag, vad som delas i en ansökan och vem som ser vad sägs i klartext nära handlingen. Det ska inte gömmas i villkor.
4. **AI hjälper, människan bestämmer.** AI-förslag märks alltid ut (AI-bricka, rose-yta). De kan granskas, redigeras och avböjas. Bedömningar kallas *underlag*, aldrig *betyg*.
5. **Lugnt, inte lekfullt.** Mjuka former och mycket luft, men inga konfetti-effekter, emoji eller neonfärger. Ett ögonblick får fira: **Det är en match!**

## 2. Ton och språk

- Svenska, du-tilltal till unga och ni-tilltal till företag ("Er nästa kollega börjar här").
- Korta meningar. Verb först i knappar: *Fortsätt*, *Spara mitt CV*, *Visa ansökan*, *Publicera annons*.
- Swipe-valen heter **Intresserad** och **Inte nu**, aldrig "Nej" eller "Skippa".
- Fel säger vad som hände och vad man gör: "Ditt val kunde inte sparas. Försök igen."
- Siffror med svensk formatering: `24,9 %`, `206 500`, `kl. 14.30`, `140 kr/h`.

## 3. Färg

Allt kommer från `tokens.json`, som speglar `theme.css`. Använd semantiska tokens och aldrig legacy-färger (`--color-legacy-*`). Legacy-färgerna ska fasas ut, särskilt den gamla teal- och sandpaletten (`#16343d`, `#f7f4ed`) som fortfarande finns i auth- och kartvyer.

| Roll | Token | Regel |
|---|---|---|
| Bakgrund | `canvas` | Varje sida. Aldrig ren vit bakgrund på sidnivå. |
| Yta | `surface` | Kort, formulär, dialoger, desktop-nav. |
| Valt / mjuk accent | `rose` | Valda chips, aktiv nav, egna chattbubblor, AI-rutor. |
| Text | `text` / `text-muted` | Muted bara för sekundär info. `text-subtle` aldrig för brödtext. |
| Handling | `brand` | Max en fylld brand-knapp per vy. Länkar i brand. |
| Dekor | `brand-accent`, `brand-soft`, `cream` | Illustrationer och kanter. Aldrig liten text. |
| Mörkt ögonblick | `plum-900` | Match-överlägg, toast, gradient på jobbkortets bild. |

**Status för kandidater och ansökningar** (samma brickor överallt):

| Status | Bakgrund / text |
|---|---|
| Ny | `rose` / `brand-on-rose` |
| Matchad | `success-soft` / `success-text` |
| Kontakt pågår | `info-soft` / `info` |
| Intervju | `warning-soft` / `warning` |
| Anställd | `success-soft` / `success-text` + bock |
| Avslutad | `canvas` / `text-muted` |

Statusar skiljs också åt med ikon och text, inte bara med färg.

**Kontrast:** alla textpar ovan klarar 4,5:1. Två förslag fixar de luckor som finns i dag:
- `border-control` (#ab8392) för formulärfält. Dagens `border` (#f0d9e0) ger bara 1,3:1, så fält försvinner på vit bakgrund.
- `success-text` för grön text på `success-soft`. `success` ger 4,3:1 där.

## 4. Typografi

- **Inter** (variabel, 100–900) är UI-typsnittet för all text. Rubriker i vikt 500 med tight spärrning (−0,045em). Sektionsrubriker i 550.
- **Fraunces** (500–700) används bara för stora siffror (statistik, matchgrad, KPI:er) och företagsnamn på kartkort. Aldrig för brödtext eller knappar.
- **Betoning i rubriker** görs med `brand`-färg på samma typsnitt, till exempel "Ditt första jobb *börjar här.*" Ingen kursiv och ingen understrykning.
- Brödtext och inputs är minst 16px. Minsta synliga text är 12px (`caption`).
- Mobil använder `*-mobile`-varianterna vid ≤720px.

## 5. Layout

| Brytpunkt | Bredd | Navigation | Innehåll |
|---|---|---|---|
| Mobil | ≤720px | Bottennav 66px + safe-area, 4–5 flikar med ikon och etikett | max 480px, gutter 18px, toppluft 24px |
| Tablet | 721–900px | Toppnav 88px, kompakta etiketter | gutter 24px |
| Desktop | ≥901px | Toppnav 88px: logo vänster, flikar, notiser och konto höger | 1060px (enkolumn) / 1180px (tvåkolumn), gutter 32px, toppluft 122px |

**Navigation**

- Ungdom: Upptäck · Ansökningar · Meddelanden · Profil (+ notisklocka i headern)
- Företag: Annonser · Kandidater · Meddelanden · Notiser · Profil

**Raster:** spacing i steg om 4 (`space-1` … `space-16`). Kort har 20px padding på mobil och 24px på desktop. Gapet mellan kort är 16px.

**Desktopmönster**

- *Upptäck:* jobbkortet centrerat (max 420px) med jobbinfo-panelen till höger.
- *Meddelanden:* lista 340px + konversation.
- *Företagets kandidater:* lista 360px + kandidatprofil med matchningsunderlag.
- *Ny annons:* stegnav (Jobbet → Matchning → Detaljer) + formulär + live-förhandsvisning till höger.

## 6. Komponenter

Se komponentkorten. Kärnregler:

- **Knappar:** höjd 48px (kompakt 44px), `radius-md`. Primär = brand fylld. Sekundär = surface med `border`, och hover ger `rose`. Text = brand utan bakgrund. Marknadssidornas CTA:er får vara pill-formade.
- **Inputs:** höjd 52px, `radius-md` (13–14px), 16px text, kant i `border-control`. Vid fokus: `brand`-kant plus en 3px ring i brand på 12 % opacitet. Etiketten står ovanför (13px/500) och felet under i `danger`.
- **Chips:** `radius-sm`, 36–40px höga. Valt läge: `rose`-bakgrund, `brand`-kant och brand-text plus en bock.
- **Kort:** `surface`, 1px `border`, `radius-lg`, `shadow-sm`.
- **Jobbkort (swipe):** `radius-xl`, bild eller illustration överst (45 %) med `plum-900`-gradient, titel i h3, företag, chips för ort, omfattning och tid. Under kortet sitter två runda knappar på 64px: *Inte nu* (surface) och *Intresserad* (brand), plus bokmärke.
- **Statusbricka:** pill, 24px, caption-text, se tabellen i avsnitt 3.
- **AI-markering:** rose-yta, gnistikon och etiketten "AI-förslag". Alltid med *Granska* eller *Redigera*.
- **Chattbubbla:** egen = `rose`, motpart = `surface` med `border`, `radius-lg` med 6px hörn mot avsändaren.

## 7. Ikoner och bild

- Linjeikoner med 1,75px stroke, 20/24px, rundade ändar. Färgen ärvs från texten. Aktiv nav-ikon i `brand`.
- Logotypen är den svarta plattan med det tvåfärgade m:et (`assets/Logos`), aldrig omritad. Bredvid ordmärket "MatchnWork" i Inter 550.
- Jobbilder: företagets egna bilder eller våra illustrationer (mjuka former i `brand-soft`, `cream`, `rose`). Inga stockfoton på leende personer.
- Profilbilder: kvadrat med `radius-md`, eller initialer på `text`-bakgrund med vit text.

## 8. Rörelse

- 140–200 ms, ease-out. Knappar skalar till 0,98 när de trycks ned.
- Swipe: kortet följer fingret och lutar högst 12°. När det släpps ska det glida ut på 250 ms.
- Match: ett överlägg som tonar in på 300 ms. Inget mer.
- Respektera `prefers-reduced-motion`. Då blir alla övergångar direkta.

## 9. Tillgänglighet

- Klickytor på minst 44px. Synlig fokusring: 3px `brand`, offset 3px.
- Swipe har alltid knappalternativ (*Intresserad* / *Inte nu*) och tangentbordsstöd.
- Ikonknappar har `aria-label`. Statusar har både text och ikon.
- Kartan har alltid en listvy som alternativ.

---

## Inte synkat från koden

- Legacy-tokens (`--color-legacy-*`, cirka 150 st) och kartvyns egna variabler är inte med. De ska ersättas.
- Inga riktiga React-komponenter är byggda. Komponentkorten är statiska återgivningar som är handskrivna utifrån `product-design.css`, `youth-navigation.module.css` och vyerna i `app/`.
- Typskalan i koden använder `clamp()`. Här finns fasta mobil- och desktopvärden i stället.
