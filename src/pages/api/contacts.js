import sql from '../../lib/db';
import { sendProjectFinishedEmails } from '../../lib/mailer';

export default async function handler(req, res) {
  const auth = req.headers.authorization;
  if (auth !== `Bearer ${process.env.ADMIN_PASSWORD}`) return res.status(401).json({ error: 'Unauthorized' });

  if (req.method === 'GET') {
    const { archive } = req.query;
    let data;
    if (archive === 'true') {
      data = await sql`SELECT * FROM contacts WHERE status = 'finished' ORDER BY created_at DESC`;
    } else {
      data = await sql`SELECT * FROM contacts WHERE status != 'finished' ORDER BY created_at DESC`;
    }
    return res.status(200).json(data);
  }

  if (req.method === 'PATCH') {
    const { id, status } = req.body;

    // Send emails when status transitions to finished (non-blocking in the background)
    if (status === 'finished') {
      sql`SELECT * FROM contacts WHERE id = ${id}`
        .then(([contact]) => {
          if (contact) {
            sendProjectFinishedEmails({
              name: contact.name,
              email: contact.email,
              service: contact.service
            }).catch(mailError => {
              console.error('[Contacts API] ⚠️ Email dispatch failed in background:', mailError.message);
            });
          }
        })
        .catch(dbError => {
          console.error('[Contacts API] ⚠️ DB lookup failed in background:', dbError.message);
        });
    }

    await sql`UPDATE contacts SET status = ${status} WHERE id = ${id}`;
    return res.status(200).json({ success: true });
  }

  if (req.method === 'DELETE') {
    const { id } = req.body;
    await sql`DELETE FROM contacts WHERE id = ${id}`;
    return res.status(200).json({ success: true });
  }

  return res.status(405).end();
}
