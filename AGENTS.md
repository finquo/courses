# Finquo Junior recorded-course landing page

Two static pages: `/` (landing) and `/policies`. No backend. Enrol buttons redirect to `https://APP_DOMAIN/payment?courses=["l1","l2"]&country=IN` (`paymentLink` in `src/lib/pricing.ts`); the app handles payment. WhatsApp is only for questions.

## Rules

1. **Never touch anything stack-related without permission.** That covers libraries, packages and versions, build tools, config and hosting. Ask first, even if the change looks obviously better.
2. **Don't try to be clever.** The user knows web development and the current TypeScript ecosystem better than any agent, and knows which library or stack suits each new problem. Follow their choice.
3. **Ask when in doubt.** Questions and doubts are welcome; don't guess.
4. **When the user shares a coding tip, record it under "Tips from the user"** in the same session, without being asked.

## Tips from the user

- Don't hardcode deployment URLs; use platform variables such as `VERCEL_PROJECT_PRODUCTION_URL`.
- Decl# Finquo Junior recorded-course landing page

Two static pages: `/` (landing) and `/policies`. No backend. Enrol buttons redirect to `https://APP_DOMAIN/payment?courses=["l1","l2"]&country=IN` (`paymentLink` in `src/lib/pricing.ts`); the app handles payment. WhatsApp is only for questions.

## Rules

1. **Never touch anything stack-related without permission.** That covers libraries, packages and versions, build tools, config and hosting. Ask first, even if the change looks obviously better.
2. **Don't try to be clever.** The user knows web development and the current TypeScript ecosystem better than any agent, and knows which library or stack suits each new problem. Follow their choice.
3. **Ask when in doubt.** Questions and doubts are welcome; don't guess.
4. **When the user shares a coding tip, record it under "Tips from the user"** in the same session, without being asked.

## Tips from the user

- Don't hardcode deployment URLs; use platform variables such as `VERCEL_PROJECT_PRODUCTION_URL`.
- Declare environment variables in `.env.schema` using varlock's format. Learn the format from its docs before writing it.
- Read env vars as `process.env.*` (typed by `varlock codegen`), not `ENV` from `varlock/env`.
- Group assets in folders by what they are, and let the folder name replace filename prefixes.
- When adding a replacement asset (such as a new favicon), keep the old file.
- Prefer JSONC for config files where possible, but first confirm the tool or provider that reads the file supports it.

## Stack

React + vinext (Next.js API on Vite), TypeScript, Bun, Biome, varlock. Hosted on Vercel.
This is not a stock Next.js app: `next build` is not used.

## Commands

| Task      | Command                                     |
| --------- | ------------------------------------------- |
| Install   | `bun install`                               |
| Dev       | `bun run dev`                               |
| Build     | `bun run build`                             |
| Typecheck | `bunx varlock codegen && bunx tsc --noEmit` |
| Lint      | `bunx biome check app src scripts`          |

- `env.d.ts` is generated and gitignored, so run `varlock codegen` before `tsc` on a fresh clone.
- Biome already reports `useValidAnchor` errors on the smooth-scroll links, plus CSS specificity warnings. Checking `.` also picks up `demo/` and SVGs in `public/`.
- `biome check --write app` reformats whole files, including ones you didn't edit. Check `git status` after.

## Layout

- `src/lib/constants.ts`: courses, testimonials, screenshots and the WhatsApp number. Edit content here first.
- `src/lib/pricing.ts`: price quotes, discount copy and `paymentLink`. `pricing-schema.ts`: zod schema, imported by the script only (types excepted). `course-ids.ts`: `COURSE_IDS`, read from `LEVEL_1_ID` to `LEVEL_3_ID`; never type an id as a literal.
- `scripts/fetch-pricing.ts`: build-time download of prices into `src/data.json` (gitignored).
- `app/_components/landing-page.tsx`: all landing sections and interactions (client component).
- `app/_components/icons-sprite.tsx`: logo and icon `<symbol>`s, used through `<Icon id="i-..." />`.
- `src/` holds shared code and is imported as `@/...` (`@/*` maps to `src/*`); don't use relative paths into it.
- `app/globals.css`: plain CSS copied from the design, with class names such as `.hero` and `.btn`. Not Tailwind utilities.
- `app/page.tsx`: course JSON-LD. `app/layout.tsx`: metadata, fonts, favicon, share image.
- `demo/`: local, self-ignored copy of the **first** design. Out of date; don't copy from it.

Prices and bundle discounts come from the app; never type them into JSX. The â‚¹29,000 live programme price is still typed in `landing-page.tsx`.

## Pricing data

- `bun run dev` and `bun run build` first run `bun run prices`. If `src/data.json` exists it is validated and used, so prices can be edited by hand until the server is ready; delete it to fetch again. Otherwise it POSTs `https://APP_DOMAIN/api/openapi/course/data` with `{ ids: [...] }` (from `COURSE_IDS`). If it is unreachable or fails the schema, the command fails; this is deliberate.
- Run `bun run prices` before `tsc` on a fresh clone.
- The highest discount tier with `count` <= courses selected applies, including `count: 1`.
- The page shows India (`IN`, ISO 3166-1 alpha-2) pricing only. `allowCoupons` is validated but unused here.
- The fetch sends every course id in the JSON body as `ids`.
- For a local mock, set `APP_DOMAIN=localhost:<port>` (plain http is used for localhost).

## Deploy

- `vercel.json` serves `dist/client` as static files. vinext writes prerendered HTML to `dist/server/prerendered-routes`, so `scripts/export-static.mjs` copies it across. Without that step `/` returns **404 NOT_FOUND**.
- A new route needs no script change, but anything needing SSR or an API route won't work with this setup.

## Environment

- Declare variables in `.env.schema` (varlock format, https://varlock.dev) and read them with `import { ENV } from "varlock/env"`.
- `VERCEL_PROJECT_PRODUCTION_URL` has no `https://`; the code adds it. Vercel must have "Automatically expose System Environment Variables" on, or share images point to `localhost:5173`.
- `@varlock/vite-integration` needs `varlock` 1.26+.

## Images

- Grouped by folder, with no filename prefixes: `public/photos` (AI-generated family photos), `mentors`, `reviews`, `screens/{desktop,mobile}`, `screens/unused`.
- `public/favicon.png` is the favicon in use; `public/banner-blobs.png` (1200Ã—630) is the share image. Keep the older files unless asked to remove them.

## Open questions for the business

The page follows the design on these; don't change them without an answer.

- Policies say the price is the same in every country; confirm that still holds with per-country amounts.
- "1,200+ families" here, "190+" on finquo.ai.
- "2 years of access" here, "Lifetime access" in the course app.
- "5 to 6 videos per module" here; Level 1 has 6 or 7.
- The lead review's credit (parent or student) and photo consent are unconfirmed.
- Still missing: parent report and certificate screenshots (preview slots with `/#slots`), and Level 2 and 3 lesson titles.

## Working notes

- Commit or push only when asked.
- On Windows, PowerShell 5.1 writes a UTF-8 BOM. It has broken the build via `package.json` and made `^` line matches in `sed` fail. Use the editor tools or Bash to write files.
