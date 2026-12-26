function notFound(req, res) {
  res.status(404).json({ error: { status: 404, message: 'Page not found' } });
}

module.exports = notFound;
