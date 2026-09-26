# my-portfolio

Personal portfolio of **Anas Khouaja** — software engineer.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4.

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Design variants

The landing page is currently a picker for five complete design directions of
the same portfolio:

| Route | Name | Direction |
| --- | --- | --- |
| `/1` | Signal | Dark technical — hairline grid, mono labels, numbered sections |
| `/2` | Terminal | The portfolio as a live terminal session |
| `/3` | Caravan | Light Silk Road editorial — lapis ink, saffron, route map |
| `/4` | Blueprint | Swiss engineering drawing — exposed grid, index table, red accent |
| `/5` | Aurora | Dark glass under drifting aurora gradients |

All content (profile, projects, skills) lives in `lib/data.ts`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build + typecheck |
| `npm run start` | Serve the production build |
| `npm run lint` | Lint |
