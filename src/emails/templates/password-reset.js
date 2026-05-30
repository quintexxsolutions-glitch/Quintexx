/**
 * ─────────────────────────────────────────────────────────────
 *  Password Reset Email Template
 * ─────────────────────────────────────────────────────────────
 *  Sends a secure reset link.
 *
 *  Variables:
 *    - name       (string)  — Recipient name
 *    - resetUrl   (string)  — The password-reset URL
 *    - expiresIn  (string?) — Expiry label (default "1 hour")
 * ─────────────────────────────────────────────────────────────
 */

import { emailLayout, styles } from './layout';

export function passwordResetTemplate({ name, resetUrl, expiresIn = '1 hour' }) {
  const content = `
    <!-- Shield icon -->
    <div style="text-align:center;padding-bottom:8px;">
      <div style="display:inline-block;width:64px;height:64px;line-height:64px;font-size:32px;background:#1E1E2E;border-radius:50%;border:2px solid ${styles.BRAND_BORDER};">
        🛡️
      </div>
    </div>

    <h1 style="${styles.heading} text-align:center;">Reset Your Password</h1>
    <p style="${styles.subheading} text-align:center;">We received a request to reset your password</p>

    <hr style="${styles.divider}" />

    <p style="${styles.paragraph}">Hi <strong style="color:#FFFFFF;">${name}</strong>,</p>
    <p style="${styles.paragraph}">
      Someone (hopefully you) requested a password reset for your Quintexx account.
      Click the button below to set a new password:
    </p>

    <!-- CTA Button -->
    <div style="text-align:center;padding:20px 0;">
      <a href="${resetUrl}" style="${styles.primaryButton} padding:16px 48px;font-size:16px;">
        Reset Password →
      </a>
    </div>

    <!-- Expiry notice -->
    <div style="text-align:center;padding:0 0 16px;">
      <div style="display:inline-block;padding:8px 20px;background:#1E1E2E;border-radius:8px;">
        <span style="font-size:13px;color:#FBBF24;">⏳ Link expires in ${expiresIn}</span>
      </div>
    </div>

    <hr style="${styles.divider}" />

    <!-- Fallback link for broken buttons -->
    <p style="${styles.mutedText}">
      If the button doesn't work, copy and paste this URL into your browser:
    </p>
    <p style="margin:0 0 16px;font-size:12px;color:${styles.BRAND_PRIMARY};word-break:break-all;">
      <a href="${resetUrl}" style="color:${styles.BRAND_PRIMARY};text-decoration:none;">${resetUrl}</a>
    </p>

    <div style="margin-top:8px;padding:14px 16px;background:#1C1917;border:1px solid #44403C;border-radius:10px;">
      <p style="margin:0;font-size:12px;color:#A8A29E;">
        🔒 <strong style="color:#D6D3D1;">Didn't request this?</strong> You can safely ignore this email. Your password won't change unless you click the link above.
      </p>
    </div>
  `;

  return emailLayout({
    preheader: `Reset your Quintexx password. Link valid for ${expiresIn}.`,
    content,
  });
}
