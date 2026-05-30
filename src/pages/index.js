import Head from 'next/head';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import styles from './index.module.css';

const services = [
  { icon: '🌐', title: 'Web Development', desc: 'Beautiful, fast, and responsive websites tailored to your brand and goals.' },
  { icon: '📱', title: 'App Development', desc: 'Mobile and web apps built to scale — from MVP to full product.' },
  { icon: '🛡️', title: 'Maintenance & Support', desc: 'We keep your digital presence running smoothly, always.' },
];

const portfolio = [
  { id: 'little-tails', title: 'Little Tails Pet Clinic', category: 'Web Development', color: '#FFE4B5', desc: 'A premium veterinary care, pet food, and animal wellness clinic platform.', url: 'https://little-tails.vercel.app/' },
  { id: 'rcks-merch',   title: 'RCKS Merch',             category: 'E-commerce',      color: '#E0E8FF', desc: 'A sleek, modern e-commerce storefront for custom merchandise and apparel.', url: 'https://rcksmerchhh.vercel.app/' },
];

const founders = [
  { name: 'P S Harshavardhan',    role: 'Developer', linkedin: 'https://linkedin.com', initials: 'PH', color: '#E0E8FF' },
  { name: 'P Shiva Teja Yadav',   role: 'Developer', linkedin: 'https://linkedin.com', initials: 'PS', color: '#FFE4B5' },
  { name: 'N Rithwik Sai',        role: 'Tester',    linkedin: 'https://linkedin.com', initials: 'NR', color: '#D4F5E9' },
  { name: 'Kamal Sreekar Yadav',  role: 'Developer', linkedin: 'https://linkedin.com', initials: 'KS', color: '#FFE8E8' },
  { name: 'Vasireddy Mitesh Sai', role: 'Tester',    linkedin: 'https://linkedin.com', initials: 'VM', color: '#E8E0FF' },
];


