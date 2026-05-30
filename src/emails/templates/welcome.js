/**
 * ─────────────────────────────────────────────────────────────
 *  Welcome Email Template
 * ─────────────────────────────────────────────────────────────
 *  Sent to new users upon sign-up or onboarding.
 *
 *  Variables:
 *    - name  (string) — The user's display name
 * ─────────────────────────────────────────────────────────────
 */

import { emailLayout, styles } from './layout';

export function welcomeTemplate({ name }) {
  const content = `
    <!-- Gradient welcome banner -->
    <div style="${styles.gradientBanner}">
      <p style="margin:0;font-size:40px;">🎉</p>
      <h1 style="margin:12px 0 0;font-size:26px;font-weight:800;color:#FFFFFF;">Welcome aboard, ${name}!</h1>
    </div>

    <div style="padding-top:28px;">
      <p style="${styles.paragraph}">
        We're thrilled to have you join <strong style="color:#FFFFFF;">Quintexx Solutions</strong>.
        You've just taken the first step toward building something extraordinary.
      </p>

      <p style="${styles.paragraph}">Here's what you can expect:</p>

      <!-- Feature list -->
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 24px;">
        <tr>
          <td style="padding:12px 16px;background:#1A1A2E;border-radius:10px;margin-bottom:8px;">
            <table role="presentation" cellpadding="0" cellspacing="0">
              <tr>
                <td style="padding-right:12px;font-size:20px;vertical-align:top;">⚡</td>
                <td>
                  <p style="margin:0;font-size:14px;font-weight:600;color:#FFFFFF;">Lightning-Fast Delivery</p>
                  <p style="margin:4px 0 0;font-size:13px;color:${styles.BRAND_TEXT_MUTED};">We move at startup speed without compromising quality.</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr><td style="height:8px;"></td></tr>
        <tr>
          <td style="padding:12px 16px;background:#1A1A2E;border-radius:10px;">
            <table role="presentation" cellpadding="0" cellspacing="0">
              <tr>
                <td style="padding-right:12px;font-size:20px;vertical-align:top;">🛡️</td>
                <td>
                  <p style="margin:0;font-size:14px;font-weight:600;color:#FFFFFF;">Enterprise-Grade Security</p>
                  <p style="margin:4px 0 0;font-size:13px;color:${styles.BRAND_TEXT_MUTED};">Your data and credentials are protected by industry-leading standards.</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr><td style="height:8px;"></td></tr>
        <tr>
          <td style="padding:12px 16px;background:#1A1A2E;border-radius:10px;">
            <table role="presentation" cellpadding="0" cellspacing="0">
              <tr>
                <td style="padding-right:12px;font-size:20px;vertical-align:top;">🤝</td>
                <td>
                  <p style="margin:0;font-size:14px;font-weight:600;color:#FFFFFF;">Direct Developer Access</p>
                  <p style="margin:4px 0 0;font-size:13px;color:${styles.BRAND_TEXT_MUTED};">Talk to the engineers building your product — no middlemen.</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>

      <!-- CTA -->
      <div style="text-align:center;padding:8px 0 16px;">
        <a href="https://quintexx.com/dashboard" style="${styles.primaryButton}">
          Go to Dashboard →
        </a>
      </div>

      <hr style="${styles.divider}" />

      <p style="${styles.mutedText}">
        If you didn't create this account, you can safely ignore this email.
      </p>
    </div>
  `;

  return emailLayout({
    preheader: `Welcome to Quintexx Solutions, ${name}! Let's build something amazing.`,
    content,
  });
}
