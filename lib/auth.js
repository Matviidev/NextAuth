import { hash, compare } from 'bcrypt';

export async function hashPassword(password) {
  return hash(password, 12);
}

export async function comparePasswords(password, hashedPassword) {
  const isValid = await compare(password, hashedPassword);
  return isValid;
}