export default function Home() {
  const router = useRouter();
  const { data: session } = useSession();
  const [loaded, setLoaded] = useState(false);

  // Auto-redirect to admin dashboard if already logged in as admin
  useEffect(() => {
    if (typeof window !== 'undefined' && sessionStorage.getItem('qx_admin')) {
      router.push('/admin');
    }
  }, [router]);

  /* ── page-open animation ── */
  useEffect(() => { setTimeout(() => setLoaded(true), 80); }, []);

  /* ── scroll reveal ── */
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const scrollTo = id => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth' }); };

  const handleServiceClick = title => {
    if (!session) {
      router.push('/login');
      return;
    }
    const slug = title === 'Web Development' ? 'web-development' : title === 'App Development' ? 'app-development' : 'maintenance-support';
    router.push(`/get-started?service=${slug}`);
  };

  return (
    <>
      <Head>
        <title>Quintexx — Your vision. Our craft. One result.</title>
        <meta name="description" content="Quintexx builds websites and apps for businesses of all sizes." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Navbar />

      {/* ── HERO ── */}
      <section className={`${styles.hero} ${loaded ? styles.heroLoaded : ''}`}>
        <div className={styles.heroBg}/>
        <div className="container">
          <div className={styles.heroBadge}>✦ Web & App development agency</div>
          <h1 className={styles.heroTitle}>
            We build the digital<br/>
            <span className="gradient-text">presence your business</span><br/>
            deserves.
          </h1>
          <p className={styles.heroSub}>
            Your vision. Our craft. One result. — From websites to apps,
            Quintexx delivers digital solutions that actually work.
          </p>
          <div className={styles.heroCtas}>
            <button onClick={() => router.push(session ? '/get-started' : '/login')} className="btn-primary"><span>Start your project →</span></button>
            <button onClick={() => scrollTo('portfolio')} className="btn-outline">See our work</button>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.stat}><strong>50+</strong><span>Projects delivered</span></div>
            <div className={styles.statDivider}/>
            <div className={styles.stat}><strong>100%</strong><span>Client satisfaction</span></div>
            <div className={styles.statDivider}/>
            <div className={styles.stat}><strong>24 hrs</strong><span>Average response</span></div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className={styles.services}>
        <div className="container">
          <div className={`${styles.sectionHead} reveal`}>
            <p className={styles.label}>What we do</p>
            <h2>Services built for <span className="gradient-text">real results</span></h2>
            <p className={styles.sectionSub}>Everything your business needs to succeed online — under one roof.</p>
          </div>
          <div className={styles.servicesGrid}>
            {services.map((s, i) => (
              <div key={i} className={`${styles.serviceCard} reveal reveal-delay-${i+1}`}>
                <div className={styles.serviceIcon}>{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <button onClick={() => handleServiceClick(s.title)} className={styles.serviceLink}>Get started →</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PORTFOLIO ── */}
      <section id="portfolio" className={styles.portfolio}>
        <div className="container">
          <div className={`${styles.sectionHead} reveal`}>
            <p className={styles.label}>Our work</p>
            <h2>Projects we are <span className="gradient-text">proud of</span></h2>
            <p className={styles.sectionSub}>Every project is built with intention, care, and a focus on results.</p>
          </div>
          <div className={styles.portfolioGrid}>
            {portfolio.map((p, i) => (
              <div key={i} className={`${styles.portfolioCard} reveal reveal-delay-${(i%3)+1}`}
                style={{ background: p.color }} onClick={() => window.open(p.url, '_blank', 'noopener,noreferrer')}>
                <div className={styles.portfolioInner}>
                  <span className={styles.portfolioCategory}>{p.category}</span>
                  <h3 className={styles.portfolioTitle}>{p.title}</h3>
                  <p className={styles.portfolioDesc}>{p.desc}</p>
                  <span className={styles.portfolioArrow}>View project →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOUNDERS ── */}
      <section id="founders" className={styles.foundersSection}>
        <div className="container">
          <div className={`${styles.sectionHead} reveal`}>
            <p className={styles.label}>The team</p>
            <h2>Meet the <span className="gradient-text">founders</span></h2>
            <p className={styles.sectionSub}>The people behind Quintexx — passionate about building great digital products.</p>
          </div>
          <div className={styles.foundersGrid}>
            {founders.map((f, i) => (
              <div key={i} className={`${styles.founderCard} reveal reveal-delay-${(i%5)+1}`}>
                <div className={styles.founderPhoto} style={{ background: f.color }}>
                  <span className={styles.founderInitials}>{f.initials}</span>
                </div>
                <h3 className={styles.founderName}>{f.name}</h3>
                <p className={styles.founderRole}>{f.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT SECTION ── */}
      <section id="contact" style={{
        padding: '80px 0 100px',
        background: '#FAF9F6',
        borderTop: '1px solid rgba(0, 0, 0, 0.05)',
        position: 'relative'
      }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <p style={{
              fontSize: '14px',
              fontWeight: 600,
              color: '#5B2EFF',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '8px'
            }}>Get in touch</p>
            <h2 style={{
              fontSize: 'clamp(2rem, 4vw, 2.75rem)',
              fontWeight: 700,
              color: '#000000',
              fontFamily: 'var(--font-display)',
              marginBottom: '1rem'
            }}>Contact Details</h2>
            <p style={{
              fontSize: '16px',
              color: '#888',
              maxWidth: '600px',
              margin: '0 auto'
            }}>We would love to build your next project. Connect with our founders and technical team directly.</p>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
            justifyContent: 'center',
            maxWidth: '900px',
            margin: '0 auto'
          }}>
            <div style={{
              background: '#ffffff',
              border: '1px solid rgba(0, 0, 0, 0.06)',
              borderRadius: '20px',
              padding: '2rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1.25rem',
              boxShadow: '0 10px 30px rgba(0,0,0,0.02)'
            }}>
              <span style={{ fontSize: '28px', background: 'rgba(91, 46, 255, 0.06)', width: '56px', height: '56px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>📧</span>
              <div style={{ textAlign: 'left' }}>
                <p style={{ fontSize: '12px', color: '#888', fontWeight: 600, textTransform: 'uppercase', margin: '0 0 4px 0' }}>Email Us</p>
                <a href="mailto:quintexxsolutions@gmail.com" style={{ fontSize: '18px', color: '#5B2EFF', fontWeight: 700, textDecoration: 'none' }}>quintexxsolutions@gmail.com</a>
              </div>
            </div>
            <div style={{
              background: '#ffffff',
              border: '1px solid rgba(0, 0, 0, 0.06)',
              borderRadius: '20px',
              padding: '2rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1.25rem',
              boxShadow: '0 10px 30px rgba(0,0,0,0.02)'
            }}>
              <span style={{ fontSize: '28px', background: 'rgba(0, 229, 204, 0.06)', width: '56px', height: '56px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>📞</span>
              <div style={{ textAlign: 'left' }}>
                <p style={{ fontSize: '12px', color: '#888', fontWeight: 600, textTransform: 'uppercase', margin: '0 0 4px 0' }}>Call Us</p>
                <a href="tel:9492794278" style={{ fontSize: '18px', color: '#00E5CC', fontWeight: 700, textDecoration: 'none' }}>9492794278</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
