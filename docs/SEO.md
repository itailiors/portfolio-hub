# SEO: portfolio-hub

Maintained by the shared SEO expert (`claude-projects/SEO`, run `/seo-audit portfolio-hub` there).

- **Channel:** web (GitHub Pages project site, base `/portfolio-hub`)
- **Live URL:** https://itailiors.github.io/portfolio-hub/
- **Last audit:** 2026-12-22  **Next optimize:** 2027-02-03

## Done (2026-12-22)
- Every page has a share image: a product's own jpg/png, else `public/images/share.jpg` (1200x630).
- Product page titles and descriptions live in `src/lib/seo.ts`, about 60 / 155 characters (a guide: Google sets no limit but cuts long text off). Visible copy is unchanged. A new product should get an entry there.
- Harmony Atlas added to the manifest and the hub: its first link from another site. Explorer2 version corrected to 1.5.0 (checked against its GitHub releases).

## Done (2026-11-25)
- Woodshed links fixed (they pointed to a 404).
- Layout: `og:image` and `twitter:image` (large card) on product pages, JSON-LD (`WebSite` + `Person` on home, `SoftwareApplication`/`WebApplication`/`MobileApplication` per product), more descriptive home title.
- `sitemap.xml` generated at build (`src/pages/sitemap.xml.ts`). Add new static pages to its `pages` list.

## Open
1. Submit `https://itailiors.github.io/portfolio-hub/sitemap.xml` in Google Search Console (verify the site first). robots.txt is ignored on a github.io project site.
2. DoneWell, PsychoScanner, Bet on Dave and Idea5 share the generic studio card. A real screenshot (jpg/png) for each would share better.
3. Home page has no static text describing each product's purpose in search words (jazz reharmonization, YouTube highlights, ...). Add a short intro paragraph.
4. A custom domain would give a cleaner URL and no base path. If you move, update `site`/`base`, the sitemap and all canonical URLs.
5. Core Web Vitals not measured: the Google Fonts request loads ten font families. Trim to the ones each style uses.

## Could not check
Search Console data, rankings, page speed scores.
