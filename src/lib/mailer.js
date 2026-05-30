/**
 * ─────────────────────────────────────────────────────────────
 *  Quintexx Solutions — Centralized Mailer Utility
 * ─────────────────────────────────────────────────────────────
 *  This module creates a reusable Nodemailer transporter and
 *  exposes high-level functions for every email type the
 *  platform needs.
 *
 *  Environment variables required in `.env.local`:
 *    EMAIL_USER  — Gmail address (e.g. quintexxsolutions@gmail.com)
 *    EMAIL_PASS  — Gmail App Password (16 chars, no spaces)
 *
 *  Usage:
 *    import { sendWelcomeEmail } from '@/lib/mailer';
 *    await sendWelcomeEmail({ to: 'user@example.com', name: 'John' });
 * ─────────────────────────────────────────────────────────────
 */

import nodemailer from 'nodemailer';
import path from 'path';

// ── Import HTML template builders ──────────────────────────
import { welcomeTemplate } from '../emails/templates/welcome';
import { reminderTemplate } from '../emails/templates/reminder';
import { otpTemplate } from '../emails/templates/otp';
import { passwordResetTemplate } from '../emails/templates/password-reset';
import { contactFormTemplate, contactAutoReplyTemplate } from '../emails/templates/contact-form';
import { adminNotificationTemplate } from '../emails/templates/admin-notification';
import { userConfirmedTemplate, adminConfirmedTemplate } from '../emails/templates/project-confirmed';

// ─────────────────────────────────────────────────────────────
//  TRANSPORTER (singleton – created once, reused across calls)
// ─────────────────────────────────────────────────────────────
let transporter = null;

/**
 * Returns the Nodemailer transporter, creating it on first call.
 * Uses Gmail SMTP with App Password authentication.
 */
function getTransporter() {
  if (!transporter) {
    // Validate environment variables early
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      throw new Error(
        '[Mailer] EMAIL_USER and EMAIL_PASS must be set in .env.local'
      );
    }

    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS ? process.env.EMAIL_PASS.replace(/\s+/g, '') : '',
      },
      // Connection pool for better performance under load
      pool: true,
      maxConnections: 5,
      maxMessages: 100,
    });

    console.log('[Mailer] ✅ Transporter created for', process.env.EMAIL_USER);
  }
  return transporter;
}

// ─────────────────────────────────────────────────────────────
//  CORE SEND FUNCTION (all helpers funnel through this)
// ─────────────────────────────────────────────────────────────

/**
 * Low-level send function. All public helpers call this.
 *
 * @param {Object} options
 * @param {string} options.to        – Recipient email
 * @param {string} options.subject   – Email subject line
 * @param {string} options.html      – Rendered HTML body
 * @param {string} [options.from]    – Override sender (defaults to EMAIL_USER)
 * @param {string} [options.replyTo] – Reply-to address
 * @returns {Promise<Object>} Nodemailer send result
 */
