/**
 * ─────────────────────────────────────────────────────────────
 *  Reminder Email Template
 * ─────────────────────────────────────────────────────────────
 *  Flexible reminder — use for project follow-ups, payment
 *  reminders, meeting alerts, etc.
 *
 *  Variables:
 *    - name           (string)  — Recipient name
 *    - reminderTitle   (string)  — Heading inside the email
 *    - reminderBody    (string)  — Body text / HTML
 *    - actionUrl       (string?) — Optional CTA button URL
 *    - actionLabel     (string?) — Optional CTA button label
 * ─────────────────────────────────────────────────────────────
 */

import { emailLayout, styles } from './layout';

export function reminderTemplate({ name, reminderTitle, reminderBody, actionUrl, actionLabel }) {
  const content = `
    <!-- Alert icon -->
    <div style="text-align:center;padding-bottom:8px;">
      <div style="display:inline-block;width:64px;height:64px;line-height:64px;font-size:32px;background:#1E1E2E;border-radius:50%;border:2px solid ${styles.BRAND_BORDER};">
        🔔
      </div>
    </div>

    <h1 style="${styles.heading} text-align:center;">${reminderTitle}</h1>
    <p style="${styles.subheading} text-align:center;">A friendly reminder from Quintexx Solutions</p>

    <hr style="${styles.divider}" />

    <p style="${styles.paragraph}">Hi <strong style="color:#FFFFFF;">${name}</strong>,</p>
    <p style="${styles.paragraph}">${reminderBody}</p>

    ${actionUrl ? `
    <div style="text-align:center;padding:16px 0 8px;">
      <a href="${actionUrl}" style="${styles.primaryButton}">
        ${actionLabel || 'Take Action →'}
      </a>
    </div>
    ` : ''}

    <hr style="${styles.divider}" />

    <p style="${styles.mutedText}">
      If you've already addressed this, please disregard this email.
      Need help? Just reply to this email.
    </p>
  `;

  return emailLayout({
    preheader: `Reminder: ${reminderTitle}`,
    content,
  });
}
