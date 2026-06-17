# Sun Unity Sanity Studio

This project uses one editable `siteContent` document for the public website.

## Setup

1. Create or choose a Sanity project and dataset.
2. Copy `.env.example` to `.env.local`.
3. Replace `abc123` with the real Sanity project id.
4. Run `npm run sanity:login` if the CLI is not logged in.
5. Run `npm run sanity:allow-local` to allow the local Studio and website origins.
6. Run `npm run studio` and create a `Site content` document with slug `sun-unity`.

The public Analog app reads `VITE_SANITY_PROJECT_ID`, `VITE_SANITY_DATASET`, and `VITE_SANITY_API_VERSION`. The Studio reads `SANITY_STUDIO_PROJECT_ID` and `SANITY_STUDIO_DATASET`.
The `npm run studio` and `npm run sanity:allow-local` scripts load `.env.local` automatically.

If Sanity is not configured yet, the website keeps using its built-in fallback content.

If Studio shows "Connect this studio to your project", it is still using a placeholder or the local host has not been added to the Sanity project. Add the development host from that screen, or run `npm run sanity:allow-local` after setting the real project id.
