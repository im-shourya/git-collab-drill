# Campus Event Hub

A small real project for the club to practise on: a web page, an API and a database.

## Run it

Needs [Node.js](https://nodejs.org) 24 or newer. Nothing to install with npm.

```bash
cd app
node backend/server.js          # open http://localhost:3000
node --test backend/server.test.js
```

## Folders

| Folder | What is in it |
|--------|---------------|
| `frontend/` | HTML, CSS and browser JavaScript |
| `backend/` | the API server and its test |
| `database/` | `schema.sql` and sample data (`events.db` is created on first run and ignored by Git) |

## API

| Method | Path | Body | Returns |
|--------|------|------|---------|
| GET | `/api/events` | | list of `{ id, title, date, venue }` |
| POST | `/api/events` | `{ "title", "date": "YYYY-MM-DD", "venue" }` | `201` with the new event, or `400` with `{ error }` |

Changed `schema.sql`? Delete `database/events.db` and restart.

## Pick something to work on

1. Choose an open issue on GitHub and comment that you are taking it.
2. Sync your fork, then `git switch -c add/<you>-<short-name>`.
3. Make the change, run the test, open a PR with `Closes #<issue number>`.
