# Ammar Altanany

React + TypeScript portfolio built with Vite. GSAP ScrollTrigger animates section entrances and the hero artwork. Framer Motion animates the skills accordion and benchmark chart.

## Development

Use Node.js 24 or newer. Run `npm ci` and `npm run dev`. Open the URL printed by Vite. Run `npm run build` for type checking and production output, then `npm run preview` to review it.

## Cloudflare

For Pages connect main, set the build command to `npm run build` and the output directory to `dist`. For Workers static assets run `npm run build` before `npx wrangler deploy`. The Wrangler configuration serves dist.

The public directory holds the portrait and downloadable CV. To regenerate the CV install ReportLab and run `python cv.py` from the repository root. Commit the resulting PDF.
