/**
 * ─────────────────────────────────────────────────────────────
 *  Email Tester Page — /admin/email-tester
 * ─────────────────────────────────────────────────────────────
 *  Admin-only page for testing all email types. Sends real
 *  emails through the /api/send-email endpoint.
 *
 *  ⚠️  This page should only be accessible by admins in
 *  production. Add auth checks as needed.
 * ─────────────────────────────────────────────────────────────
 */

import { useState } from 'react';
import Head from 'next/head';
import { useEmail } from '../../lib/useEmail';

// ── Email type definitions for the tester UI ────────────────
const EMAIL_TYPES = [
  {
    type: 'welcome',
    label: '🎉 Welcome Email',
    description: 'Sent to new users upon sign-up.',
    fields: [
      { key: 'to', label: 'Recipient Email', placeholder: 'user@example.com', required: true },
      { key: 'name', label: 'User Name', placeholder: 'John Doe', required: true },
    ],
  },
  {
    type: 'otp',
    label: '🔐 OTP Verification',
    description: 'Sends a one-time verification code.',
    fields: [
      { key: 'to', label: 'Recipient Email', placeholder: 'user@example.com', required: true },
      { key: 'name', label: 'User Name', placeholder: 'John Doe', required: true },
      { key: 'otp', label: 'OTP Code', placeholder: '482917', required: true },
      { key: 'expiresIn', label: 'Expires In', placeholder: '10 minutes', required: false },
    ],
  },
  {
    type: 'password-reset',
    label: '🛡️ Password Reset',
    description: 'Sends a secure password reset link.',
    fields: [
      { key: 'to', label: 'Recipient Email', placeholder: 'user@example.com', required: true },
      { key: 'name', label: 'User Name', placeholder: 'John Doe', required: true },
      { key: 'resetUrl', label: 'Reset URL', placeholder: 'https://quintexx.com/reset?token=abc123', required: true },
      { key: 'expiresIn', label: 'Expires In', placeholder: '1 hour', required: false },
    ],
  },
  {
    type: 'reminder',
    label: '🔔 Reminder Email',
    description: 'Flexible reminder for follow-ups, payments, etc.',
    fields: [
      { key: 'to', label: 'Recipient Email', placeholder: 'user@example.com', required: true },
      { key: 'name', label: 'User Name', placeholder: 'John Doe', required: true },
      { key: 'reminderTitle', label: 'Reminder Title', placeholder: 'Project Update Due', required: true },
      { key: 'reminderBody', label: 'Reminder Body', placeholder: 'Your project milestone is due tomorrow...', required: true },
      { key: 'actionUrl', label: 'Action URL (optional)', placeholder: 'https://quintexx.com/dashboard', required: false },
      { key: 'actionLabel', label: 'Button Label (optional)', placeholder: 'View Dashboard', required: false },
    ],
  },
  {
    type: 'contact',
    label: '📩 Contact Form',
    description: 'Sends admin notification + auto-reply.',
    fields: [
      { key: 'name', label: 'Client Name', placeholder: 'Jane Smith', required: true },
      { key: 'email', label: 'Client Email', placeholder: 'jane@company.com', required: true },
      { key: 'phone', label: 'Phone (optional)', placeholder: '+91 98765 43210', required: false },
      { key: 'business', label: 'Business (optional)', placeholder: 'Acme Corp', required: false },
      { key: 'service', label: 'Service', placeholder: 'Web Development', required: false },
      { key: 'message', label: 'Message', placeholder: 'We need a new website...', required: true },
    ],
  },
  {
    type: 'admin-notification',
    label: '🚨 Admin Notification',
    description: 'Send a custom alert to admin.',
    fields: [
      { key: 'title', label: 'Alert Title', placeholder: 'New User Sign-Up', required: true },
      { key: 'body', label: 'Alert Body', placeholder: 'A new user just registered...', required: true },
      { key: 'subject', label: 'Subject (optional)', placeholder: 'Custom subject line', required: false },
    ],
  },
];

