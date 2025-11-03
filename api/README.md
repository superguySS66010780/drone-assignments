# Drone API (Assignment #1)

Node.js + Express server that proxies to:
- Server1 (Configs): Google Apps Script endpoint
- Server2 (Logs): PocketBase collection endpoint with Bearer token

## Endpoints
- `GET /api/configs/:droneId`
- `GET /api/status/:droneId`
- `GET /api/logs/:droneId`
- `POST /api/logs`

## Run locally
```bash
cp .env.example .env
npm install
npm run dev
```
