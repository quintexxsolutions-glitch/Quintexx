import { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { signIn } from 'next-auth/react';
import styles from './login.module.css';

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleLogin = async e => {
    e.preventDefault(); setError(''); setLoading(true);
    const res = await signIn('credentials', { email: form.email, password: form.password, redirect: false });
    setLoading(false);
    if (res?.error) return setError(res.error);
    
    if (form.email.toLowerCase().trim() === 'quintexxsolutions@gmail.com') {
      sessionStorage.setItem('qx_admin', form.password);
      router.push('/admin');
    } else {
      router.push('/');
    }
  };

  const handleSignup = async e => {
    e.preventDefault(); setError(''); setLoading(true);
    const res = await fetch('/api/auth/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: form.name, email: form.email, password: form.password }) });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) return setError(data.error);
    setSuccess('Account created! You can now log in.');
    setMode('login');
  };

  const switchMode = m => { setMode(m); setError(''); setSuccess(''); };

  return (
    <>
      <Head><title>{mode === 'signup' ? 'Sign Up' : 'Log In'} — Quintexx</title></Head>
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
            <h1 className={styles.leftTitle}>Your projects,<br/>all in one place.</h1>
            <p className={styles.leftSub}>Track your project status, communicate with our team, and stay updated — all from your personal client portal.</p>
            <div className={styles.features}>
              <div className={styles.feature}><span>✦</span> Track enquiry & project status</div>
              <div className={styles.feature}><span>✦</span> View project timeline</div>
              <div className={styles.feature}><span>✦</span> Message the Quintexx team</div>
              <div className={styles.feature}><span>✦</span> Download invoices & reports</div>
            </div>
          </div>
          <p className={styles.leftFooter}>© {new Date().getFullYear()} Quintexx. All rights reserved.</p>
        </div>

        <div className={styles.right}>
          <div className={styles.card}>
            <div className={styles.tabs}>
              <button className={`${styles.tab} ${mode==='login'?styles.tabActive:''}`} onClick={()=>switchMode('login')}>Log in</button>
              <button className={`${styles.tab} ${mode==='signup'?styles.tabActive:''}`} onClick={()=>switchMode('signup')}>Sign up</button>
            </div>

            <h2 className={styles.cardTitle}>{mode==='login'?'Welcome back 👋':'Create your account'}</h2>

            {success && <div className={styles.successMsg}>{success}</div>}
            {error   && <div className={styles.errorMsg}>{error}</div>}

            {mode === 'login' && (
              <form onSubmit={handleLogin} className={styles.form}>
                <div className={styles.field}><label>Email</label><input type="email" placeholder="you@example.com" value={form.email} onChange={e=>set('email',e.target.value)} required /></div>
                <div className={styles.field}><label>Password</label><input type="password" placeholder="Your password" value={form.password} onChange={e=>set('password',e.target.value)} required /></div>
                <button type="submit" className={styles.submitBtn} disabled={loading}>{loading?'Logging in...':'Log in →'}</button>
                <p style={{ textAlign: 'center', marginTop: '12px', fontSize: '14px' }}>
                  <a href="/forgot-password" style={{ color: '#6C3BF4', textDecoration: 'none' }}>Forgot password?</a>
                </p>
              </form>
            )}

            {mode === 'signup' && (
              <form onSubmit={handleSignup} className={styles.form}>
                <div className={styles.field}><label>Full name</label><input type="text" placeholder="Your full name" value={form.name} onChange={e=>set('name',e.target.value)} required /></div>
                <div className={styles.field}><label>Email</label><input type="email" placeholder="you@example.com" value={form.email} onChange={e=>set('email',e.target.value)} required /></div>
                <div className={styles.field}><label>Password</label><input type="password" placeholder="Min. 6 characters" value={form.password} onChange={e=>set('password',e.target.value)} required minLength={6} /></div>
                <button type="submit" className={styles.submitBtn} disabled={loading}>{loading?'Creating account...':'Create account →'}</button>
                <p className={styles.terms}>By signing up you agree to our <a href="#">Terms</a> and <a href="#">Privacy Policy</a>.</p>
              </form>
            )}

          </div>
        </div>

      </div>
    </>
  );
}
