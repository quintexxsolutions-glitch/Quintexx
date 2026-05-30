/**
 * ─────────────────────────────────────────────────────────────
 *  Quintexx Solutions — Master Email Layout
 * ─────────────────────────────────────────────────────────────
 *  All email templates wrap their content inside this layout.
 *  Edit brand colours, logo, footer text, or social links here
 *  and every email type updates automatically.
 *
 *  To change the brand:
 *    1. Update BRAND_* constants below.
 *    2. All templates inherit the new values.
 * ─────────────────────────────────────────────────────────────
 */

// ── Brand tokens (single source of truth) ──────────────────
const BRAND_NAME = 'Quintexx Solutions';
const BRAND_TAGLINE = 'Your vision. Our craft. One result.';
const BRAND_URL = 'https://quintexx.com';
const BRAND_LOGO_URL = 'cid:brand_logo'; // Inline CID attachment for public/logo.png
const BRAND_PRIMARY = '#6C3BF4';    // Deep violet
const BRAND_PRIMARY_DARK = '#5228C6';
const BRAND_GRADIENT = 'linear-gradient(135deg, #6C3BF4 0%, #A855F7 50%, #EC4899 100%)';
const BRAND_BG = '#0A0A0A';
const BRAND_CARD_BG = '#141414';
const BRAND_TEXT = '#E4E4E7';
const BRAND_TEXT_MUTED = '#A1A1AA';
const BRAND_BORDER = '#27272A';

/**
 * Master email layout wrapper.
 * @param {Object}  opts
 * @param {string}  opts.preheader   – Hidden preheader text for inbox preview
 * @param {string}  opts.content     – The inner HTML body
 * @returns {string} Complete HTML email document
 */
export function emailLayout({ preheader = '', content }) {
  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="dark light" />
  <meta name="supported-color-schemes" content="dark light" />
  <title>${BRAND_NAME}</title>
  <!--[if mso]>
  <style>table,td{font-family:Arial,sans-serif !important;}</style>
  <![endif]-->
</head>
<body style="margin:0;padding:0;background:${BRAND_BG};font-family:'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased;">
  ${preheader ? `<div style="display:none;max-height:0;overflow:hidden;font-size:1px;line-height:1px;color:${BRAND_BG};">${preheader}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;</div>` : ''}

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND_BG};">
    <tr>
      <td align="center" style="padding:40px 16px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">
          
          <!-- ── Header with Logo ── -->
          <tr>
            <td align="center" style="padding:0 0 32px;">
              <table role="presentation" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding-right:12px;vertical-align:middle;">
                    <img src="${BRAND_LOGO_URL}" alt="${BRAND_NAME}" width="40" height="40"
                         style="width:40px;height:40px;border-radius:10px;display:block;" />
                  </td>
                  <td style="vertical-align:middle;">
                    <span style="font-size:22px;font-weight:700;color:#FFFFFF;letter-spacing:-0.5px;">${BRAND_NAME}</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ── Main Content Card ── -->
          <tr>
            <td style="background:${BRAND_CARD_BG};border:1px solid ${BRAND_BORDER};border-radius:16px;padding:40px 36px;">
              ${content}
            </td>
          </tr>

          <!-- ── Footer ── -->
          <tr>
            <td align="center" style="padding:32px 0 0;">
              <p style="margin:0 0 8px;font-size:13px;color:${BRAND_TEXT_MUTED};">${BRAND_TAGLINE}</p>
              <p style="margin:0 0 16px;font-size:12px;color:#52525B;">
                <a href="${BRAND_URL}" style="color:${BRAND_PRIMARY};text-decoration:none;">quintexx.com</a>
                &nbsp;&middot;&nbsp;
                <a href="mailto:${BRAND_NAME.toLowerCase().replace(/\s/g, '')}@gmail.com" style="color:${BRAND_PRIMARY};text-decoration:none;">Email Us</a>
              </p>
              <p style="margin:0;font-size:11px;color:#3F3F46;">
                © ${new Date().getFullYear()} ${BRAND_NAME}. All rights reserved.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

// ── Shared style helpers for inner templates ────────────────
export const styles = {
  heading: `margin:0 0 8px;font-size:24px;font-weight:700;color:#FFFFFF;line-height:1.3;`,
  subheading: `margin:0 0 24px;font-size:15px;color:${BRAND_TEXT_MUTED};line-height:1.6;`,
  paragraph: `margin:0 0 16px;font-size:15px;color:${BRAND_TEXT};line-height:1.7;`,
  mutedText: `font-size:13px;color:${BRAND_TEXT_MUTED};line-height:1.6;`,
  primaryButton: `display:inline-block;padding:14px 32px;background:${BRAND_PRIMARY};color:#FFFFFF;font-size:15px;font-weight:600;border-radius:10px;text-decoration:none;letter-spacing:0.3px;`,
  primaryButtonHover: BRAND_PRIMARY_DARK,
  codeBox: `display:inline-block;padding:16px 40px;background:#1E1E2E;border:2px dashed ${BRAND_BORDER};border-radius:12px;font-size:32px;font-weight:800;letter-spacing:8px;color:#FFFFFF;font-family:'Courier New',monospace;`,
  divider: `margin:24px 0;border:none;border-top:1px solid ${BRAND_BORDER};`,
  tableLabel: `padding:10px 0;color:${BRAND_TEXT_MUTED};font-size:13px;width:130px;vertical-align:top;`,
  tableValue: `padding:10px 0;color:#FFFFFF;font-size:14px;font-weight:500;`,
  gradientBanner: `padding:20px 24px;background:${BRAND_GRADIENT};border-radius:12px;text-align:center;`,
  BRAND_PRIMARY,
  BRAND_GRADIENT,
  BRAND_TEXT,
  BRAND_TEXT_MUTED,
  BRAND_BORDER,
};
