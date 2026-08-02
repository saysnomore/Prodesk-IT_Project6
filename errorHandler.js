function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    data: null,
    message: `Route ${req.method} ${req.originalUrl} not found`
  });
}

function jsonErrorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      data: null,
      message: 'Malformed JSON payload. Please check your request body.'
    });
  }
  next(err);
}

function generalErrorHandler(err, req, res, next) {
  console.error('[Error]', err.message);
  res.status(err.status || 500).json({
    success: false,
    data: null,
    message: err.message || 'Internal server error'
  });
}

module.exports = { notFoundHandler, jsonErrorHandler, generalErrorHandler };
