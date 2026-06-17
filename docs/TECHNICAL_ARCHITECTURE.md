# Sun Unity Immigration Technical Architecture

This document explains how the Angular website, Analog runtime, and Sanity CMS work together. It also captures the local development process, publishing flow, verification checklist, and important screenshots.

## System Overview

Sun Unity Immigration is a CMS-backed marketing and service website. Angular owns the interactive user experience, Analog provides the Vite-based build and dev-server integration, and Sanity owns editable content.

```mermaid
flowchart LR
  Admin["Admin / content editor"] --> Studio["Sanity Studio<br/>localhost:3333"]
  Studio --> Lake["Sanity Content Lake<br/>project w1l9g26u<br/>dataset production"]
  Visitor["Website visitor"] --> Angular["Angular app<br/>localhost:4200"]
  Angular --> Service["SanityContentService<br/>@sanity/client"]
  Service --> Lake
  Angular --> UI["Rendered immigration website"]
```

## Runtime Architecture

```mermaid
flowchart TB
  Browser["Browser"] --> App["Angular standalone App"]
  App --> Template["HTML templates"]
  App --> Styles["SCSS design system"]
  App --> State["Component state<br/>services, FAQs, forms, calculator"]
  App --> CMS["SanityContentService"]
  CMS --> Query["GROQ siteContent query"]
  Query --> SanityAPI["Sanity API<br/>useCdn false"]
  SanityAPI --> PublishedDoc["siteContent-sun-unity"]
  PublishedDoc --> App
  App --> Detect["ChangeDetectorRef.detectChanges"]
  Detect --> Browser
```

Key files:

| Area                 | File                                  |
| -------------------- | ------------------------------------- |
| Angular shell        | `src/app/app.ts`                      |
| Angular template     | `src/app/app.html`                    |
| Styling              | `src/app/app.scss`, `src/styles.scss` |
| CMS client           | `src/app/sanity-content.service.ts`   |
| Analog/Vite config   | `vite.config.ts`, `angular.json`      |
| Sanity Studio config | `sanity.config.ts`, `sanity.cli.ts`   |
| Sanity schema        | `sanity/schemaTypes/siteContent.ts`   |
| Local helper scripts | `scripts/*.mjs`                       |

## Content Model

The public website reads one main document:

| Field          | Value                   |
| -------------- | ----------------------- |
| Document type  | `siteContent`           |
| Document id    | `siteContent-sun-unity` |
| Slug           | `sun-unity`             |
| Sanity project | `w1l9g26u`              |
| Dataset        | `production`            |

Editable content groups:

- `strings`: keyed UI text used by the Angular `t(key, fallback)` helper
- `contact`: phone, review, Facebook, and WhatsApp links
- `logo`, `credentialImage`, `contactImage`: uploaded image fields
- `navItems`: header navigation
- `serviceCategories`: service filter tabs
- `formOptions`: assessment and CRS calculator option lists
- `services`: service catalog cards
- `whyItems`: value proposition cards
- `fees`: consultation and service fee cards
- `insights`: events and resource cards
- `pathways`: country/pathway cards
- `workProcess`: process steps
- `consultants`: team profiles
- `reviews`: testimonial cards
- `faqs`: FAQ accordion entries

## Content Publishing Flow

```mermaid
sequenceDiagram
  participant Admin as Admin
  participant Studio as Sanity Studio
  participant Lake as Sanity Content Lake
  participant Site as Angular Website
  participant Visitor as Visitor Browser

  Admin->>Studio: Edit Site content document
  Admin->>Studio: Publish changes
  Studio->>Lake: Store published document
  Visitor->>Site: Load or reload website
  Site->>Lake: Fetch slug sun-unity via GROQ
  Lake-->>Site: Return published content
  Site->>Site: applySiteContent()
  Site->>Site: detectChanges()
  Site-->>Visitor: Render updated content
```

The Angular app intentionally uses `useCdn: false` in `SanityContentService` so newly published Sanity edits appear immediately on reload.

## Local Development Flow

```mermaid
flowchart TD
  Start["Clone or open project"] --> Install["npm install"]
  Install --> Env["Create .env.local from .env.example"]
  Env --> Dev["npm run dev"]
  Env --> Studio["npm run studio"]
  Dev --> Site["Website at localhost:4200"]
  Studio --> CMS["Studio at 127.0.0.1:3333"]
  CMS --> Edit["Edit and publish siteContent-sun-unity"]
  Edit --> Reload["Reload website"]
  Reload --> Verify["Confirm content appears"]
```

