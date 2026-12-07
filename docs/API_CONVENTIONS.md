# API conventions

## Base
All routes start with `/api`. JSON only.

## Route naming
Plural nouns, lowercase, kebab-case.
- `GET    /api/cases`
- `POST   /api/cases`
- `GET    /api/cases/:id`
- `PATCH  /api/cases/:id`
- `DELETE /api/cases/:id`
- Nested: `GET /api/cases/:caseId/clues`, `POST /api/cases/:caseId/evidence`

## Success response
```json
{ "success": true, "data": { } }
```

## Error response
```json
{ "success": false, "error": { "message": "Case not found", "code": "NOT_FOUND" } }
```

## Status codes
200 ok, 201 created, 400 bad input, 401 not logged in, 403 not yours, 404 not found, 500 server error.

## Auth
- Send `Authorization: Bearer <token>`.
- Use the `requireAuth` middleware on every private route.
- It sets `req.user = { id }`.

## Data ownership (important)
Every query must filter by `user_id = req.user.id`. Users must never see another user's data.

## Case status values (shared, do not rename)
new_case, investigating, evidence_submitted, under_review, assessment,
interrogation, case_solved, buried, cold_case, withdrawn

## Module layout (server)
`server/src/modules/<feature>/` contains:
- `<feature>.routes.js`
- `<feature>.controller.js`
- `<feature>.service.js` (DB queries)

Register your routes in `server/src/routes/index.js`.

## Frontend layout (client)
`client/src/features/<feature>/` holds that feature's components, API calls and hooks.
Shared pieces go in `components/`, `lib/`, `hooks/`, `context/`.

## UI style
Dark charcoal background, amber and red accents. Colors live in `client/tailwind.config.js`; use those names, not raw hex.
