# Architecture

Current: Cloudflare Worker receives authenticated Telegram updates and responds to start/help. Standalone engine helpers and initial D1 schema are not wired to the worker.

Target: tenant-scoped webhook routing, D1 configuration, durable inbox and outbox, queue consumers with bounded retries, per-route delivery deduplication, private R2 with authorization, Mini App with verified Telegram initData, scoped plugin API and owner-only emergency stop. Each boundary needs integration tests. Never bypass protected content. Document quotas and operational costs before release.
