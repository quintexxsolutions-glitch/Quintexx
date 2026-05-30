/**
 * ─────────────────────────────────────────────────────────────
 *  API Route: /api/send-email
 * ─────────────────────────────────────────────────────────────
 *  Universal email-sending endpoint. Accepts a `type` field to
 *  dispatch to the correct mailer function.
 *
 *  Supported types:
 *    - welcome
 *    - reminder
 *    - otp
 *    - password-reset
 *    - contact
 *    - admin-notification
 *
 *  Example request:
 *    POST /api/send-email
 *    { "type": "welcome", "to": "user@example.com", "name": "John" }
 *
 *  Security:
 *    - Only POST method allowed
 *    - Request body is validated per type
 *    - Secrets never exposed to frontend
 *    - Full try/catch error handling
 * ─────────────────────────────────────────────────────────────
 */

import {
  sendWelcomeEmail,
  sendReminderEmail,
  sendOTPEmail,
  sendPasswordResetEmail,
  sendContactFormEmails,
  sendAdminNotification,
} from '../../lib/mailer';

export default async function handler(req, res) {
  // ── Only allow POST ──────────────────────────────────────
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  const { type, ...payload } = req.body;

  // ── Validate type ────────────────────────────────────────
  if (!type) {
    return res.status(400).json({
      error: 'Missing "type" field. Supported: welcome, reminder, otp, password-reset, contact, admin-notification',
    });
  }

  try {
    switch (type) {
      // ── Welcome Email ────────────────────────────────────
      case 'welcome': {
        const { to, name } = payload;
        if (!to || !name) {
          return res.status(400).json({ error: 'Welcome email requires "to" and "name".' });
        }
        await sendWelcomeEmail({ to, name });
        console.log(`[API] ✅ Welcome email sent to ${to}`);
        return res.status(200).json({ success: true, message: `Welcome email sent to ${to}` });
      }

      // ── Reminder Email ───────────────────────────────────
      case 'reminder': {
        const { to, name, reminderTitle, reminderBody, actionUrl, actionLabel } = payload;
        if (!to || !name || !reminderTitle || !reminderBody) {
          return res.status(400).json({
            error: 'Reminder email requires "to", "name", "reminderTitle", and "reminderBody".',
          });
        }
        await sendReminderEmail({ to, name, reminderTitle, reminderBody, actionUrl, actionLabel });
        console.log(`[API] ✅ Reminder email sent to ${to}`);
        return res.status(200).json({ success: true, message: `Reminder email sent to ${to}` });
      }

      // ── OTP Email ────────────────────────────────────────
      case 'otp': {
        const { to, name, otp, expiresIn } = payload;
        if (!to || !name || !otp) {
          return res.status(400).json({ error: 'OTP email requires "to", "name", and "otp".' });
        }
        await sendOTPEmail({ to, name, otp, expiresIn });
        console.log(`[API] ✅ OTP email sent to ${to}`);
        return res.status(200).json({ success: true, message: `OTP email sent to ${to}` });
      }

      // ── Password Reset Email ─────────────────────────────
      case 'password-reset': {
        const { to, name, resetUrl, expiresIn } = payload;
        if (!to || !name || !resetUrl) {
          return res.status(400).json({
            error: 'Password reset email requires "to", "name", and "resetUrl".',
          });
        }
        await sendPasswordResetEmail({ to, name, resetUrl, expiresIn });
        console.log(`[API] ✅ Password reset email sent to ${to}`);
        return res.status(200).json({ success: true, message: `Password reset email sent to ${to}` });
      }

      // ── Contact Form Emails ──────────────────────────────
      case 'contact': {
        const { name, email, phone, business, service, message } = payload;
        if (!name || !email || !message) {
          return res.status(400).json({
            error: 'Contact email requires "name", "email", and "message".',
          });
        }
        await sendContactFormEmails({ name, email, phone, business, service, message });
        console.log(`[API] ✅ Contact form emails sent for ${name} <${email}>`);
        return res.status(200).json({ success: true, message: 'Contact form emails sent' });
      }

      // ── Admin Notification ───────────────────────────────
      case 'admin-notification': {
        const { subject, title, body, metadata } = payload;
        if (!title || !body) {
          return res.status(400).json({
            error: 'Admin notification requires "title" and "body".',
          });
        }
        await sendAdminNotification({ subject, title, body, metadata });
        console.log(`[API] ✅ Admin notification sent: ${title}`);
        return res.status(200).json({ success: true, message: 'Admin notification sent' });
      }

      // ── Unknown type ─────────────────────────────────────
      default:
        return res.status(400).json({
          error: `Unknown email type "${type}". Supported: welcome, reminder, otp, password-reset, contact, admin-notification`,
        });
    }
  } catch (error) {
    console.error('[API] ❌ Email sending failed:', error);
    return res.status(500).json({
      error: 'Failed to send email. Check server logs for details.',
    });
  }
}
