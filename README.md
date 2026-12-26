# Web Sanace Stasa

Statický web postavený v [Astro](https://astro.build). Výstup je čisté HTML bez JavaScriptu.

## Příkazy

```bash
npm install
npm run dev      # vývoj na http://localhost:4321
npm run build    # výstup do dist/
npm run preview  # náhled buildu
npm run check    # typová kontrola
```

## Kde co upravit

| Co | Soubor |
|---|---|
| Kontakt, IČO, adresa, obce, certifikace, doména | `src/data/site.ts` |
| Texty služeb, FAQ, title a description | `src/data/services.ts` (každá služba = vlastní stránka) |
| Realizace (fotky) | `src/data/references.ts` + obrázky do `src/assets/realizace/` |
| Vzhled | `src/styles/global.css` |

## Nasazení

Složku `dist/` stačí nahrát na libovolný statický hosting (Cloudflare Pages, Netlify, GitHub Pages).
Build command `npm run build`, output `dist`.

Pro dočasný veřejný náhled na VPS lze sestavit `Dockerfile` a spustit obraz přes
Coolify. Vícefázové sestavení provede `npm ci`, kontrolu a build; Nginx pak
obsluhuje statický výstup na portu 8080 a `/healthz` vrací `ok`. Samotný port
není potřeba publikovat na hostiteli, provoz předává proxy Coolify.

Nginx nyní přidává `X-Robots-Tag: noindex, nofollow`: jde o veřejný náhled,
nikoli omezení přístupu. Před finálním zveřejněním ověřit obsah a doménu,
sladit canonical, sitemap a strukturovaná data a následně odstranit `noindex`.
Do té doby odkazy v metadatech používají pracovní doménu ze `src/data/site.ts`.
