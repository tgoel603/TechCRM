const clientModel = require('../models/clientModel');

const ALLOWED_TYPES = ['Corporate', 'Individual', 'Government', 'NGO'];
const ALLOWED_STATUSES = ['Active', 'Inactive', 'Pending'];

const normalize = (value, fallback, allowed) => {
  if (!value) return fallback;
  return allowed.includes(value) ? value : fallback;
};

exports.list = async (req, res) => {
  const clients = await clientModel.findAllByUser(req.user.id);
  return res.json({ clients });
};

exports.create = async (req, res) => {
  const { name, email, phone, type, status, attorney } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({ error: 'Name, email and phone are required' });
  }

  const client = await clientModel.createClient({
    name,
    email,
    phone,
    type: normalize(type, 'Individual', ALLOWED_TYPES),
    status: normalize(status, 'Active', ALLOWED_STATUSES),
    attorney: attorney || '',
    userId: req.user.id,
  });

  return res.status(201).json({ message: 'Client created', client });
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const { name, email, phone, type, status, attorney } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({ error: 'Name, email and phone are required' });
  }

  const existing = await clientModel.findByIdAndUser(id, req.user.id);
  if (!existing) {
    return res.status(404).json({ error: 'Client not found' });
  }

  const client = await clientModel.updateClient(id, req.user.id, {
    name,
    email,
    phone,
    type: normalize(type, 'Individual', ALLOWED_TYPES),
    status: normalize(status, 'Active', ALLOWED_STATUSES),
    attorney: attorney || '',
  });

  return res.json({ message: 'Client updated', client });
};

exports.remove = async (req, res) => {
  const { id } = req.params;

  const deleted = await clientModel.deleteClient(id, req.user.id);
  if (!deleted) {
    return res.status(404).json({ error: 'Client not found' });
  }

  return res.json({ message: 'Client deleted' });
};