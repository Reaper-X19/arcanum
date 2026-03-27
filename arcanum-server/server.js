/**
 * Arcanum — Express Server
 * Backend API for RSS aggregation, CVE feeds, and job listings
 */

const express = require('express');
const cors = require('cors');
const feedRoutes = require('./routes/feed');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000', 'http://127.0.0.1:5173'],
  methods: ['GET'],
}));
app.use(express.json());

// Request logging (terminal style)
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    const status = res.statusCode;
    const color = status < 400 ? '\x1b[32m' : '\x1b[31m';
    console.log(
      `${color}[${status}]\x1b[0m ${req.method} ${req.originalUrl} \x1b[90m${duration}ms\x1b[0m`
    );
  });
  next();
});

// API Routes
app.use('/api', feedRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    service: 'ARCANUM-SERVER',
    version: '1.0.0',
    uptime: Math.round(process.uptime()) + 's',
    timestamp: new Date().toISOString(),
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: `[ERR] ENDPOINT NOT FOUND: ${req.originalUrl}`,
    hint: 'Try GET /api/categories for available feeds',
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(`\x1b[31m[FATAL]\x1b[0m ${err.stack}`);
  res.status(500).json({
    error: '[ERR] INTERNAL SERVER FAILURE',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Contact admin',
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
\x1b[32m━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\x1b[0m
\x1b[32m  ARCANUM SERVER v1.0.0\x1b[0m
\x1b[32m━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\x1b[0m
  [OK] API running on port ${PORT}
  [OK] CORS enabled for localhost
  [OK] Feed routes mounted at /api/feed
  [OK] Cache TTL: 15 minutes (RSS), 30 minutes (CVE/Jobs)

  > Endpoints:
    GET /api/health
    GET /api/categories
    GET /api/feed/:category
    GET /api/feed/:category/refresh
    GET /api/cache/stats
\x1b[32m━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\x1b[0m
  `);
});

module.exports = app;
