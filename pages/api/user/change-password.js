import { getSession } from 'next-auth/react';
import clientPromise from '../../../lib/mongodb';
import { comparePasswords, hashPassword } from '../../../lib/auth';

async function handler(req, res) {
  if (req.method !== 'PATCH') {
    return res.status(402).json({ message: 'Method is not allowed!' });
  }

  const session = getSession({ req: req });

  if (!session) {
    return res.status(401).json({ message: 'User is not authenticated!' });
  }

  const userEmail = session.user.email;
  const oldPassword = req.body.oldPassword;
  const newPassword = req.body.newPassword;

  const client = await clientPromise;

  const usersCollection = client.db().collection('users');

  const user = await usersCollection.findOne({ emaiL: userEmail });

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const currentPassword = user.password;

  const isValidPasswords = await comparePasswords(oldPassword, currentPassword);

  if (!isValidPasswords) {
    return res.status(403).json({ message: 'Passwords are not equal' });
  }

  const hashedNewPassword = await hashPassword(newPassword);

  usersCollection.updateOne(
    { email: userEmail },
    { $set: { password: hashedNewPassword } }
  );

  res.status(200).json({ message: 'Password updated!' });
}

export default handler;