## Build And Test Flow

```mermaid
flowchart LR
  Code["Source code"] --> Test["npm test -- --watch=false"]
  Code --> Build["npm run build"]
  Test --> Pass["Vitest pass"]
  Build --> Dist["dist/client"]
  Build --> Analog["Analog platform server build"]
```

## Visual References

### Public Website Homepage

![Public homepage](assets/screenshots/public-home.png)

### Public Services Section

![Public services section](assets/screenshots/public-services.png)

### Mobile View

![Public mobile view](assets/screenshots/public-mobile.png)

### Sanity Content List

![Sanity content list](assets/screenshots/sanity-site-content-list.png)

### Sanity Content Editor

![Sanity content editor](assets/screenshots/sanity-site-content-editor.png)

## Environment Variables

Use `.env.local` for local development:

```dotenv
VITE_SANITY_PROJECT_ID=w1l9g26u
VITE_SANITY_DATASET=production
VITE_SANITY_API_VERSION=2025-08-15

SANITY_STUDIO_PROJECT_ID=w1l9g26u
SANITY_STUDIO_DATASET=production
```

Important rules:

- Only variables prefixed with `VITE_` are exposed to the browser bundle.
- `SANITY_STUDIO_*` values are used by Sanity Studio and CLI config.
- Do not commit `.env.local`.
- Do not put GitHub tokens, Sanity write tokens, or private secrets in Angular browser environment variables.

## Sanity Access And CORS

The public site reads published Sanity content directly from the browser. For that to work:

- Dataset `production` must allow public reads for published marketing content.
- Local origins must be allowed in Sanity CORS:
  - `http://localhost:4200`
  - `http://127.0.0.1:4200`
  - `http://localhost:3333`
  - `http://127.0.0.1:3333`

Run:

```powershell
npm run sanity:allow-local
```

## Analog Configuration

Analog is configured through `@analogjs/platform` and the Vite config.

Current behavior:

- `ssr: false`
- `static: true`
- `fastCompile: true`
- `disableTypeChecking: true`
- Vite handles local development and production bundling
- Angular CLI delegates build and serve targets to Analog builders

Relevant files:

- `vite.config.ts`
- `angular.json`
- `vitest.config.ts`

## CMS Read Path In Angular

The website loads CMS content in `ngOnInit`:

```mermaid
flowchart TD
  Init["App.ngOnInit"] --> Load["SanityContentService.loadSiteContent"]
  Load --> Client["createClient(projectId, dataset, apiVersion, useCdn false)"]
  Client --> Query["Fetch siteContent where slug.current == sun-unity"]
  Query --> Content{"Content returned?"}
  Content -->|Yes| Apply["applySiteContent(content)"]
  Content -->|No| Fallback["Use built-in fallback content"]
  Apply --> Detect["changeDetector.detectChanges()"]
  Detect --> Render["Template renders CMS content"]
  Fallback --> Render
```

Fallback content remains in the Angular component so the website can still render if Sanity is temporarily unavailable or not configured.

## Admin Editing Notes

Use this URL during local development:

```text
http://127.0.0.1:3333/structure/siteContent;siteContent-sun-unity
```

Recommended editing process:

1. Edit a small field first, such as `Editable UI text > topbar.prefix`.
2. Publish the document.
3. Reload `http://localhost:4200`.
4. Confirm the change appears.
5. Continue editing larger sections.

## Deployment Notes

Website build:

```powershell
npm run build
```

The production site output is generated under:

```text
dist/client
```

Sanity Studio can be deployed with:

```powershell
npm run studio:deploy
```

Production hosting must provide the same public `VITE_SANITY_*` values at build time.

## Regression Checklist

Before merging or deploying, run:

```powershell
npm test -- --watch=false
npm run build
```

Manual checks:

- `http://localhost:4200` loads the public site.
- `http://127.0.0.1:3333` loads Sanity Studio.
- `Content > Site content > Sun Unity Immigration` opens.
- A published Sanity edit appears on the website after reload.
- Service cards render.
- FAQ accordion entries render.
- Mobile view has no overlapping header or layout issues.

## Known Operational Notes

- Published content appears on reload, not live while a visitor is already on the page.
- Draft content is visible in Sanity Studio but not on the public site until published.
- If public content stops loading, check dataset visibility, CORS origins, and `VITE_SANITY_PROJECT_ID`.
- The Sanity document id must remain public-safe. Use `siteContent-sun-unity`, not a dotted id such as `siteContent.sun-unity`.
