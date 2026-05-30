/**
 * ─────────────────────────────────────────────────────────────
 *  Project Confirmation Email Templates
 * ─────────────────────────────────────────────────────────────
 */

import { emailLayout, styles } from './layout';

/**
 * User (Client) thanking template
 * @param {{ name: string, service: string }} params
 */
export function userConfirmedTemplate({ name, service }) {
  const content = `
    <!-- Gradient banner -->
    <div style="${styles.gradientBanner}">
      <p style="margin:0;font-size:40px;">🚀</p>
      <h1 style="margin:12px 0 0;font-size:26px;font-weight:800;color:#FFFFFF;">Project Confirmed!</h1>
    </div>

    <div style="padding-top:28px;">
      <p style="${styles.paragraph}">
        Dear <strong style="color:#FFFFFF;">${name}</strong>,
      </p>

      <p style="${styles.paragraph}">
        Thanks for choosing Quintexx, we will try to reach your expectations.
      </p>

      <!-- Project details card -->
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0;background:#1A1A2E;border:1px solid ${styles.BRAND_BORDER};border-radius:12px;">
        <tr>
          <td style="padding:20px;">
            <table role="presentation" width="100%">
              <tr>
                <td style="${styles.tableLabel}">Service Type</td>
                <td style="${styles.tableValue}">${service || 'Web & App Development'}</td>
              </tr>
              <tr>
                <td style="${styles.tableLabel}">Status</td>
                <td style="${styles.tableValue}"><span style="color:#22c55e;font-weight:bold;">● Active / Confirmed</span></td>
              </tr>
            </table>
          </td>
        </tr>
      </table>

      <p style="${styles.paragraph}">
        Our team has already initialized the planning and development environments. We will keep you updated with continuous development milestones.
      </p>

      <hr style="${styles.divider}" />

      <p style="${styles.mutedText}">
        Thank you once again for putting your trust in our craftsmanship!
      </p>
    </div>
  `;

  return emailLayout({
    preheader: `Project Confirmed! Thanks for choosing Quintexx Solutions, ${name}.`,
    content,
  });
}

/**
 * Admin motivational template
 * @param {{ name: string, service: string }} params
 */
export function adminConfirmedTemplate({ name, service }) {
  const content = `
    <!-- Warning/Congratulatory orange gradient banner -->
    <div style="padding:20px 24px;background:linear-gradient(135deg, #F59E0B 0%, #EF4444 100%);border-radius:12px;text-align:center;">
      <p style="margin:0;font-size:40px;">🔥</p>
      <h1 style="margin:12px 0 0;font-size:24px;font-weight:800;color:#FFFFFF;">Hurry Up! Project Confirmed!</h1>
    </div>

    <div style="padding-top:28px;">
      <p style="${styles.paragraph}">
        Congratulations! The project for <strong style="color:#FFFFFF;">${name}</strong> has been successfully confirmed.
      </p>

      <div style="background:#1C1917;border-left:4px solid #F59E0B;padding:16px;margin:20px 0;border-radius:0 12px 12px 0;">
        <p style="margin:0;font-size:15px;color:#F97316;font-weight:700;line-height:1.6;">
          Hurry up, congratulations, your project is confirmed, come on, work harder!
        </p>
      </div>

      <!-- Specs box -->
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0;background:#141414;border:1px solid ${styles.BRAND_BORDER};border-radius:12px;">
        <tr>
          <td style="padding:20px;">
            <table role="presentation" width="100%">
              <tr>
                <td style="${styles.tableLabel}">Client Name</td>
                <td style="${styles.tableValue}">${name}</td>
              </tr>
              <tr>
                <td style="${styles.tableLabel}">Service Specs</td>
                <td style="${styles.tableValue}">${service || 'Web & App Development'}</td>
              </tr>
            </table>
          </td>
        </tr>
      </table>

      <hr style="${styles.divider}" />

      <p style="${styles.mutedText}">
        Let's deliver our absolute best work and exceed all expectations. Let's go!
      </p>
    </div>
  `;

  return emailLayout({
    preheader: `🔥 Congratulation! Client project is confirmed. Get to work!`,
    content,
  });
}