export default function EmailTester() {
  const { send, loading, success, error } = useEmail();
  const [selectedType, setSelectedType] = useState(EMAIL_TYPES[0]);
  const [formData, setFormData] = useState({});
  const [result, setResult] = useState(null);

  const handleTypeChange = (type) => {
    const found = EMAIL_TYPES.find((t) => t.type === type);
    setSelectedType(found);
    setFormData({});
    setResult(null);
  };

  const handleFieldChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult(null);
    try {
      const data = await send({ type: selectedType.type, ...formData });
      setResult({ success: true, message: data.message });
    } catch (err) {
      setResult({ success: false, message: err.message });
    }
  };

  return (
    <>
      <Head>
        <title>Email Tester — Quintexx Admin</title>
        <meta name="robots" content="noindex,nofollow" />
      </Head>

      <div style={pageStyles.wrapper}>
        <div style={pageStyles.container}>
          {/* Header */}
          <div style={pageStyles.header}>
            <h1 style={pageStyles.title}>📧 Email System Tester</h1>
            <p style={pageStyles.subtitle}>
              Test all email types in real-time. Emails will be sent to real addresses.
            </p>
          </div>

          {/* Type Selector */}
          <div style={pageStyles.typeGrid}>
            {EMAIL_TYPES.map((et) => (
              <button
                key={et.type}
                onClick={() => handleTypeChange(et.type)}
                style={{
                  ...pageStyles.typeCard,
                  ...(selectedType.type === et.type ? pageStyles.typeCardActive : {}),
                }}
              >
                <span style={pageStyles.typeLabel}>{et.label}</span>
                <span style={pageStyles.typeDesc}>{et.description}</span>
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={pageStyles.form}>
            <h2 style={pageStyles.formTitle}>{selectedType.label}</h2>

            {selectedType.fields.map((field) => (
              <div key={field.key} style={pageStyles.fieldGroup}>
                <label style={pageStyles.label}>
                  {field.label}
                  {field.required && <span style={{ color: '#EF4444' }}> *</span>}
                </label>
                {field.key === 'message' || field.key === 'reminderBody' || field.key === 'body' ? (
                  <textarea
                    value={formData[field.key] || ''}
                    onChange={(e) => handleFieldChange(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    required={field.required}
                    rows={4}
                    style={{ ...pageStyles.input, minHeight: '100px', resize: 'vertical' }}
                  />
                ) : (
                  <input
                    type={field.key.includes('email') || field.key === 'to' ? 'email' : 'text'}
                    value={formData[field.key] || ''}
                    onChange={(e) => handleFieldChange(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    required={field.required}
                    style={pageStyles.input}
                  />
                )}
              </div>
            ))}

            <button type="submit" disabled={loading} style={pageStyles.submitBtn}>
              {loading ? '⏳ Sending...' : '🚀 Send Test Email'}
            </button>
          </form>

          {/* Result */}
          {result && (
            <div
              style={{
                ...pageStyles.resultBox,
                borderColor: result.success ? '#22C55E' : '#EF4444',
                background: result.success ? 'rgba(34,197,94,0.08)' : 'rgba(239,68,68,0.08)',
              }}
            >
              <span style={{ fontSize: '20px' }}>{result.success ? '✅' : '❌'}</span>
              <span style={{ color: result.success ? '#86EFAC' : '#FCA5A5', fontWeight: 500 }}>
                {result.message}
              </span>
            </div>
          )}

          {/* Example fetch code */}
          <div style={pageStyles.codeBlock}>
            <p style={{ margin: '0 0 12px', fontSize: '13px', color: '#A1A1AA', fontWeight: 600 }}>
              📋 Example Frontend Fetch Request:
            </p>
            <pre style={pageStyles.pre}>
{`const res = await fetch('/api/send-email', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    type: '${selectedType.type}',
${selectedType.fields.map((f) => `    ${f.key}: '${f.placeholder}'`).join(',\n')}
  })
});

const data = await res.json();
console.log(data); // { success: true, message: '...' }`}
            </pre>
          </div>
        </div>
      </div>
    </>
  );
}

// ── Inline styles (self-contained, no external CSS needed) ──
const pageStyles = {
  wrapper: {
    minHeight: '100vh',
    background: '#0A0A0A',
    fontFamily: "'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    padding: '40px 16px',
  },
  container: {
    maxWidth: '720px',
    margin: '0 auto',
  },
  header: {
    textAlign: 'center',
    marginBottom: '36px',
  },
  title: {
    fontSize: '32px',
    fontWeight: 800,
    color: '#FFFFFF',
    margin: '0 0 8px',
    letterSpacing: '-0.5px',
  },
  subtitle: {
    fontSize: '15px',
    color: '#A1A1AA',
    margin: 0,
  },
  typeGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '12px',
    marginBottom: '32px',
  },
  typeCard: {
    display: 'flex',
    flexDirection: 'column',
    padding: '16px',
    background: '#141414',
    border: '1px solid #27272A',
    borderRadius: '12px',
    cursor: 'pointer',
    textAlign: 'left',
    transition: 'all 0.2s',
  },
  typeCardActive: {
    borderColor: '#6C3BF4',
    background: 'rgba(108, 59, 244, 0.08)',
    boxShadow: '0 0 0 1px #6C3BF4',
  },
  typeLabel: {
    fontSize: '14px',
    fontWeight: 600,
    color: '#FFFFFF',
    marginBottom: '4px',
  },
  typeDesc: {
    fontSize: '12px',
    color: '#71717A',
  },
  form: {
    background: '#141414',
    border: '1px solid #27272A',
    borderRadius: '16px',
    padding: '32px',
    marginBottom: '24px',
  },
  formTitle: {
    fontSize: '20px',
    fontWeight: 700,
    color: '#FFFFFF',
    margin: '0 0 24px',
  },
  fieldGroup: {
    marginBottom: '18px',
  },
  label: {
    display: 'block',
    fontSize: '13px',
    fontWeight: 600,
    color: '#A1A1AA',
    marginBottom: '6px',
  },
  input: {
    width: '100%',
    padding: '12px 16px',
    background: '#0A0A0A',
    border: '1px solid #27272A',
    borderRadius: '10px',
    color: '#FFFFFF',
    fontSize: '14px',
    fontFamily: 'inherit',
    outline: 'none',
    boxSizing: 'border-box',
  },
  submitBtn: {
    width: '100%',
    padding: '14px',
    background: '#6C3BF4',
    color: '#FFFFFF',
    fontSize: '15px',
    fontWeight: 600,
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    marginTop: '8px',
    fontFamily: 'inherit',
  },
  resultBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '16px 20px',
    border: '1px solid',
    borderRadius: '12px',
    marginBottom: '24px',
  },
  codeBlock: {
    background: '#141414',
    border: '1px solid #27272A',
    borderRadius: '12px',
    padding: '24px',
    marginBottom: '24px',
  },
  pre: {
    margin: 0,
    fontSize: '13px',
    color: '#A78BFA',
    lineHeight: 1.7,
    overflow: 'auto',
    whiteSpace: 'pre-wrap',
    fontFamily: "'Fira Code', 'Courier New', monospace",
  },
};
