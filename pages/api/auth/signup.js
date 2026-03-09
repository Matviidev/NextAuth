import { hashPassword } from '../../../lib/auth';
import clientPromise from '../../../lib/mongodb';

async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }
  const { email, password } = req.body;

  if (
    !email ||
    !email.includes('@') ||
    !password ||
    password.trim().length < 7
  ) {
    return res.status(422).json({
      message: 'Invalid input - password should be at least 8 characters long',
    });
  }

  const client = await clientPromise;

  const db = client.db();

  const existingUser = await db.collection('users').findOne({
    email,
  });

  if (existingUser) {
    return res.status(422).json({ message: 'User already exists!' });
  }

  const hashedPassword = await hashPassword(password);

  await db.collection('users').insertOne({
    email,
    password: hashedPassword,
  });

  return res.status(201).json({ message: 'Created user successfully!' });
}

export default handler;
