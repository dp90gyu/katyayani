const clientPromise = require('../../../lib/mongodb');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'change-this-secret';

function getUserFromReq(req) {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) return null;
  const token = auth.split(' ')[1];
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (e) {
    return null;
  }
}

export default async function handler(req, res) {
  const client = await clientPromise;
  const db = client.db();
  const tasks = db.collection('tasks');

  const user = getUserFromReq(req);
  if (!user) return res.status(401).json({ error: 'Unauthorized' });

  if (req.method === 'GET') {
    const filter = req.query.status || 'all';
    const q = { ownerId: user.id };
    if (filter === 'pending') q.status = 'pending';
    if (filter === 'completed') q.status = 'completed';
    const docs = await tasks.find(q).sort({ createdAt: -1 }).toArray();
    return res.status(200).json(docs);
  }

  if (req.method === 'POST') {
    const { title, description } = req.body;
    if (!title) return res.status(400).json({ error: 'title required' });

    const task = {
      title,
      description: description || '',
      status: 'pending',
      ownerId: user.id,
      createdAt: new Date()
    };
    const result = await tasks.insertOne(task);
    task.id = String(result.insertedId);
    return res.status(201).json(task);
  }

  res.status(405).end();
}
