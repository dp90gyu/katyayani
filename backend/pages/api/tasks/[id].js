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
  const { id } = req.query;
  const client = await clientPromise;
  const db = client.db();
  const tasks = db.collection('tasks');

  const user = getUserFromReq(req);
  if (!user) return res.status(401).json({ error: 'Unauthorized' });

  if (req.method === 'PATCH') {
    const { status } = req.body;
    if (!['pending', 'completed'].includes(status)) return res.status(400).json({ error: 'invalid status' });
    const { ObjectId } = require('mongodb');
    const result = await tasks.findOneAndUpdate({ _id: new ObjectId(id), ownerId: user.id }, { $set: { status } }, { returnDocument: 'after' });
    if (!result.value) return res.status(404).json({ error: 'Not found' });
    return res.status(200).json(result.value);
  }

  res.status(405).end();
}
