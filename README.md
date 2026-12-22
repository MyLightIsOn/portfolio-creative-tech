# portfolio-creative-tech

A portfolio home page where a year of GitHub contributions is drawn as a skyline.

## Run it

```bash
npm install
npm run dev
```

Without a token, development shows sample data. For real data, add a read-only
GitHub token to `.env.local` (and to the host's environment settings):

```
GH_TOKEN_PERSONAL=
```

The page reads that account's contribution graph for the last year on the server
and refreshes it hourly. Only the daily counts are public on the page.

## Edit

- `src/lib/projects.ts` – showcased projects. `paper` and `capstone` entries have no repos and link out via `links`
- `src/lib/site.ts` – name, role and links

## Check

```bash
npm test
npm run typecheck
npm run build
```
