# Black-Bean-is-my-bby — Spotify Preview Demo

This repository contains a scaffold for a premium music preview frontend and a minimal backend to fetch Spotify metadata and preview URLs using the Client Credentials flow. It's intended as a starting point for hosting a static front-end (e.g., Cloudflare Pages) and a separate secure backend (e.g., Render, Vercel Serverless, Heroku) for metadata proxying.

WARNING: This scaffold uses the Spotify Client Credentials flow for metadata/previews and therefore requires you to add your Spotify client id/secret to the server environment. Do NOT commit your real secrets.

What is included
- server/: Express server that caches an app access token and exposes endpoints: /api/search, /api/track/:id, /api/artist/:id
- client/: React + Vite static frontend that offers search, preview playback, and a premium UI shell
- .env.example: placeholders for secrets

Quick start (local)
1. Copy .env.example to .env and fill in values.

2. Install dependencies (root uses simple npm scripts to install both server and client):

```bash
# from repo root
npm run install:all
```

3. Start server and client (in separate terminals):

```bash
# Terminal A - server
npm run start:server

# Terminal B - client (dev)
npm run start:client
```

4. Open http://localhost:5173 (Vite default) for the demo.

Deploying
- Host the client on Cloudflare Pages or Vercel as a static site (build output in /client/dist).
- Host the server on a secure platform (Render, Heroku, Vercel Serverless). Put your SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET into environment variables on the host and set CORS to allow the client origin.

Notes
- Previews are short clips provided by Spotify and may be missing for some tracks (preview_url may be null).
- This scaffold intentionally leaves secrets out of the repository. Use .env or your platform's secret store.

License: MIT
