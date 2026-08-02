# Game Waitlist CRUD API

Ticket: ENG-96576. A Node.js/Express REST API for managing a digital game waitlist, replacing paper/Excel tracking. In-memory data store, standardized JSON responses, route-parameter-based CRUD, input validation, XSS sanitization, and centralized error handling.

## Repo file structure

Push these files/folders to your GitHub repo (keep `node_modules` out — it's in `.gitignore`):

```
game-waitlist-api/
├── server.js
├── package.json
├── .eslintrc.json
├── .gitignore
├── .env.example
├── README.md
└── src/
    ├── app.js
    ├── routes/
    │   └── waitlist.routes.js
    ├── controllers/
    │   └── waitlist.controller.js
    ├── models/
    │   └── waitlist.model.js
    ├── middleware/
    │   ├── validate.js
    │   └── errorHandler.js
    └── utils/
        └── sanitize.js
```

## Run locally in VS Code

1. Install [Node.js](https://nodejs.org/) version 18 or higher. Verify with:
   ```
   node -v
   ```
2. Open the project folder in VS Code (`File > Open Folder`).
3. Open a terminal in VS Code (`Terminal > New Terminal`).
4. Install dependencies:
   ```
   npm install
   ```
5. (Optional) Copy `.env.example` to `.env` if you want to set a custom port:
   ```
   cp .env.example .env
   ```
6. Start the server:
   ```
   npm start
   ```
   or, for auto-restart on file changes during development:
   ```
   npm run dev
   ```
7. The API will be running at `http://localhost:3000`.
8. Test it in your browser or with curl:
   ```
   curl http://localhost:3000/health
   ```
9. Run the linter to confirm zero warnings:
   ```
   npm run lint
   ```

## API Reference

Base URL: `http://localhost:3000/api/waitlist`

All responses follow this shape:
```json
{
  "success": true,
  "data": {},
  "message": "..."
}
```

### GET /api/waitlist
List all waitlist entries. Optional query param `?status=waiting|called|seated|cancelled`.
Returns `"message": "No data found"` with `"data": []` when the list is empty.

### GET /api/waitlist/:id
Get a single entry by its `id` route parameter. Returns 404 if not found or 400 if `id` isn't a valid UUID.

### POST /api/waitlist
Create a new entry. Body:
```json
{
  "gameName": "Pinball Arena",
  "playerName": "Amit Sharma",
  "partySize": 3,
  "contactPhone": "555-1234"
}
```
`gameName`, `playerName`, and `partySize` are required. Returns 400 with field-level `errors` on invalid input.

### PUT /api/waitlist/:id
Update an existing entry by `id`. Accepts any subset of `gameName`, `playerName`, `partySize`, `contactPhone`, `status`.

### DELETE /api/waitlist/:id
Remove an entry by `id`.

### GET /health
Basic health check endpoint.

## Edge cases handled

- **Empty results**: returns an explicit "No data found" message instead of an empty/blank payload.
- **Malformed JSON body**: caught and returned as a 400 with a clear message instead of crashing the server.
- **Invalid/missing fields**: rejected with a 400 and a per-field `errors` object.
- **Invalid route parameter**: a non-UUID `id` in the URL returns 400 before hitting the data layer.
- **Unknown routes**: return a standardized 404 JSON payload instead of an HTML error page.
- **Server errors**: caught by a centralized error handler so the process doesn't crash.

## Security

- All string input fields are sanitized (HTML-escaped, `javascript:` and inline event handlers stripped) before being stored, to mitigate XSS.
- No API keys, secrets, or PII are hardcoded — see `.env.example` for configurable values.

## Notes on data persistence

This implementation uses an in-memory array as the data store to keep the deliverable self-contained and dependency-free, per the "core logic first" instruction in the ticket. Data resets when the server restarts. Swapping in a real database (e.g., PostgreSQL, MongoDB) only requires changing `src/models/waitlist.model.js` — the routes, controllers, and validation layers are already decoupled from storage.

## Note on NFRs not applicable to this deliverable

The TRD's Non-Functional Requirements mention Lighthouse accessibility scores and a monochromatic design system. Those apply to a frontend UI. This ticket's tech stack is scoped to the Express REST API only, so there is no frontend here to score. If a UI is built on top of this API later, those a11y/design requirements should be applied there.
