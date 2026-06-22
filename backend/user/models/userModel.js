const db = require('../../config/db');

const publicColumns = 'id, name, email, role';

exports.findByEmail = async (email) => {
  const [rows] = await db.query('SELECT * FROM users WHERE email = ? LIMIT 1', [email]);
  return rows[0] || null;
};

exports.findUserByEmail = async (email) => {
  const [rows] = await db.query(
    'SELECT * FROM users WHERE email = ? AND role = "user" LIMIT 1',
    [email]
  );
  return rows[0] || null;
};

exports.findById = async (id) => {
  const [rows] = await db.query(`SELECT ${publicColumns} FROM users WHERE id = ? LIMIT 1`, [id]);
  return rows[0] || null;
};

exports.createUser = async ({ name, email, password }) => {
  const [result] = await db.query(
    'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, "user")',
    [name, email, password]
  );

  return exports.findById(result.insertId);
};
