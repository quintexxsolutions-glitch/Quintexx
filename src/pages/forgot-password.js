import { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import styles from './login/login.module.css';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState('email'); // email → otp → newpass → done
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState({ email: '', otp: '', newPassword: '', confirmPassword: '' });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  // Step 1: Send OTP to email
  const handleSendOTP = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.email })
      });

      const data = await res.json();
      setLoading(false);

      if (!res.ok) {
        return setError(data.error || 'Failed to send OTP');
      }

      setSuccess('OTP sent to your email! Check your inbox.');
      setTimeout(() => {
        setStep('otp');
        setSuccess('');
      }, 1500);
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Something went wrong');
    }
  };

  // Step 2: Verify OTP and reset password
  const handleResetPassword = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (form.newPassword !== form.confirmPassword) {
      return setError('Passwords do not match');
    }

    if (form.newPassword.length < 6) {
      return setError('Password must be at least 6 characters');
    }

    setLoading(true);

    try {
      const res = await fetch('/api/auth/verify-otp-reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: form.email,
          otp: form.otp,
          newPassword: form.newPassword
        })
      });

      const data = await res.json();
      setLoading(false);

      if (!res.ok) {
        return setError(data.error || 'Failed to reset password');
      }

      setSuccess('Password reset successful!');
      setTimeout(() => {
        router.push('/login');
      }, 1500);
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Something went wrong');
    }
  };

  return (
    <>
      <Head><title>Forgot Password — Quintexx</title></Head>
      <div className={styles.page}>
        <div className={styles.left}>
          <button className={styles.logoBtn} onClick={() => router.push('/')}>
            <svg width="40" height="40" viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="18" r="18" fill="url(#llg)"/>
              <circle cx="18" cy="18" r="12" fill="#0D0D0D"/>
              <circle cx="18" cy="18" r="8" fill="none" stroke="url(#llg2)" strokeWidth="2"/>
              <rect x="22" y="22" width="10" height="3" rx="1.5" fill="url(#llg)" transform="rotate(-42 22 22)"/>
              <defs>
                <linearGradient id="llg" x1="0" y1="0" x2="36" y2="36"><stop offset="0%" stopColor="#5B2EFF"/><stop offset="100%" stopColor="#00E5CC"/></linearGradient>
                <linearGradient id="llg2" x1="0" y1="0" x2="36" y2="36"><stop offset="0%" stopColor="#5B2EFF"/><stop offset="100%" stopColor="#00E5CC"/></linearGradient>
              </defs>
            </svg>
            <span>Quintexx</span>
          </button>
          <div className={styles.leftContent}>
            <h1 className={styles.leftTitle}>Reset your password</h1>
            <p className={styles.leftSub}>Enter your email and follow the steps to create a new password.</p>
          </div>
          <p className={styles.leftFooter}>© {new Date().getFullYear()} Quintexx. All rights reserved.</p>
        </div>

        <div className={styles.right}>
          <div className={styles.card}>
            <div style={{ marginBottom: '24px', textAlign: 'center' }}>
              <button
                className={styles.logoBtn}
                onClick={() => router.push('/login')}
                style={{ margin: '0 auto', display: 'inline-flex' }}
              >
                ← Back to Login
              </button>
            </div>

            <h2 className={styles.cardTitle}>Reset Your Password</h2>

            {success && <div className={styles.successMsg}>{success}</div>}
            {error && <div className={styles.errorMsg}>{error}</div>}

            {/* Step 1: Email */}
            {step === 'email' && (
              <form onSubmit={handleSendOTP} className={styles.form}>
                <div className={styles.field}>
                  <label>Email Address</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={e => set('email', e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className={styles.submitBtn} disabled={loading}>
                  {loading ? 'Sending OTP...' : 'Send OTP →'}
                </button>
              </form>
            )}

            {/* Step 2: OTP Verification */}
            {step === 'otp' && (
              <form onSubmit={() => setStep('newpass')} className={styles.form}>
                <div className={styles.field}>
                  <label>Email</label>
                  <input type="email" value={form.email} disabled style={{ opacity: 0.6 }} />
                </div>
                <div className={styles.field}>
                  <label>Enter OTP (6 digits)</label>
                  <input
                    type="text"
                    placeholder="123456"
                    maxLength="6"
                    value={form.otp}
                    onChange={e => set('otp', e.target.value.replace(/\D/g, ''))}
                    required
                  />
                  <small style={{ color: '#888', marginTop: '4px' }}>Check your email for the OTP code. Valid for 10 minutes.</small>
                </div>
                <button type="submit" className={styles.submitBtn} disabled={form.otp.length !== 6}>
                  Verify OTP →
                </button>
                <button
                  type="button"
                  className={styles.submitBtn}
                  style={{ marginTop: '8px', background: '#333' }}
                  onClick={() => setStep('email')}
                >
                  ← Back
                </button>
              </form>
            )}

            {/* Step 3: New Password */}
            {step === 'newpass' && (
              <form onSubmit={handleResetPassword} className={styles.form}>
                <div className={styles.field}>
                  <label>Email</label>
                  <input type="email" value={form.email} disabled style={{ opacity: 0.6 }} />
                </div>
                <div className={styles.field}>
                  <label>New Password</label>
                  <input
                    type="password"
                    placeholder="Min. 6 characters"
                    value={form.newPassword}
                    onChange={e => set('newPassword', e.target.value)}
                    required
                    minLength={6}
                  />
                </div>
                <div className={styles.field}>
                  <label>Confirm Password</label>
                  <input
                    type="password"
                    placeholder="Confirm your password"
                    value={form.confirmPassword}
                    onChange={e => set('confirmPassword', e.target.value)}
                    required
                    minLength={6}
                  />
                </div>
                <button type="submit" className={styles.submitBtn} disabled={loading}>
                  {loading ? 'Resetting...' : 'Reset Password →'}
                </button>
                <button
                  type="button"
                  className={styles.submitBtn}
                  style={{ marginTop: '8px', background: '#333' }}
                  onClick={() => setStep('otp')}
                >
                  ← Back
                </button>
              </form>
            )}

            <p style={{ textAlign: 'center', marginTop: '16px', color: '#888', fontSize: '14px' }}>
              Remember your password?{' '}
              <a href="/login" style={{ color: '#6C3BF4', textDecoration: 'none', fontWeight: 'bold' }}>
                Log in here
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
