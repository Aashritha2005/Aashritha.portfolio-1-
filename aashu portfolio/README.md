# Repalle Aashritha — Portfolio

**Live: https://repalle-aashritha.vercel.app/**

Personal portfolio site: React 18, Vite, Tailwind CSS, Motion for the scroll animations and Lenis for smooth scrolling.

## Run it locally

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to /dist
npm run preview  # serve the production build
```

Requires Node 18+.

## Editing the project cards

The featured projects are one array at the top of `src/components/Projects.tsx`. Each entry is a card: category line, title, description, technology tags, image and repo link. The card counter, the scroll range and the stacking scale all derive from that array's length, so adding or removing an entry needs no other change.
