function validate(check, isPatch = false) {
  return (req, res, next) => {
    const errors = check(req.body, isPatch);
    if (errors.length > 0) {
      return res
        .status(400)
        .json({ error: { status: 400, message: 'Validation failed', details: errors } });
    }
    next();
  };
}

module.exports = validate;
