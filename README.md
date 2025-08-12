# Property Insights (Mock)

A colourful Next.js app that runs with mock real estate data. No keys required.

## Quick start
1. Upload the contents of this folder to a new GitHub repository.
2. In Vercel, import the repo.
3. Framework Preset: Next.js.
4. Add environment variable: `MOCK_DATA = true` for Production and Preview.
5. Deploy. Share the public URL.

## Local development (optional)
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000 and search for Bondi, Manly, or "12 Example St".

## Switching to CoreLogic later
Set `MOCK_DATA=false` and add your credentials in `.env.local`. Update the endpoints in `src/app/api/corelogic/route.ts` to the ones your licence includes.
