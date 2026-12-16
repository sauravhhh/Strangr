# Strangr

Anonymous stranger text chat. No sign-up, no message storage.

- Crowd room (up to 10), 1:1, and my-country rooms
- Language + up to 3 vibe tags for matching
- Temporary nickname + generated pixel-creature avatar
- Country flag from Cloudflare `request.cf.country`
- Typing indicator, tap a member to mute/block locally, Next / Leave

## Tech

Single Cloudflare Worker (`worker.js`) serving the page and a `/ws`
WebSocket endpoint backed by one Durable Object (`Rooms`) holding
rooms and connections in memory. Messages are relayed live and never stored.

Deploy: upload `worker.js` as Worker `strangr` with a Durable Object
binding `ROOMS` -> class `Rooms` and a `v1` migration
(`new_sqlite_classes = ["Rooms"]`, works on the Workers Free plan).
