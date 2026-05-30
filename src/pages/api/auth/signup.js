import bcrypt from 'bcryptjs';
import sql from '../../../lib/db';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: 'All fields required' });
  try {
    const existing = await sql`SELECT id FROM users WHERE email = ${email} LIMIT 1`;
    if (existing.length > 0) return res.status(400).json({ error: 'Email already registered' });
    const hashed = await bcrypt.hash(password, 10);
    await sql`INSERT INTO users (name, email, password, provider) VALUES (${name}, ${email}, ${hashed}, 'email')`;
    return res.status(200).json({ success: true });
  } catch (e) {
    return res.status(500).json({ error: 'Something went wrong' });
  }
}
