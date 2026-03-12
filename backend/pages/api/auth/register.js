const clientPromise = require('../../../lib/mongodb');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'change-this-secret';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { email, password, name } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'email and password required' });

  const client = await clientPromise;
  const db = client.db();
  const users = db.collection('users');

  const existing = await users.findOne({ email });
  if (existing) return res.status(409).json({ error: 'User already exists' });

  const hashed = await bcrypt.hash(password, 10);
  const result = await users.insertOne({ email, password: hashed, name: name || '', createdAt: new Date() });

  const user = { id: String(result.insertedId), email, name: name || '' };
  const token = jwt.sign(user, JWT_SECRET, { expiresIn: '7d' });

  res.status(201).json({ token, user });
}
