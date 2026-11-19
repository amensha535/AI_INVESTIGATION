# AI Mystery Room

A fictional, AI-generated investigation game. Cases are created by the Express server, validated before they are saved, and served without their private solution until an accusation is submitted.

## Requirements

- Node.js 20+
- MongoDB (local or hosted)
- Gemini API key for live case generation

## Setup

1. Use the root `.env.example` as a reference. Set server values in `server/.env`: `MONGODB_URI`, `GEMINI_API_KEY`, `SESSION_SECRET`, and optionally `GEMINI_MODEL`. Set only `VITE_API_BASE_URL` in `client/.env` to the API's `/api/v1` URL.
2. From this directory run `npm install`.
3. Run `npm run dev`. The frontend is at `http://localhost:5173`, and the API is at `http://localhost:5001`.

The server intentionally fails fast when its required configuration is missing. The example MongoDB URI assumes a local MongoDB service is installed and running; otherwise, set `MONGODB_URI` to a reachable hosted database. No fake provider response is used in normal operation. Text evidence works without any media provider.

## Commands

- `npm run dev` — start client and server. Restart the server manually after backend code changes.
- `npm run build` — create the production frontend build.
- `npm test` — run client API-service tests and server validation, privacy, and verdict tests.
- `npm start` — start the API server.

## Deployment

Build the client with `npm run build`; serve `client/dist` from a static host and deploy the server separately. Set `VITE_API_BASE_URL` for the frontend build, set production secrets in the server environment, configure `CLIENT_URL` to the exact frontend origin, enable HTTPS, and use a MongoDB deployment with network access limited to the server. Production cookies are secure and cross-site state-changing requests are checked against the configured origin. Do not commit `.env` files.

## Privacy and fictional content

All people, messages, and records shown in a case are fictional. Cases are scoped to an anonymous HttpOnly session cookie. A case's canonical culprit and solution are kept in a separate collection and never included in public case or evidence responses. The backend compares the final accusation against the saved solution.
