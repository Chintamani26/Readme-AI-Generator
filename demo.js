// demo.js (patched)
// Minimal Express API moved under /api to avoid root/frontend collisions.
// Adds request logging and a small health route.

const express = require('express');

const app = express();
// Small body limit to avoid huge payloads
app.use(express.json({ limit: '10kb' }));

// Simple request logging for debugging
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

const PORT = process.env.PORT || 3100; // use 3100 to avoid port collisions

app.get('/api/demo', (req, res) => {
  res.json({
    message: 'Welcome to Express AI Demo!',
    example: {
      method: 'POST',
      path: '/api/ai',
      payload: { q: 'explain REST vs RPC' },
    },
  });
});

function simulateAI(qRaw) {
  const q = String(qRaw || '').trim();
  const text = q.toLowerCase();

  if (!q) {
    return {
      type: 'suggestion',
      reply: 'Try: "explain closures" or "example of fetch" to see different responses.',
    };
  }

  if (text.includes('explain')) {
    const topic = q.replace(/explain/ig, '').trim() || 'the topic';
    return {
      type: 'explain',
      reply: `Here’s a concise explanation: ${topic} is easiest to understand by breaking it into inputs, processing, and outputs. Validate each step with a minimal test to confirm behavior.`,
    };
  }

  if (text.includes('example')) {
    return {
      type: 'example',
      reply: "const result = [1,2,3].map(n => n * 2).join(',');",
    };
  }

  return {
    type: 'suggestion',
    reply: 'Narrow the goal, list constraints, and choose one small action you can verify in under 5 minutes.',
  };
}

app.post('/api/ai', (req, res) => {
  try {
    const { q } = req.body || {};
    const result = simulateAI(q);
    res.json({ q, ...result });
  } catch (err) {
    console.error('POST /api/ai error:', err && err.stack ? err.stack : err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// Lightweight health check for orchestrators
app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`Demo server running at http://localhost:${PORT}`);
});
