/**
 * ─────────────────────────────────────────────────────────────
 *  Contact / Project Booking Form Email Templates
 * ─────────────────────────────────────────────────────────────
 *  Two premium templates:
 *    1. contactFormTemplate      – Sent to admin with booking specifications
 *    2. contactAutoReplyTemplate – Thank you & receipt confirmation sent to the client
 *
 *  Variables:
 *    - name, email, phone, business, service, message
 * ─────────────────────────────────────────────────────────────
 */

import { emailLayout, styles } from './layout';

/**
 * Admin notification — shows high-impact booking alert and structured client details.
 */
export function contactFormTemplate({ name, email, phone, business, service, message }) {
  const content = `
    <!-- Urgent Action Banner -->
    <div style="${styles.gradientBanner}">
      <p style="margin:0;font-size:36px;">🚨</p>
      <h1 style="margin:8px 0 0;font-size:22px;font-weight:800;color:#FFFFFF;letter-spacing:-0.5px;">New Project Booking Registered!</h1>
      <p style="margin:4px 0 0;font-size:14px;color:rgba(255,255,255,0.85);font-weight:500;">Please review the specifications and follow up immediately.</p>
    </div>

    <div style="padding-top:28px;">
      <p style="${styles.paragraph}">
        Hi Admin,
      </p>
      <p style="${styles.paragraph}">
        A new client, <strong style="color:#FFFFFF;">${name}</strong>, has successfully booked a project on Quintexx! Please review their specifications below and reach back to them as soon as possible.
      </p>

      <!-- Client Profile Box -->
      <div style="background:#141414;border:1px solid ${styles.BRAND_BORDER};border-radius:10px;padding:20px;margin-bottom:24px;">
        <h4 style="margin:0 0 12px 0;font-size:14px;color:${styles.BRAND_TEXT_MUTED};text-transform:uppercase;letter-spacing:1px;font-weight:700;">
          👤 Client Profile
        </h4>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
          <tr>
            <td style="${styles.tableLabel}padding:6px 0;width:110px;">Name</td>
            <td style="${styles.tableValue}padding:6px 0;"><strong>${name}</strong></td>
          </tr>
          <tr>
            <td style="${styles.tableLabel}padding:6px 0;">Email</td>
            <td style="${styles.tableValue}padding:6px 0;">
              <a href="mailto:${email}" style="color:${styles.BRAND_PRIMARY};text-decoration:none;font-weight:600;">${email}</a>
            </td>
          </tr>
          <tr>
            <td style="${styles.tableLabel}padding:6px 0;">Phone</td>
            <td style="${styles.tableValue}padding:6px 0;">
              ${phone ? `<a href="tel:${phone}" style="color:#FFFFFF;text-decoration:none;">${phone}</a>` : '<em>Not provided</em>'}
            </td>
          </tr>
          <tr>
            <td style="${styles.tableLabel}padding:6px 0;">Company</td>
            <td style="${styles.tableValue}padding:6px 0;">${business || '<em>Not provided</em>'}</td>
          </tr>
        </table>
      </div>

      <!-- Project details card -->
      <div style="background:#1A1A2E;border:1px solid ${styles.BRAND_BORDER};border-radius:10px;padding:20px;margin-bottom:28px;">
        <h4 style="margin:0 0 12px 0;font-size:14px;color:${styles.BRAND_PRIMARY};text-transform:uppercase;letter-spacing:1px;font-weight:700;">
          🛠️ Project Specifications
        </h4>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
          <tr>
            <td style="${styles.tableLabel}padding:6px 0;width:110px;">Service</td>
            <td style="${styles.tableValue}padding:6px 0;color:#FFFFFF;font-weight:600;">${service || 'General'}</td>
          </tr>
          <tr>
            <td colspan="2" style="padding-top:12px;">
              <p style="margin:0 0 6px 0;font-size:13px;color:${styles.BRAND_TEXT_MUTED};font-weight:600;">Project Scope & Requirements:</p>
              <div style="padding:14px;background:#0A0A14;border-radius:8px;border:1px solid #27272A;color:${styles.BRAND_TEXT};font-size:14px;line-height:1.6;white-space:pre-wrap;">${message}</div>
            </td>
          </tr>
        </table>
      </div>

      <!-- Action Button CTA -->
      <div style="text-align:center;padding:8px 0;">
        <a href="mailto:${email}?subject=Regarding your project request with Quintexx Solutions" style="${styles.primaryButton}">
          Reply to ${name} Now →
        </a>
      </div>
    </div>
  `;

  return emailLayout({
    preheader: `🚨 Project Booked! New request from ${name} (${service || 'General'})`,
    content,
  });
}

