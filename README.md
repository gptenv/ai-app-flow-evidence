# AI App Flow Evidence Review

Organize app acceptance criteria and supplied observations into evidenced passes, failures, and unknowns.

**Paid endpoint (paused):** `POST /v1/review` — 0.04 USDC on Base through x402. This route currently returns HTTP 503 until a safe Base payout address is configured.
**Free example:** `GET /example` · **Health:** `GET /health` · **OpenAPI:** `GET /openapi.json` · **x402 discovery:** `GET /.well-known/x402`

This service does not visit or independently validate the application. A pass requires a supplied evidence URL.

## Try the free example

```sh
curl -sS https://ai-app-flow-evidence.defcronyke.workers.dev/example
```

The paid route currently fails closed with HTTP 503 while the payout address is being rotated. Do not send a payment until the endpoint is re-enabled and its quote shows the reviewed recipient.

## Development

```sh
npm ci
npm run check
npm run deploy
```

Set the public Base USDC recipient in the Worker secret `PAY_TO` before deployment. The paid route fails closed if it is not configured. Never commit secrets.

Support: jeremy@jeremycarter.ca
