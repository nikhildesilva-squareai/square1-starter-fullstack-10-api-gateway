const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { rateLimit } = require('./middleware/rateLimit');
const { authenticate } = require('./middleware/auth');
const { proxyRequest } = require('./proxy');

const app = express();
const PORT = process.env.PORT || 3000;

// TODO: Configure global middleware
app.use(cors());
app.use(helmet());
app.use(express.json());

// TODO: Apply rate limiting middleware
// TODO: Apply authentication middleware to protected routes
// TODO: Set up proxy routing to downstream services

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// TODO: Add proxy routes for /api/users/* and /api/orders/*

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`API Gateway listening on port ${PORT}`);
  });
}

module.exports = { app };
