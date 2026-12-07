# JobCrypt Detectives

Every job is a case. Crack it or bury it.

Job application tracker + placement prep, with a detective and cemetery theme.

## Stack
React + TypeScript + Tailwind (client) | Node + Express (server) | PostgreSQL | JWT auth | Cloudinary | Recharts

## Setup
1. Install Node 18+ and PostgreSQL.
2. Create a database: `createdb jobcrypt`
3. Copy env files:
   - `cp server/.env.example server/.env`
   - `cp client/.env.example client/.env`
4. Edit `server/.env` with your DB details and a JWT secret.
5. `npm run install:all`
6. `npm run db:migrate`
7. `npm run dev`
   - Client: http://localhost:5173
   - Server: http://localhost:5000/api/health

## Team
- Rex: tracking side
- Serein: prep side

## Git
- `main`: stable, final deploy only
- `develop`: merged and tested work
- Feature branches: `feature/<owner>-<feature>`, merged into `develop` by pull request
- Pull `develop` into your branch every morning

## Rules
- Do not change the `cases` table or shared components without telling the other person.
- Read `docs/API_CONVENTIONS.md` before writing any route.
