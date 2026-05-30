/**
 * ─────────────────────────────────────────────────────────────
 *  Email Templates — Barrel Export
 * ─────────────────────────────────────────────────────────────
 *  Import all templates from a single entry point:
 *    import { welcomeTemplate, otpTemplate } from '@/emails/templates';
 * ─────────────────────────────────────────────────────────────
 */

export { emailLayout, styles } from './layout';
export { welcomeTemplate } from './welcome';
export { reminderTemplate } from './reminder';
export { otpTemplate } from './otp';
export { passwordResetTemplate } from './password-reset';
export { contactFormTemplate, contactAutoReplyTemplate } from './contact-form';
export { adminNotificationTemplate } from './admin-notification';
export { userConfirmedTemplate, adminConfirmedTemplate } from './project-confirmed';

