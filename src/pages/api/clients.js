import sql from '../../lib/db';

export default async function handler(req, res) {
  const auth = req.headers.authorization;
  if (auth !== `Bearer ${process.env.ADMIN_PASSWORD}`) return res.status(401).json({ error: 'Unauthorized' });
  const data = await sql`SELECT id, name, email, created_at FROM users ORDER BY created_at DESC`;
  return res.status(200).json(data);
}
