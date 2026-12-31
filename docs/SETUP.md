# Developer preview

Install Node.js 22, run `npm install` and `npm test`. Configure Cloudflare with `npx wrangler login`, `npx wrangler secret put BOT_TOKEN`, and `npx wrangler secret put WEBHOOK_SECRET` (random 32+ characters). Deploy with `npm run deploy`. Register the deployed /telegram URL with Telegram setWebhook using the same secret_token. Never commit secrets. Only /start, /help and /healthz are implemented. No durable deduplication, tenant isolation or production readiness yet.
