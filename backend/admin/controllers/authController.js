const db = require('../../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const [rows] = await db.query(
    'SELECT * FROM users WHERE email = ? AND role = "admin" LIMIT 1',
    [email]
  );

  if (rows.length === 0) {
    return res.status(401).json({ error: 'Admin not found' });
  }

  const admin = rows[0];
  const isMatch = await bcrypt.compare(password, admin.password);

  if (!isMatch) {
    return res.status(401).json({ error: 'Invalid admin credentials' });
  }

  const user = {
    id: admin.id,
    name: admin.name,
    email: admin.email,
    role: admin.role,
  };

  const token = jwt.sign(user, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '8h',
  });

  res.json({
    message: 'Login successful',
    token,
    user,
  });
};

exports.register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email and password are required' });
  }

  const [existing] = await db.query('SELECT id FROM users WHERE email = ? LIMIT 1', [email]);
  if (existing.length > 0) {
    return res.status(409).json({ error: 'Email already registered' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  await db.query(
    'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, "admin")',
    [name, email, hashedPassword]
  );

  res.status(201).json({ message: 'Admin account created' });
};

exports.verifyToken = async (req, res) => {
  res.json({
    valid: true,
    user: req.user,
  });
};
