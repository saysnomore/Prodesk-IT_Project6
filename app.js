const express = require('express');
const cors = require('cors');
const waitlistRoutes = require('./routes/waitlist.routes');
const { notFoundHandler, jsonErrorHandler, generalErrorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());
app.use(jsonErrorHandler);

app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    data: { status: 'ok' },
    message: 'Service is healthy'
  });
});

app.use('/api/waitlist', waitlistRoutes);

app.use(notFoundHandler);
app.use(generalErrorHandler);

module.exports = app;