async function sendEmail({ to, subject, html, from, replyTo }) {
  try {
    const transport = getTransporter();
    const result = await transport.sendMail({
      from: from || `"Quintexx Solutions" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
      attachments: [
        {
          filename: 'logo.png',
          path: path.join(process.cwd(), 'public', 'logo.png'),
          cid: 'brand_logo'
        }
      ],
      ...(replyTo ? { replyTo } : {}),
    });
    console.log(`[Mailer] ✉️  Sent "${subject}" → ${to}  (id: ${result.messageId})`);
    return result;
  } catch (error) {
    console.error(`[Mailer] ❌ Failed to send "${subject}" → ${to}:`, error.message);
    throw error;
  }
}

// ─────────────────────────────────────────────────────────────
//  PUBLIC EMAIL FUNCTIONS
// ─────────────────────────────────────────────────────────────

/**
 * Send a welcome email to a new user.
 * @param {{ to: string, name: string }} params
 */
export async function sendWelcomeEmail({ to, name }) {
  return sendEmail({
    to,
    subject: `Welcome to Quintexx Solutions, ${name}! 🎉`,
    html: welcomeTemplate({ name }),
  });
}

/**
 * Send a reminder email (e.g. project follow-up, payment, etc).
 * @param {{ to: string, name: string, reminderTitle: string, reminderBody: string, actionUrl?: string, actionLabel?: string }} params
 */
export async function sendReminderEmail({ to, name, reminderTitle, reminderBody, actionUrl, actionLabel }) {
  return sendEmail({
    to,
    subject: `Reminder: ${reminderTitle} — Quintexx`,
    html: reminderTemplate({ name, reminderTitle, reminderBody, actionUrl, actionLabel }),
  });
}

/**
 * Send a one-time-password (OTP) verification email.
 * @param {{ to: string, name: string, otp: string, expiresIn?: string }} params
 */
export async function sendOTPEmail({ to, name, otp, expiresIn = '10 minutes' }) {
  return sendEmail({
    to,
    subject: `Your Verification Code: ${otp} — Quintexx`,
    html: otpTemplate({ name, otp, expiresIn }),
  });
}

/**
 * Send a password-reset email with a secure link.
 * @param {{ to: string, name: string, resetUrl: string, expiresIn?: string }} params
 */
export async function sendPasswordResetEmail({ to, name, resetUrl, expiresIn = '1 hour' }) {
  return sendEmail({
    to,
    subject: 'Reset Your Password — Quintexx',
    html: passwordResetTemplate({ name, resetUrl, expiresIn }),
  });
}

/**
 * Send contact-form emails (admin notification + user auto-reply).
 * @param {{ name: string, email: string, phone?: string, business?: string, service?: string, message: string }} params
 */
export async function sendContactFormEmails({ name, email, phone, business, service, message }) {
  const adminEmail = process.env.EMAIL_USER; // Send admin copy to self

  // 1️⃣  Admin notification
  await sendEmail({
    to: adminEmail,
    subject: `🚨 Project Booked! New request from ${name} — Action Required`,
    html: contactFormTemplate({ name, email, phone, business, service, message }),
    replyTo: email,
  });

  // 2️⃣  Auto-reply to the person who submitted the form
  await sendEmail({
    to: email,
    subject: 'Thank You for Choosing Quintexx! 🚀',
    html: contactAutoReplyTemplate({ name, email, phone, business, service, message }),
  });

  console.log(`[Mailer] 📬 Project booking emails sent for ${name} <${email}>`);
}

/**
 * Send a notification to admin(s) about any event.
 * @param {{ subject: string, title: string, body: string, metadata?: Object }} params
 */
export async function sendAdminNotification({ subject, title, body, metadata }) {
  const adminEmail = process.env.EMAIL_USER;
  return sendEmail({
    to: adminEmail,
    subject: subject || `Admin Alert — ${title}`,
    html: adminNotificationTemplate({ title, body, metadata }),
  });
}

/**
 * Send project confirmation emails (admin congratulations + user thanking reply).
 * @param {{ name: string, email: string, service?: string }} params
 */
export async function sendProjectFinishedEmails({ name, email, service }) {
  const adminEmail = process.env.EMAIL_USER;

  // 1️⃣ Send to client (user)
  await sendEmail({
    to: email,
    subject: 'Project Confirmed! 🚀 — Quintexx',
    html: userConfirmedTemplate({ name, service }),
  });

  // 2️⃣ Send to admin
  await sendEmail({
    to: adminEmail,
    subject: '🚨 Hurry Up! Project Confirmed! — Quintexx',
    html: adminConfirmedTemplate({ name, service }),
  });

  console.log(`[Mailer] 📬 Project finished confirmation emails sent for ${name} <${email}>`);
}

// ── Named export of the low-level sendEmail for custom usage ──
export { sendEmail };
