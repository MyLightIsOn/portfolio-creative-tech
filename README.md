# portfolio-creative-tech

A portfolio home page where every commit is a star.

## Run it

```bash
npm install
npm run dev
```

Without tokens, development shows sample stars. For real data, add read-only
GitHub tokens to `.env.local` (and to the host's environment settings):

```
GH_TOKEN_PERSONAL=
GH_TOKEN_HCI=
```

The page reads commit history on the server and refreshes it hourly. Repo names,
languages, commit totals and commit times are public on the page.

## Edit

- `src/lib/projects.ts` – showcased projects. `kind: "github"` entries list their repos and become stars; `paper` and `capstone` entries have no repos and link out via `links`
- `src/lib/site.ts` – name, role and links

## Check

```bash
npm test
npm run typecheck
npm run build
```
