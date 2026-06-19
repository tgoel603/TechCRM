 const db = require('../../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Admin login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Email check
    const [rows] = await db.query(
      'SELECT * FROM users WHERE email = ? AND role = "admin"', 
      [email]
    );

    if (rows.length === 0)
      return res.status(401).json({ error: 'Admin nahi mila' });

    const admin = rows[0];

    // Password check
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch)
      return res.status(401).json({ error: 'Password galat hai' });

    // Token banao
    const token = jwt.sign(
      { id: admin.id, role: admin.role, name: admin.name },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Admin register (setup ke liye)
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Email already exists?
    const [existing] = await db.query(
      'SELECT id FROM users WHERE email = ?', 
      [email]
    );
    if (existing.length > 0)
      return res.status(400).json({ error: 'Email already registered hai' });

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, "admin")',
      [name, email, hashedPassword]
    );

    res.status(201).json({ message: 'Admin account ban gaya!' });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Token verify (frontend check karne ke liye)
exports.verifyToken = async (req, res) => {
  res.json({ 
    valid: true, 
    user: req.user 
  });
};