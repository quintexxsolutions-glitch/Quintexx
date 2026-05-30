/**
 * ─────────────────────────────────────────────────────────────
 *  Admin Notification Email Template
 * ─────────────────────────────────────────────────────────────
 *  Generic admin alert email for any system event — new user
 *  sign-ups, errors, security alerts, etc.
 *
 *  Variables:
 *    - title     (string)  — Alert heading
 *    - body      (string)  — Alert body text / HTML
 *    - metadata  (Object?) — Optional key-value pairs to display
 * ─────────────────────────────────────────────────────────────
 */

import { emailLayout, styles } from './layout';

export function adminNotificationTemplate({ title, body, metadata }) {
  // Build metadata rows if provided
  let metadataRows = '';
  if (metadata && typeof metadata === 'object') {
    metadataRows = Object.entries(metadata)
      .map(
        ([key, value]) => `
        <tr>
          <td style="${styles.tableLabel}">${key}</td>
          <td style="${styles.tableValue}">${value}</td>
        </tr>
        <tr><td colspan="2"><hr style="${styles.divider} margin:6px 0;" /></td></tr>
      `
      )
      .join('');
  }

  const content = `
    <!-- Alert banner -->
    <div style="padding:16px 24px;background:#1E1E2E;border:1px solid #EF4444;border-radius:12px;text-align:center;margin-bottom:24px;">
      <p style="margin:0;font-size:28px;">🚨</p>
      <h1 style="margin:8px 0 0;font-size:20px;font-weight:700;color:#FECACA;">Admin Notification</h1>
    </div>

    <h2 style="${styles.heading}">${title}</h2>

    <div style="padding:16px 20px;background:#1A1A2E;border-radius:10px;margin:0 0 24px;">
      <p style="margin:0;font-size:14px;color:${styles.BRAND_TEXT};line-height:1.7;">${body}</p>
    </div>

    ${metadataRows ? `
    <h3 style="margin:0 0 12px;font-size:14px;font-weight:600;color:${styles.BRAND_TEXT_MUTED};text-transform:uppercase;letter-spacing:1px;">Details</h3>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
      ${metadataRows}
    </table>
    ` : ''}

    <hr style="${styles.divider}" />

    <p style="${styles.mutedText}">
      This is an automated notification from the Quintexx system.
      Timestamp: ${new Date().toISOString()}
    </p>
  `;

  return emailLayout({
    preheader: `Admin Alert: ${title}`,
    content,
  });
}
