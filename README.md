# Express AI Demo

A tiny Express server that simulates AI-style replies using simple keyword rules. Ideal for demos, integration tests, and rapid prototyping without API keys. Single-file, zero external services, starts in seconds.

Quick start:

```bash
npm init -y
npm install express
node demo.js
```

Demo curl examples:

```bash
# Health/demo
curl -s http://localhost:3000/demo

# AI: explain (2-sentence explanation)
curl -s -X POST http://localhost:3000/ai \
  -H "Content-Type: application/json" \
  -d '{"q":"explain event loop"}'

# AI: example (one-line code)
curl -s -X POST http://localhost:3000/ai \
  -H "Content-Type: application/json" \
  -d '{"q":"example of array map"}'

# AI: suggestion (fallback)
curl -s -X POST http://localhost:3000/ai \
  -H "Content-Type: application/json" \
  -d '{"q":"optimize performance"}'
```