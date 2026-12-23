const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

exports.validateId = (req, res, next) => {
  if (!/^[1-9]\d*$/.test(req.params.id)) {
    return res.status(400).json({ error: 'ID must be a positive integer' });
  }
  next();
};

// Every required field must be a non-empty string
const requireFields = (fields) => (req, res, next) => {
  const body = req.body || {}; // body is undefined if no JSON was sent
  const invalid = fields.filter(
    (field) => typeof body[field] !== 'string' || body[field].trim() === ''
  );

  if (invalid.length > 0) {
    return res.status(400).json({ error: 'Missing or invalid fields', fields: invalid });
  }
  if (fields.includes('email') && !EMAIL_REGEX.test(body.email.trim())) {
    return res.status(400).json({ error: 'Invalid email format' });
  }
  next();
};

exports.validateProfile = requireFields(['name', 'email', 'title', 'biography']);
exports.validateSkill = requireFields(['name', 'level']);
