# KOCH Burkolás – landing oldal
Egyetlen `index.html`, build nélkül (GitHub Pages / Vercel / Netlify).

**Képek (már benne vannak):** másold az `images/` mappába, majd az `index.html`-ben a `var PHOTOS=[];` sorba írd be:
`var PHOTOS=['images/furdo-1.jpg','images/parketta-1.jpg'];` (JPG/WebP, max ~1600 px széles).

**Süti:** a döntés `koch_consent` sütiben (180 nap) tárolódik; statisztikai szkript az `apply()` függvényben, `if(c.stat){…}` alatt tölthető be.

**SEO:** a webcím (`https://kochburkolas.vercel.app`) szerepel az `index.html`-ben (canonical, og:, JSON-LD), a `robots.txt`-ben és a `sitemap.xml`-ben. Domainváltáskor ezeket kell átírni.
