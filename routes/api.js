const express = require('express');
const router = express.Router();

// Sample API routes
router.get('/users', (req, res) => {
  res.json({
    message: 'Users endpoint',
    data: [
      { id: 1, name: 'John Doe', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
    ]
  });
});

router.get('/status', (req, res) => {
  res.json({
    status: 'API is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

router.post('/echo', (req, res) => {
  res.json({
    message: 'Echo response',
    data: req.body,
    timestamp: new Date().toISOString()
  });
});

module.exports = router;