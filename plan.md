# Portfolio — plan and working notes

**Owner:** Aminul Islam  
**Location:** Dhaka, BD  
**Live target:** https://arnob-54.github.io/My-Portfolio/ (project site)  
**Status:** v1 built — static site in this directory  
**Last updated:** 9 December 2026  
**Verified:** headless Chrome at 1440×1000 and 390×844; axe-core 4.10.2 reports
0 violations on the home page, the open mobile menu, and the 404 page.

---

## 1. Intent

Build a portfolio with the same editorial, evidence-first structure and visual language as
[ramisa-portfolio](https://ramisa1231.github.io/ramisa-portfolio/), but with original copy,
content, assets, and a warm dark palette based on `#181316`.

The reference is a single-page static site: no framework, no build step, deployed from a
GitHub Pages branch. This site follows the same engineering model.

**Rule for every edit:** never invent a number. A claim on this site must trace to a project
README, a committed artifact, or a verification ledger. When evidence is partial, publish the
boundary instead of upgrading the claim.

---

## 2. Locked decisions

| Decision | Value |
| --- | --- |
| Display name | Aminul Islam |
| Role line | Developer · Data Analyst · Graphic Designer · Bioinformatics |
| Location | Dhaka, BD |
| Visual direction | Reference layout, type, spacing, and interaction; base `#181316` instead of navy |
| Stack | HTML + CSS + vanilla JS, no build step |
| Deployment | `My-Portfolio` GitHub Pages project site, branch deployment |
| Flagship | Marketplace Metrics (commerce), Dhaka Air Intelligence (environment) |
| Selected work | Genomics Suite, Pipeline I & II (grouped, differences stated), GC-skew pipeline |
| CV | Pending — add later |
| Graphic design work | Pending — add later |

---

## 3. Design system

```css
--bg:        #181316;              /* the only base surface colour */
--glass:     rgba(24, 19, 22, .55);   /* same colour, translucent */
--glass-strong: rgba(24, 19, 22, .35);
--glass-line:   rgba(255, 255, 255, .14);
--text:      #f4f0ef;
--muted:     #b0a4a5;
--lime:      #b7f34c;
--lime-tint: rgba(183, 243, 76, .07);
--lime-tint-strong: rgba(183, 243, 76, .18);
--cyan:      #56d9d0;
--line:      rgba(255, 255, 255, .13);
--paper:     #e7eee9;
--ink:       #07111f;
--shadow:    rgba(0, 0, 0, .55);
```

- Type: **Manrope** for body and headings; **DM Mono** for labels, dates, tags, metrics.
- Container: `min(calc(100% - 2.5rem), 1180px)`.
- Oversized `clamp()` headings, tight tracking, one lime accent word.
- 1px rules, bordered cells, numbered sections, hard offset shadow on the hero panel.
- One light “paper” band for the flagship case study.
- Breakpoints: 1000px, 850px, 600px, 520px.
- Motion: reveal-on-scroll, disabled under `prefers-reduced-motion`.

---

## 4. Information architecture

1. **Hero** — name, role line, “I turn public data into answers you can trace.”,
   CTAs, current-focus panel.
2. **About** — positioning, four skill groups, delivery pattern.
3. **Case studies** — Marketplace Metrics first, then Dhaka Air Intelligence; each with
   problem, build, four proof metrics, stack, live dashboard and repository links.
4. **Selected work** — three cards with context labels, honest descriptions, tags, links.
   Pipeline I and II share one card, with each volume's timeline, frameworks, dashboard,
   and repository stated separately.
5. **Method** — “When the label was wrong.” The audit habit, provenance forensics,
   cross-engine verification, verdict chart, three working rules.
6. **Education & practice** — BSc. in Computer Science at BRAC University plus independent
   analytics, bioinformatics/audit, and graphic design entries.
7. **Contact** — email, GitHub, GitLab, LinkedIn.
8. **Footer** — copyright and back-to-top.

Navigation: About · Case studies · Projects · Method · Education · Contact (CTA pill).

---

## 5. Content inventory and evidence

### Flagship — Marketplace Metrics

- 99,441 orders / 112,650 order lines (Sep 2016 – Oct 2018)
- R$ 15,419,773.75 delivered GMV; 96,478 delivered orders; AOV R$ 159.83
- 91.89% on-time delivery; parcels land 11.2 days early on average
- 4.09★ average review; late deliveries score 2.57★ vs 4.29★
- 3.00% repeat rate; top seller decile = 66.3% of revenue (Gini 0.78)
- MySQL star schema: 3 fact tables, 4 dimensions; 20 documented queries
- 16-item quirk registry; 18/18 SQL-to-pandas checks match
- Python, MySQL, SQL, pandas, Excel, Power BI, Tableau, GitHub Pages
- Live: https://arnob-54.github.io/Marketplace-Metrics/
- Repo: https://github.com/arnob-54/Marketplace-Metrics
- Memo: https://github.com/arnob-54/Marketplace-Metrics/blob/main/docs/MEMO.md

Source: `Marketplace_Metrics/README.md`, `docs/MEMO.md`,
`docs/VERIFICATION_LEDGER.md`.

### Flagship — Dhaka Air Intelligence

- 390,733 quality-gated monitor-hours
- Seven US Embassy reference monitors, Dhaka + six South Asian peers, 2016–2026
- 2024 mean: 98.7 µg/m³, 19.7× the WHO annual guideline
- 349 of 351 days above the 24-hour limit
- 135 consecutive Unhealthy-or-worse days
- 13 documented SQL queries
- Python, SQLite, SQL, Power BI, Excel, GitHub Pages
- Live: https://arnob-54.github.io/Dhaka-Air-Quality-Intelligence/
- Repo: https://github.com/arnob-54/Dhaka-Air-Quality-Intelligence

Source: `Dhaka-Air-Quality-Intelligence/README.md`.

### Selected work

1. **Genomics Data Analytics Suite** — 11 tables, 4 views, 9 documented queries,
   four cross-study analyses, five reports, live dashboard. December 2026.
2. **Genomics Data Analytics Pipeline I & II** — one card, two volumes.
   - Volume I, November 2026: MRSA assembly + annotation, *Drosophila* pasilla
     differential expression, *P. aeruginosa* mapping-QC audit; 25-row verification
     audit; Galaxy, DESeq2, QUAST, Bakta, Python.
   - Volume II, December 2026: *Brucella abortus* assembly with Velvet + SPAdes,
     comparative annotation, prokaryote RNA-seq mapping; 34-row audit with ENA
     re-queries; Galaxy, Velvet/SPAdes, Bakta, featureCounts, Python.
   - Each volume keeps its own live dashboard and repository link.
3. **GC-skew Profiling Pipeline** — E. coli K-12 MG1655, 10 kb windows / 2 kb steps,
   three diagnostic plots, config-driven CLI.

Sources: the four project READMEs and committed reports.

### Method

- 59 published claims re-verified in the unified suite
- 36 exact matches, 8 hard failures
- Provenance findings: two *P. aeruginosa* datasets were human DNA and butterflyfish RNA;
  two *S. pyogenes* datasets were an insect metagenome and human RNA
- Commerce cross-check: every published number computed in SQL and re-derived in pandas;
  18/18 checks match, with two build-time discrepancies documented as fixes
- Verification ledgers are generated, not hand-edited
- Source: `Genomics_Data_Analytics_Suite/README.md`,
  `analysis/04-unified-audit/figures/fig1_verdict_mix.png`,
  Pipeline I and II READMEs, `Marketplace_Metrics/docs/VERIFICATION_LEDGER.md`

### Education

- BSc. in Computer Science, BRAC University, since 2022, ongoing
- Independent data analytics, 2026
- Bioinformatics suite / audit, 2025–2026
- Graphic design, ongoing

---

## 6. File map

```
Portfolio/
├── index.html              # all content and metadata
├── styles.css              # design tokens, layout, responsive, print
├── script.js               # nav, scrollspy, reveal, year
├── plan.md                 # this file
├── README.md               # run and deploy guide
├── robots.txt
├── sitemap.xml
├── 404.html
├── .nojekyll
└── assets/
    ├── favicon.svg
    ├── og-card.png         # 1200 × 630 social card
    └── img/
        ├── marketplace-metrics.webp
        ├── dhaka-air-seasons.webp
        └── audit-verdicts.webp
```

---

## 7. Build phases

- [x] Research reference site and source
- [x] Inventory existing projects, metrics, and screenshots
- [x] Lock content, palette, stack, deployment target
- [x] Scaffold static site and design tokens
- [x] Build all sections
- [x] Mobile navigation, scrollspy, reveal, reduced motion
- [x] SEO metadata, JSON-LD, favicon, social card, robots, sitemap
- [x] Optimise screenshots to WebP
- [x] 404 page
- [x] Responsive and keyboard review
- [x] README and deployment notes
- [ ] Add CV PDF and restore CV links
- [ ] Add graphic-design work and a dedicated gallery/case study
- [ ] Optional: publish BD Data Jobs Pulse and add it as a fifth project
- [ ] Optional: Lighthouse run in a browser environment
- [ ] Optional: self-host fonts if Google Fonts is not acceptable

---

## 8. QA checklist

- [x] One `h1`; logical `h2` / `h3` order
- [x] Skip link
- [x] `aria-expanded` mobile navigation with Escape close
- [x] Visible focus states, including dark-on-paper override
- [x] Alt text for both figures
- [x] Lazy loading and intrinsic image dimensions
- [x] `prefers-reduced-motion`
- [x] Relative asset paths
- [x] Meta description, canonical, Open Graph, Twitter card
- [x] `Person` JSON-LD
- [x] `robots.txt` and `sitemap.xml`
- [x] Print styles
- [x] No fake experience entries or invented metrics

Manual checks still useful after future edits:

- Tab through every link and the mobile menu at 390px.
- Check contrast for any new colour.
- Confirm every external link still resolves.
- Re-check the site at 360, 390, 768, 1024, and 1440px.

---

## 9. Deployment — GitHub Pages project site

1. Create a public repository named **`My-Portfolio`** on GitHub.
2. Copy the contents of this folder to the repository root.
3. Push to `main`.
4. In **Settings → Pages**, set the source to **Deploy from a branch**, branch `main`,
   folder `/ (root)`.
5. The site publishes at **https://arnob-54.github.io/My-Portfolio/**.

The canonical, `og:url`, `og:image`, `twitter:image`, `robots.txt`, and `sitemap.xml` all use
the `/My-Portfolio/` base path. If the repository is renamed again, update those URLs.

---

## 10. Editorial guardrails

- Project context labels are part of the content: “unified analysis”, “reanalysis &
  provenance audit”, “Python CLI”. Keep them.
- Do not describe the genomics work as clinical or production-grade. It is a documented
  portfolio and audit exercise on public data.
- Do not describe the Dhaka dashboard as a regulatory monitor. It republishes reference-grade
  public monitor data.
- Keep the evidence boundary in the Method section.
- If a metric changes in a source README or ledger, update this site in the same change.

---

## 11. Future content slots

### CV

When a PDF is ready:

1. Add `assets/Aminul-Islam-CV.pdf`.
2. Restore a **CV** link in the navigation and contact actions.
3. Add it to `sitemap.xml` only if it should be indexed (usually not necessary).

### Graphic design

A future **Design** section could show 3–4 selected pieces with:

- a short context line (identity, poster, dashboard, editorial layout),
- one image per piece,
- the tool used,
- a link to a larger view or PDF.

Keep the same evidence-first framing: say what the brief was, what was designed, and what
changed. Do not mix decorative work into the analytics case studies.

### BD Data Jobs Pulse

If the dataset and dashboard are published later, add it as a fifth project. Its honest
“framework shipped, data pending” status is a strength; keep the boundary visible.
