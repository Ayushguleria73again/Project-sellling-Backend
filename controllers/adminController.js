const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
  const { password } = req.body;

  try {
    // In this simple app, we have one admin password in .env
    const isMatch = password === process.env.ADMIN_PASSWORD;

    // For better security, we could hash it, but since it's an env var:
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
