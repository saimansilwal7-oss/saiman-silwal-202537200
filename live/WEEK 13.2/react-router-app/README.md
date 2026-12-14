# Week 13.2 — React Router Course Hub

## Run locally
1. Install Node.js 18 or later.
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL printed by Vite.
5. Run `npm run build` to create the production build in `dist/`.

## Routes
- `/` — home page
- `/courses` — course catalog
- `/courses/:courseId` — dynamic course detail route using `useParams`
- `/about` — project explanation
- `*` — not-found page

HashRouter is used so static hosting such as GitHub Pages can handle client-side navigation without server rewrite configuration.