# Crystal People Lite

A React + Vite prototype for monthly employee performance check-ins.

## Run locally
1. Install Node.js (LTS).
2. In this folder run `npm install`.
3. Copy `.env.local.example` to `.env.local` and configure optional service keys.
4. Run `npm run dev`.

## Demo accounts
- Manager: `manager@crystal.com` / `manager123`
- Employee: `employee@crystal.com` / `employee123`

The demo login is hardcoded as permitted by the assignment. If Supabase credentials are absent, reviews are saved to browser localStorage so the prototype can be tested immediately. With Supabase configured, reviews are persisted in the `reviews` table.

## Supabase setup
Create a Supabase project, open SQL Editor, and run `supabase/schema.sql`. Copy the project URL and anon/public key into `.env.local`. Never use a Supabase service-role key in a browser app.

## AI feature
The manager can request an AI-generated feedback suggestion based on the selected employee's three ratings and manager notes. Add a Gemini API key as `VITE_GEMINI_API_KEY`. This client-side key is exposed in the browser bundle and is suitable only for a time-limited hiring prototype; production should proxy AI calls through a protected serverless function and apply rate limits.

## Deployment
Push the project to GitHub and import the repository into Vercel. Add the same `VITE_` environment variables in Vercel project settings and redeploy. Build command: `npm run build`; output directory: `dist`.

## AI approach and future improvements
AI is used to turn structured ratings and manager notes into specific, constructive feedback and practical improvement actions. This adds value at the point where a manager writes a review. With more time, I would add three-month trend summaries, comment-score inconsistency checks, secure employee-specific authorization, audit logs, and server-side AI key protection.
