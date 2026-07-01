# Microservices API Gateway — Square 1 AI starter

**Part of [Square 1 AI](https://square1-tutor.vercel.app) · Full Stack Development · Project 10.**

🛠️ **Full-stack project.** This repo provides the project scaffold, function stubs, and contract tests. Read the full brief on Square 1 for guidance.

MIT licensed — fork it, build on it, put it in your portfolio.

---

# P10 — Microservices API Gateway

Build a production-grade API gateway with Redis-based rate limiting, JWT edge authentication, and dynamic service proxy routing.

## Getting Started

```bash
npm install
cp .env.example .env   # fill in your config
docker-compose up -d    # start Redis + example services
npm run dev             # http://localhost:3000
npm test                # run contract tests
```

## Project Structure

```
gateway/
  src/
    index.js            # Express gateway entry point
    proxy.js            # Service routing / proxy logic
    middleware/
      rateLimit.js      # Redis-based rate limiter
      auth.js           # JWT edge authentication
docker-compose.yml      # Gateway + Redis + example services
tests/
  gateway.test.js       # Contract tests
```
