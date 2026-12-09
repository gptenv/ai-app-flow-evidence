# AI App Flow Evidence Review

Organize app acceptance criteria and supplied observations into evidenced passes, failures, and unknowns.

**Paid endpoint:** `POST /v1/review` — 0.04 USDC on Base through x402.
**Free example:** `GET /example` · **Health:** `GET /health` · **OpenAPI:** `GET /openapi.json` · **x402 discovery:** `GET /.well-known/x402`

This service does not visit or independently validate the application. A pass requires a supplied evidence URL.

## Try the free example

```sh
curl -sS https://ai-app-flow-evidence.defcronyke.workers.dev/example
```

An unsigned request to the paid route returns the x402 quote without charging. Use a funded wallet only after reviewing the amount, network and recipient shown in the response.

## Development

```sh
npm ci
npm run check
npm run deploy
```

Set the public Base USDC recipient in the Worker secret `PAY_TO` before deployment. The paid route fails closed if it is not configured. Never commit secrets.

Support: jeremy@jeremycarter.ca
