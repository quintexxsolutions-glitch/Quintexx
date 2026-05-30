/**
 * ─────────────────────────────────────────────────────────────
 *  API Route: /api/auth/send-otp
 * ─────────────────────────────────────────────────────────────
 *  Sends OTP to user email for password reset.
 *  
 *  Request:
 *    POST /api/auth/send-otp
 *    { "email": "user@example.com" }
 * ─────────────────────────────────────────────────────────────
 */

import sql from '../../../lib/db';
import { sendOTPEmail } from '../../../lib/mailer';
import crypto from 'crypto';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  try {
    // Check if user exists
    const [user] = await sql`SELECT * FROM users WHERE email = ${email}`;
    if (!user) {
      // Don't reveal if email exists or not (security)
      return res.status(200).json({ success: true, message: 'If email exists, OTP will be sent' });
    }

    // Generate 6-digit OTP
    const otp = crypto.randomInt(100000, 999999).toString();

    // Set expiry to 10 minutes from now
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    // Delete any existing OTP for this email
    await sql`DELETE FROM otp_verifications WHERE email = ${email}`;

    // Store OTP in database
    await sql`
      INSERT INTO otp_verifications (email, otp, expires_at, verified)
      VALUES (${email}, ${otp}, ${expiresAt.toISOString()}, false)
    `;

    // Send OTP email
    try {
      await sendOTPEmail({
        to: email,
        name: user.name || 'User',
        otp,
        expiresIn: '10 minutes'
      });
      console.log(`[Send OTP] ✅ OTP sent to ${email}`);
    } catch (mailError) {
      console.error('[Send OTP] ⚠️ Email failed:', mailError.message);
      // Still return success but log the error
    }

    return res.status(200).json({ 
      success: true, 
      message: 'If email exists, OTP has been sent' 
    });

  } catch (error) {
    console.error('[Send OTP] ❌ Error:', error.message);
    return res.status(500).json({ error: 'Failed to send OTP' });
  }
}
