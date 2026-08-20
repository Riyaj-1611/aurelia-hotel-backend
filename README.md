# Aurelia Grand Hotel Wi-Fi API

A small Node.js/Express backend for a fictional hotel Wi-Fi login portal.

## Features

- `GET /` - API status
- `GET /api/health` - health check
- `POST /api/wifi/connect` - validates demo guest details
- No database
- No permanent storage
- CORS enabled

## Run locally

```bash
npm install
npm start
```

The API runs on:

`http://localhost:5000`

## Test

```bash
curl http://localhost:5000/api/health
```

For the connection endpoint:

```bash
curl -X POST http://localhost:5000/api/wifi/connect \
  -H "Content-Type: application/json" \
  -d "{\"guestName\":\"John Doe\",\"roomNumber\":\"204\",\"email\":\"john@example.com\"}"
```

## Render deployment

Create a Render Web Service from this repository.

- Build Command: `npm install`
- Start Command: `npm start`

The server automatically uses Render's `PORT` environment variable.

This is a fictional portfolio simulation. It does not authenticate real Wi-Fi users or store guest information.
