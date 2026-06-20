const db = require('../../config/db');

const columns = 'id, name, email, phone, type, status, attorney, user_id, created_at';

exports.findAllByUser = async (userId) => {
  const [rows] = await db.query(
    `SELECT ${columns} FROM clients WHERE user_id = ? ORDER BY created_at DESC`,
    [userId]
  );
  return rows;
};

exports.findByIdAndUser = async (id, userId) => {
  const [rows] = await db.query(
    `SELECT ${columns} FROM clients WHERE id = ? AND user_id = ? LIMIT 1`,
    [id, userId]
  );
  return rows[0] || null;
};

exports.createClient = async ({ name, email, phone, type, status, attorney, userId }) => {
  const [result] = await db.query(
    `INSERT INTO clients (name, email, phone, type, status, attorney, user_id)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [name, email, phone, type, status, attorney, userId]
  );
  return exports.findByIdAndUser(result.insertId, userId);
};

exports.updateClient = async (id, userId, { name, email, phone, type, status, attorney }) => {
  await db.query(
    `UPDATE clients
     SET name = ?, email = ?, phone = ?, type = ?, status = ?, attorney = ?
     WHERE id = ? AND user_id = ?`,
    [name, email, phone, type, status, attorney, id, userId]
  );
  return exports.findByIdAndUser(id, userId);
};

exports.deleteClient = async (id, userId) => {
  const [result] = await db.query(
    'DELETE FROM clients WHERE id = ? AND user_id = ?',
    [id, userId]
  );
  return result.affectedRows > 0;
};