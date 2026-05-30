import sql from '../../lib/db';

export default async function handler(req, res) {
  const { email } = req.query;
  if (!email) return res.status(400).json({ error: 'Email required' });
  const data = await sql`SELECT * FROM contacts WHERE email = ${email} ORDER BY created_at DESC`;
  return res.status(200).json(data);
}
