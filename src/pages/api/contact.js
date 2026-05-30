/**
 * ─────────────────────────────────────────────────────────────
 *  API Route: /api/contact
 * ─────────────────────────────────────────────────────────────
 *  Handles the Get Started / Contact form submission.
 *  - Saves to Neon database
 *  - Sends admin notification + user auto-reply via mailer
 *
 *  REFACTORED: Inline Nodemailer code replaced with the
 *  centralised mailer utility. All email templates and SMTP
 *  config are now managed in /lib/mailer.js and /emails/.
 * ─────────────────────────────────────────────────────────────
 */

import sql from '../../lib/db';
import { sendContactFormEmails } from '../../lib/mailer';

export default async function handler(req, res) {
  // ── Only allow POST ──────────────────────────────────────
  if (req.method !== 'POST') return res.status(405).end();

  const { name, email, phone, business, service, message } = req.body;

  // ── Validate required fields ─────────────────────────────
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Required fields missing' });
  }

  try {
    // ── Save to database ─────────────────────────────────
    const [savedContact] = await sql`
      INSERT INTO contacts (name, email, phone, business, service, message, status)
      VALUES (${name}, ${email}, ${phone || null}, ${business || null}, ${service || null}, ${message}, 'new')
      RETURNING *`;

    // ── Send emails (admin + auto-reply) ─────────────────
    try {
      await sendContactFormEmails({
        name: savedContact.name,
        email: savedContact.email,
        phone: savedContact.phone,
        business: savedContact.business,
        service: savedContact.service,
        message: savedContact.message
      });
      console.log(`[Contact API] ✅ DB saved + emails sent for ${savedContact.name} <${savedContact.email}>`);

      // Update status to 'call-pending' since emails were successfully sent
      await sql`
        UPDATE contacts 
        SET status = 'call-pending' 
        WHERE id = ${savedContact.id}
      `;
      console.log(`[Contact API] ✅ Updated contact status to 'call-pending' (ID: ${savedContact.id})`);
    } catch (mailError) {
      // Email failure should NOT fail the API response (DB save already succeeded)
      console.error('[Contact API] ⚠️ Email notification failed (DB save succeeded):', mailError.message);
    }

    return res.status(200).json({ success: true });
  } catch (e) {
    console.error('[Contact API] ❌ Error:', e);
    return res.status(500).json({ error: 'Something went wrong' });
  }
}
