# PSL Dynamic Dashboard Starter

This project is a deployable starter website for Pakistan Super League (PSL) match results, standings, and quick infographics that refresh automatically every few hours.

## What it does

- Serves a clean dashboard UI with:
  - points table chart
  - standings table
  - recent match summaries
- Refreshes data automatically using a cron schedule (`REFRESH_CRON`, default every 3 hours).
- Supports manual refresh via a button.
- Uses a fallback mock dataset if your live API is not configured.

## Quick start

```bash
npm install
cp .env.example .env
npm start
```

Open `http://localhost:3000`.

## Configure live data source

Edit `.env`:

- `PSL_API_URL`: your live PSL/Cricket data endpoint
- `PSL_API_KEY`: bearer token
- `REFRESH_CRON`: schedule expression (default `0 */3 * * *`)

The backend expects this JSON shape from your API:

```json
{
  "pointsTable": [
    {
      "team": "Multan Sultans",
      "played": 10,
      "won": 7,
      "lost": 2,
      "nr": 1,
      "points": 15,
      "nrr": 1.12
    }
  ],
  "recentMatches": [
    {
      "date": "2026-04-02",
      "homeTeam": "Islamabad United",
      "awayTeam": "Karachi Kings",
      "winner": "Islamabad United",
      "margin": "won by 26 runs",
      "playerOfMatch": "Shadab Khan",
      "homeRuns": 188,
      "awayRuns": 162
    }
  ]
}
```

## Suggested next steps

1. Connect a production cricket API provider.
2. Persist historical match stats in a database (PostgreSQL/Supabase).
3. Add advanced infographics (run-rate trends, top batters/bowlers, win-probability graphics).
4. Deploy to Render/Railway/Fly.io or container hosting.
