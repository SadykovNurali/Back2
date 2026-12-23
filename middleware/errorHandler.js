// Unknown routes
exports.notFound = (req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
};

// Centralized error handler: Express recognizes it by its 4 arguments
exports.errorHandler = (err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Malformed JSON in request body' });
  }
  const status = err.status || 500;
  if (status >= 500) console.error(err.stack);
  res.status(status).json({ error: status >= 500 ? 'Internal Server Error' : err.message });
};
