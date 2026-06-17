# Sun Unity Immigration

Modern immigration website for Sun Unity Immigration built with Angular, Analog, Sanity Studio, SCSS, and TypeScript.

The public website runs as an Angular single-page app through the Analog Vite builder. All major public content is editable from Sanity Studio so an admin can publish copy, services, fees, FAQs, pathway cards, process steps, consultant profiles, reviews, and images without code changes.

![Sun Unity Immigration homepage](docs/assets/screenshots/public-home.png)

## Stack

- Angular 21 standalone application
- Analog platform and Vite build pipeline
- Sanity Studio 6 CMS
- Sanity Content Lake via `@sanity/client`
- TypeScript, HTML5 templates, and SCSS
- Vitest through `@analogjs/vitest-angular`

## Local Setup

Install dependencies:

```powershell
npm install
```

Create local environment values:

```powershell
Copy-Item .env.example .env.local
```

Use the active Sanity project values:

```dotenv
VITE_SANITY_PROJECT_ID=w1l9g26u
VITE_SANITY_DATASET=production
VITE_SANITY_API_VERSION=2025-08-15

SANITY_STUDIO_PROJECT_ID=w1l9g26u
SANITY_STUDIO_DATASET=production
```

Do not commit `.env.local`; it is intentionally ignored.

## Run Locally

Public website:

```powershell
npm run dev
```

Open:

```text
http://localhost:4200
```

Sanity Studio:

```powershell
npm run studio
```

Open:

```text
http://127.0.0.1:3333
```

Main CMS document:

```text
http://127.0.0.1:3333/structure/siteContent;siteContent-sun-unity
```

The document id is `siteContent-sun-unity` and the slug is `sun-unity`.

## CMS Editing Flow

1. Open Sanity Studio.
2. Go to `Content > Site content > Sun Unity Immigration`.
3. Edit fields such as `Editable UI text`, `Services`, `FAQs`, `Fees`, `Pathways`, or images.
4. Publish the document.
5. Reload the Angular website.

The website reads published content from Sanity with `useCdn: false`, so published edits are reflected without waiting for CDN cache.

![Sanity site content editor](docs/assets/screenshots/sanity-site-content-editor.png)

## Scripts

| Command                      | Purpose                                             |
| ---------------------------- | --------------------------------------------------- |
| `npm run dev`                | Run the Angular/Analog development server           |
| `npm run build`              | Build the production website                        |
| `npm test -- --watch=false`  | Run the Vitest regression suite once                |
| `npm run studio`             | Run Sanity Studio locally                           |
| `npm run sanity:login`       | Authenticate Sanity CLI                             |
| `npm run sanity:allow-local` | Add local website and Studio origins to Sanity CORS |
| `npm run studio:deploy`      | Deploy Sanity Studio                                |

## Documentation

Full technical documentation, architecture diagrams, CMS data flow, workflow diagrams, screenshots, and deployment notes are in:

```text
docs/TECHNICAL_ARCHITECTURE.md
```

## Verification

Run before committing or deploying:

```powershell
npm test -- --watch=false
npm run build
```

Current verified behavior:

- Angular/Analog app builds successfully.
- Sanity Studio opens locally.
- Published Sanity content reads publicly from project `w1l9g26u`, dataset `production`.
- Website renders CMS-backed content with 8 service cards and 6 FAQ entries.
