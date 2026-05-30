/**
 * ─────────────────────────────────────────────────────────────
 *  API Route: /api/auth/verify-otp-reset
 * ─────────────────────────────────────────────────────────────
 *  Verifies OTP and resets user password.
 *  
 *  Request:
 *    POST /api/auth/verify-otp-reset
 *    { "email": "user@example.com", "otp": "123456", "newPassword": "NewPass@123" }
 * ─────────────────────────────────────────────────────────────
 */

import sql from '../../../lib/db';
import bcrypt from 'bcryptjs';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email, otp, newPassword } = req.body;

  if (!email || !otp || !newPassword) {
    return res.status(400).json({ error: 'Email, OTP, and new password are required' });
  }

  if (newPassword.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }

  try {
    // Find the OTP record
    const [otpRecord] = await sql`
      SELECT * FROM otp_verifications 
      WHERE email = ${email} AND otp = ${otp}
      ORDER BY created_at DESC
      LIMIT 1
    `;

    if (!otpRecord) {
      return res.status(400).json({ error: 'Invalid OTP' });
    }

    // Check if OTP is expired
    if (new Date(otpRecord.expires_at) < new Date()) {
      return res.status(400).json({ error: 'OTP has expired. Please request a new one.' });
    }

    // Check if OTP was already used
    if (otpRecord.verified) {
      return res.status(400).json({ error: 'OTP has already been used' });
    }

    // Hash the new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update user password
    await sql`
      UPDATE users 
      SET password = ${hashedPassword}
      WHERE email = ${email}
    `;

    // Mark OTP as verified
    await sql`
      UPDATE otp_verifications
      SET verified = true
      WHERE id = ${otpRecord.id}
    `;

    console.log(`[Verify OTP] ✅ Password reset successful for ${email}`);

    return res.status(200).json({ 
      success: true, 
      message: 'Password reset successful. You can now log in with your new password.' 
    });

  } catch (error) {
    console.error('[Verify OTP] ❌ Error:', error.message);
    return res.status(500).json({ error: 'Failed to reset password' });
  }
}
