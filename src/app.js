const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const companyRoutes = require('./routes/companyRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.static('public')); // Serve the dashboard UI

// Routes
app.use('/api/companies', companyRoutes);

// Health Check / Documentation
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the Jackson AI Company Research Agent API!',
    documentation: {
      endpoints: [
        { method: 'GET', path: '/api/companies', description: 'List all companies with AI insights' },
        { method: 'GET', path: '/api/companies/:id', description: 'Get full company detail and trigger AI analysis if needed' }
      ]
    }
  });
});

module.exports = app;