/**
 * Auto-reply sent to the client confirming receipt and displaying a booking card.
 */
export function contactAutoReplyTemplate({ name, email, phone, business, service, message }) {
  const content = `
    <!-- Top icon and welcome -->
    <div style="text-align:center;padding:0 0 24px;">
      <span style="font-size:48px;">🚀</span>
    </div>
    
    <h1 style="${styles.heading}text-align:center;margin-bottom:12px;">Booking Confirmed!</h1>
    <p style="${styles.paragraph}text-align:center;color:${styles.BRAND_TEXT_MUTED};margin-bottom:32px;">
      Hi <strong>${name}</strong>, thank you for choosing <strong>Quintexx Solutions</strong> for your digital product! Our engineering team has received your request and we are already reviewing it.
    </p>

    <!-- Project details card -->
    <div style="background:#131324;border:1px solid ${styles.BRAND_BORDER};border-radius:12px;padding:24px;margin-bottom:28px;">
      <h3 style="margin:0 0 16px 0;font-size:16px;color:#FFFFFF;font-weight:700;border-bottom:1px solid ${styles.BRAND_BORDER};padding-bottom:10px;text-transform:uppercase;letter-spacing:0.5px;">
        💼 Project Request Details
      </h3>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
        <tr>
          <td style="${styles.tableLabel}font-weight:600;padding:8px 0;width:130px;">Service Needed</td>
          <td style="${styles.tableValue}padding:8px 0;color:${styles.BRAND_PRIMARY};">${service || 'General Service'}</td>
        </tr>
        ${business ? `
        <tr>
          <td style="${styles.tableLabel}font-weight:600;padding:8px 0;">Company Name</td>
          <td style="${styles.tableValue}padding:8px 0;">${business}</td>
        </tr>
        ` : ''}
        <tr>
          <td style="${styles.tableLabel}font-weight:600;padding:8px 0;">Contact Email</td>
          <td style="${styles.tableValue}padding:8px 0;"><a href="mailto:${email}" style="color:#FFFFFF;text-decoration:none;">${email}</a></td>
        </tr>
        ${phone ? `
        <tr>
          <td style="${styles.tableLabel}font-weight:600;padding:8px 0;">Phone Number</td>
          <td style="${styles.tableValue}padding:8px 0;">${phone}</td>
        </tr>
        ` : ''}
        <tr>
          <td colspan="2" style="padding-top:16px;">
            <p style="margin:0 0 8px 0;font-size:13px;color:${styles.BRAND_TEXT_MUTED};font-weight:600;">Project Scope & Specifications:</p>
            <div style="padding:16px;background:#0A0A14;border-radius:8px;border:1px solid #1E1E2F;color:${styles.BRAND_TEXT};font-size:14px;line-height:1.6;white-space:pre-wrap;">${message}</div>
          </td>
        </tr>
      </table>
    </div>

    <!-- Timeline SLA Alert -->
    <div style="padding:16px 20px;background:linear-gradient(135deg, rgba(108,59,244,0.1) 0%, rgba(168,85,247,0.1) 100%);border-left:4px solid ${styles.BRAND_PRIMARY};border-radius:8px;margin-bottom:32px;">
      <p style="margin:0;font-size:14px;color:#FFFFFF;line-height:1.6;font-weight:500;">
        ⚡ <strong>What happens next?</strong> Our technical architects are analyzing your specifications. We will reach back to you at your contact details with a detailed proposal and cost estimation within <strong>6 hours</strong>.
      </p>
    </div>

    <div style="text-align:center;margin-bottom:12px;">
      <a href="https://quintexx.com" style="${styles.primaryButton}">Visit Our Website →</a>
    </div>
  `;

  return emailLayout({
    preheader: `Thank you for choosing Quintexx, ${name}! Your booking is confirmed.`,
    content,
  });
}
