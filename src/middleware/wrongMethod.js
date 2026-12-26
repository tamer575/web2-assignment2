function wrongMethod(allowed) {
  return (req, res) => {
    res
      .status(405)
      .set('Allow', allowed)
      .json({ error: { status: 405, message: `Method ${req.method} not allowed` } });
  };
}

module.exports = wrongMethod;
