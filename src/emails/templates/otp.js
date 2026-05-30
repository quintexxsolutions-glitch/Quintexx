/**
 * ─────────────────────────────────────────────────────────────
 *  OTP Verification Email Template
 * ─────────────────────────────────────────────────────────────
 *  Sends a one-time password for identity verification.
 *
 *  Variables:
 *    - name       (string)  — Recipient name
 *    - otp        (string)  — The OTP code (e.g. "482917")
 *    - expiresIn  (string?) — Expiry label (default "10 minutes")
 * ─────────────────────────────────────────────────────────────
 */

import { emailLayout, styles } from './layout';

export function otpTemplate({ name, otp, expiresIn = '10 minutes' }) {
  const content = `
    <!-- Lock icon -->
    <div style="text-align:center;padding-bottom:8px;">
      <div style="display:inline-block;width:64px;height:64px;line-height:64px;font-size:32px;background:#1E1E2E;border-radius:50%;border:2px solid ${styles.BRAND_BORDER};">
        🔐
      </div>
    </div>

    <h1 style="${styles.heading} text-align:center;">Verification Code</h1>
    <p style="${styles.subheading} text-align:center;">Use this code to verify your identity</p>

    <hr style="${styles.divider}" />

    <p style="${styles.paragraph}">Hi <strong style="color:#FFFFFF;">${name}</strong>,</p>
    <p style="${styles.paragraph}">
      You requested a verification code. Enter the code below to continue:
    </p>

    <!-- OTP Code Box -->
    <div style="text-align:center;padding:20px 0;">
      <div style="${styles.codeBox}">${otp}</div>
    </div>

    <!-- Expiry warning -->
    <div style="text-align:center;padding:0 0 16px;">
      <div style="display:inline-block;padding:8px 20px;background:#1E1E2E;border-radius:8px;">
        <span style="font-size:13px;color:#FBBF24;">⏳ Expires in ${expiresIn}</span>
      </div>
    </div>

    <hr style="${styles.divider}" />

    <p style="${styles.mutedText}">
      If you didn't request this code, someone may be trying to access your account.
      Please change your password immediately or contact us.
    </p>

    <div style="margin-top:16px;padding:14px 16px;background:#1C1917;border:1px solid #44403C;border-radius:10px;">
      <p style="margin:0;font-size:12px;color:#A8A29E;">
        🔒 <strong style="color:#D6D3D1;">Security tip:</strong> Quintexx will never ask for your OTP via phone, WhatsApp, or SMS. Only enter it on our official website.
      </p>
    </div>
  `;

  return emailLayout({
    preheader: `Your verification code is ${otp}. Valid for ${expiresIn}.`,
    content,
  });
}
