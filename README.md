# Romety website

Openbare website van de app Romety (romety.eu), gebouwd met [Astro](https://astro.build). De stijl komt rechtstreeks uit de app (`Romety-supabase`): het logo, de kleuren, de glas-header, de kaarten en de zwevende navigatiebalk.

## Werken aan de site

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # statische site in dist/
```

Vercel bouwt de site automatisch (`vercel.json`). Pagina's worden als `/privacy.html` gebouwd en door Vercel als `/privacy` geserveerd. De app linkt naar `https://romety.eu/privacy` en `https://romety.eu/voorwaarden` (`src/lib/legalLinks.js` in de app).

## Pagina's

| Adres | Bestand |
|---|---|
| `/` | `src/pages/index.astro` |
| `/privacy` | `src/pages/privacy.astro` + `src/content/privacyverklaring.md` |
| `/voorwaarden` | `src/pages/voorwaarden.astro` + `src/content/algemene-voorwaarden.md` |
| `/veiligheid` (oud adres `/kinderveiligheid` stuurt door) | `src/pages/veiligheid.astro` |
| `/account-verwijderen` | `src/pages/account-verwijderen.astro` |

## Juridische teksten

`src/content/*.md` zijn kopieën van `Romety-supabase/docs/juridisch/`. Pas je daar iets aan, kopieer het bestand dan opnieuw hierheen. De titel en versieregel bovenaan gaan automatisch naar de paginakop, en de inhoudsopgave wordt gemaakt uit de `##`-koppen.

Nog niet ingevulde stukken zoals `[KVK-NUMMER]`, `[DATUM]`, `[AANTAL]` en `[REGIO, ...]` worden op de site geel gemarkeerd. Vul ze in de app-teksten in voordat de site live gaat.

## Opbouw

- `src/layouts/Base.astro`: header, navigatie (glazen pil op desktop, zwevende balk onderaan op mobiel) en voet.
- `src/layouts/Doc.astro`: opmaak van de informatiepagina's.
- `src/components/Logo.astro`: het logo uit de app (`RometyLogo.jsx`).
- `src/components/Icon.astro`: Lucide-iconen, dezelfde set als de app.
- `src/styles/global.css`: huisstijl.
- `src/site.ts`: menu, contactadres en slogan.
