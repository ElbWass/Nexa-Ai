function errorHandler(err, req, res, next) {
  console.error(err.message);

  if (err.status) {
    return res.status(err.status).json({ error: err.message });
  }

  if (err.code === 'insufficient_quota') {
    return res.status(429).json({ error: 'OpenAI quota exceeded. Please check your API key.' });
  }

  res.status(500).json({ error: 'An unexpected error occurred. Please try again.' });
}

module.exports = { errorHandler };
