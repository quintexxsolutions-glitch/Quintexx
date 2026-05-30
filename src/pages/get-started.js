import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { useSession } from 'next-auth/react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import styles from '../styles/get-started.module.css';

const CATEGORIES = {
  'Web Development': [
    'E-commerce Website',
    'Corporate/Business Website',
    'Portfolio Website',
    'Blog/News Platform',
    'Landing Page',
    'Custom Web Application',
    'Other'
  ],
  'App Development': [
    'Mobile App (iOS / Android)',
    'SaaS / Web Platform',
    'Custom Software / Desktop App',
    'MVP (Minimum Viable Product)',
    'Other'
  ],
  'Maintenance & Support': [
    'Website Maintenance / Updates',
    'App Updates / Bug Fixes',
    'Server Setup & Migration',
    'Security Audits & SEO Optimizations',
    'Monthly Retainer Support',
    'Other'
  ]
};

export default function GetStarted() {
  const router = useRouter();
  const { data: session, status } = useSession();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login?callbackUrl=/get-started');
    }
  }, [status, router]);

  // Premium, state-of-the-art session loader
  if (status === 'loading') {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh', 
        background: '#030303', 
        color: '#ffffff', 
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' 
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ 
            width: '40px', 
            height: '40px', 
            border: '3px solid rgba(255,255,255,0.05)', 
            borderTop: '3px solid #5B2EFF', 
            borderRadius: '50%', 
            animation: 'spin 1s linear infinite',
            margin: '0 auto 15px'
          }} />
          <p style={{ fontSize: '14px', letterSpacing: '0.05em', color: '#888' }}>Verifying session...</p>
          <style>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      </div>
    );
  }

  // If unauthenticated, render nothing while redirecting
  if (status === 'unauthenticated') {
    return null;
  }
  
  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [business, setBusiness] = useState('');
  const [service, setService] = useState('Web Development');
  const [category, setCategory] = useState('');
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState('');

  // Animation and modal states
  const [submitting, setSubmitting] = useState(false);
  const [phase, setPhase] = useState('enter'); // enter → ripple → exit → done
  const [submitted, setSubmitted] = useState(false);

  // Pre-select service from URL query parameters
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qService = params.get('service');
    if (qService) {
      if (qService === 'web-development') {
        setService('Web Development');
      } else if (qService === 'app-development') {
        setService('App Development');
      } else if (qService === 'maintenance-support') {
        setService('Maintenance & Support');
      }
    }
  }, []);

  // Update default category when service changes
  useEffect(() => {
    if (CATEGORIES[service]) {
      setCategory(CATEGORIES[service][0]);
    }
  }, [service]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Play splash screen loader
    setSubmitting(true);
    setPhase('enter');

    const startTime = Date.now();

    // Format budget to always include Indian Rupee symbol
    const formattedBudget = budget ? (budget.trim().startsWith('₹') ? budget.trim() : `₹${budget.trim()}`) : 'Not specified';

    // Compile categories, budget, and custom notes into the message field for DB/admin compatibility
    const compiledMessage = `Website/App Category:\n${category}\n\nEstimated Budget:\n${formattedBudget}\n\nProject Details:\n${message}`;

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone: phone || null,
          business: business || null,
          service,
          message: compiledMessage
        })
      });

      // Calculate how long API call took to preserve animation flow (minimum 2.2s loader)
      const apiDuration = Date.now() - startTime;
      const delayTime = Math.max(2200 - apiDuration, 0);

      setTimeout(() => {
        setPhase('ripple');
        setTimeout(() => {
          setPhase('exit');
          setTimeout(() => {
            setSubmitting(false);
            if (res.ok) {
              setSubmitted(true);
            } else {
              alert('Something went wrong. Please try again or contact us directly.');
            }
          }, 700); // Wait for exit slide transition to finish
        }, 800); // Ripple play duration
      }, delayTime);

    } catch (err) {
      setSubmitting(false);
      alert('Network error. Please try again.');
    }
  };

  return (
    <>
      <Head>
        <title>Start Your Project — Quintexx</title>
        <meta name="description" content="Submit your project request to Quintexx and we will get back to you within 6 hours." />
      </Head>

      <Navbar />

      <main className={styles.getStartedPage}>
        <div className="container">
          <div className={styles.layoutGrid}>
            
            {/* Left Column: Info Content */}
            <div className={styles.infoSection}>
              <span className={styles.badge}>✦ Get Started</span>
              <h1 className={styles.title}>
                Let us build your<br />
                <span className="gradient-text">digital craft</span>
              </h1>
              <p className={styles.description}>
                Tell us about your company and project requirements. Our engineering team will review your enquiry and reach out within 6 hours.
              </p>

              <div className={styles.featuresList}>
                <div className={styles.featureItem}>
                  <span className={styles.featureIcon}>⚡</span>
                  <div className={styles.featureText}>
                    <h3>6-Hour Response SLA</h3>
                    <p>We analyze submissions promptly to provide initial assessments in record time.</p>
                  </div>
                </div>
                <div className={styles.featureItem}>
                  <span className={styles.featureIcon}>🛠️</span>
                  <div className={styles.featureText}>
                    <h3>Tailored Capabilities</h3>
                    <p>Our tools and architectures are customized to target your specific user bases.</p>
                  </div>
                </div>
                <div className={styles.featureItem}>
                  <span className={styles.featureIcon}>🤝</span>
                  <div className={styles.featureText}>
                    <h3>Direct Developer Contact</h3>
                    <p>Skip the accounts reps and consult directly with technical builders.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Premium Form */}
            <div className={styles.formCard}>
              <form onSubmit={handleSubmit}>
                <div className={styles.formGroup} style={{ marginBottom: '1.25rem' }}>
                  <label htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={styles.inputField}
                    placeholder="E.g. John Doe"
                    required
                  />
                </div>

                <div className={styles.formRow} style={{ marginBottom: '1.25rem' }}>
                  <div className={styles.formGroup}>
                    <label htmlFor="business">Company / Office Name</label>
                    <input
                      type="text"
                      id="business"
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      className={styles.inputField}
                      placeholder="E.g. Acme Corp"
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="service">Service Needed</label>
                    <select
                      id="service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className={styles.selectField}
                    >
                      <option value="Web Development">Web Development</option>
                      <option value="App Development">App Development</option>
                      <option value="Maintenance & Support">Maintenance & Support</option>
                    </select>
                  </div>
                </div>

                <div className={styles.formRow} style={{ marginBottom: '1.25rem' }}>
                  <div className={styles.formGroup}>
                    <label htmlFor="email">Contact Email</label>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={styles.inputField}
                      placeholder="E.g. john@acme.com"
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="phone">Phone Number (Optional)</label>
                    <input
                      type="tel"
                      id="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={styles.inputField}
                      placeholder="E.g. +91 98765 43210"
                    />
                  </div>
                </div>

                <div className={styles.formRow} style={{ marginBottom: '1.25rem' }}>
                  <div className={styles.formGroup}>
                    <label htmlFor="category">Website/App Category</label>
                    <select
                      id="category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className={styles.selectField}
                    >
                      {CATEGORIES[service] && CATEGORIES[service].map((cat, idx) => (
                        <option key={idx} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="budget">Estimated Budget (₹, Optional)</label>
                    <input
                      type="text"
                      id="budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className={styles.inputField}
                      placeholder="E.g. ₹20,000"
                    />
                  </div>
                </div>

                <div className={styles.formGroup} style={{ marginBottom: '1.5rem' }}>
                  <label htmlFor="message">Tell Us About Your Project</label>
                  <textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={styles.textareaField}
                    rows={4}
                    placeholder="Explain the features, deadlines, or scope of your project..."
                    required
                  />
                </div>

                <button type="submit" className="btn-primary styles.submitBtn" style={{ width: '100%' }}>
                  <span>Submit Service Request →</span>
                </button>
              </form>
            </div>

          </div>
        </div>
      </main>

      {/* ── Submitting Loader Splash Screen ── */}
      {submitting && (
        <div className={`pageLoader ${phase}`}>
          <div className="loaderRipple" />
          <div className="loaderRipple loaderRipple2" />
          <div className="loaderRipple loaderRipple3" />
          <div className="loaderContent">
            <div className="loaderLogo" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <div className="loaderIconContainer">
                <img src="/logo.png" alt="Quintexx Solutions" className="loaderIcon" />
              </div>
              <span className="loaderName" style={{ fontSize: '2.8rem', fontWeight: 700 }}>Quintexx Solutions</span>
            </div>
            <div className="loaderTagline">Processing your request...</div>
            <div className="loaderBar">
              <div className="loaderBarFill" />
            </div>
          </div>
          <div className="loaderGrid" />
        </div>
      )}

      {/* ── Success Modal Popup ── */}
      {submitted && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalCard}>
            <div className={styles.modalSuccessIcon}>🚀</div>
            <h2 className={styles.modalTitle}>Request Submitted!</h2>
            <p className={styles.modalMsg}>
              Thank you for choosing Quintexx. Our engineering team is reviewing your project details. We will contact you at your email or phone within <strong>6 hours</strong>.
            </p>

            <div className={styles.summaryBox}>
              <div className={styles.summaryRow}>
                <span className={styles.summaryLabel}>Client:</span>
                <span className={styles.summaryValue}>{name}</span>
              </div>
              {business && (
                <div className={styles.summaryRow}>
                  <span className={styles.summaryLabel}>Company:</span>
                  <span className={styles.summaryValue}>{business}</span>
                </div>
              )}
              <div className={styles.summaryRow}>
                <span className={styles.summaryLabel}>Service Type:</span>
                <span className={styles.summaryValue}>{service}</span>
              </div>
              <div className={styles.summaryRow}>
                <span className={styles.summaryLabel}>Category:</span>
                <span className={styles.summaryValue}>{category}</span>
              </div>
              {budget && (
                <div className={styles.summaryRow}>
                  <span className={styles.summaryLabel}>Estimated Budget:</span>
                  <span className={styles.summaryValue}>{budget.trim().startsWith('₹') ? budget.trim() : `₹${budget.trim()}`}</span>
                </div>
              )}
            </div>

            <button onClick={() => router.push('/')} className="btn-primary styles.modalBtn" style={{ width: '100%' }}>
              <span>Back to Home</span>
            </button>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
