// demo.js
// Minimal Express server with two routes:
// - GET /demo -> JSON with message and example
// - POST /ai  -> Simulated "AI":
//    * if q contains "explain" -> 2-sentence explanation
//    * if q contains "example" -> one-line code example
//    * else -> one-line suggestion
//
// Run:
//   npm init -y
//   npm install express
//   node demo.js
//
// Test examples included in README.

const express = require('express');

const app = express();
// Small body limit to avoid huge payloads
app.use(express.json({ limit: '10kb' }));

const PORT = process.env.PORT || 3000;

app.get('/demo', (req, res) => {
  res.json({
    message: 'Welcome to Express AI Demo!',
    example: {
      method: 'POST',
      path: '/ai',
      payload: { q: 'explain REST vs RPC' }
    }
  });
});

function simulateAI(qRaw) {
  const q = String(qRaw || '').trim();
  const text = q.toLowerCase();

  if (!q) {
    return {
      type: 'suggestion',
      reply: 'Try: "explain closures" or "example of fetch" to see different responses.'
    };
  }

  if (text.includes('explain')) {
    // 2-sentence explanation
    const topic = q.replace(/explain/ig, '').trim() || 'the topic';
    return {
      type: 'explain',
      reply: `Here’s a concise explanation: ${topic} is easiest to understand by breaking it into inputs, processing, and outputs. Validate each step with a minimal test to confirm behavior.`
    };
  }

  if (text.includes('example')) {
    // One-line code example (valid JavaScript)
    return {
      type: 'example',
      reply: "const result = [1,2,3].map(n => n * 2).join(',');"
    };
  }

  // One-line suggestion
  return {
    type: 'suggestion',
    reply: 'Narrow the goal, list constraints, and choose one small action you can verify in under 5 minutes.'
  };
}

app.post('/ai', (req, res) => {
  try {
    const { q } = req.body || {};
    const result = simulateAI(q);
    res.json({ q, ...result });
  } catch (err) {
    res.status(400).json({ error: 'Invalid request body.' });
  }
});

app.listen(PORT, () => {
  console.log(`Demo server running at http://localhost:${PORT}`);
});