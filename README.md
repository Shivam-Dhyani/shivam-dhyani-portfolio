# Shivam Dhyani

My frontend portfolio brings together six engineering case studies, interactive project demos, writing and mentoring.

## Run locally

Use Node.js 22.2 or later with Bash. There are no package dependencies.

- `npm start` builds the site and serves it at http://127.0.0.1:3000.
- `npm test` checks the local assets, both resume links and the legacy PDF redirect.
- `npm run build` creates a standalone worker in `dist/server/index.js` with a Fetch API handler.

## Source

- `web/index.html` contains the page, featured posts and Google Drive resume links.
- `web/work.js` contains the company tabs, project details and demos.
- `web/main.js` handles navigation, testimonials and interactive sections.
- `web/styles.css` holds the visual themes, responsive layouts and motion settings.
- `worker/handler.mjs` serves assets, redirects older resume links and refreshes mentoring data when available.

The resume is hosted on Google Drive. Upload a new version of the same file to keep the existing URL. Font licenses are in `web/assets/fonts/`.
