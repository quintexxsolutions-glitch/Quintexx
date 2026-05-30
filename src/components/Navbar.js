import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useSession, signOut } from 'next-auth/react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const { data: session } = useSession();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = async () => {
    setMenuOpen(false);
    await signOut({ redirect: true, callbackUrl: '/' });
  };

  const scrollTo = id => {
    setMenuOpen(false);
    if (id === 'contact') {
      if (router.pathname !== '/') {
        router.push('/#contact');
      } else {
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    if (router.pathname !== '/') { router.push(`/#${id}`); return; }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Nav links differ based on auth state
  // Logged out: Services, Portfolio, Team, Login
  // Logged in:  Services, Portfolio, Team, Contact
  const navLinks = session
    ? ['services', 'portfolio', 'founders', 'contact']
    : ['services', 'portfolio', 'founders'];

  const navLabel = id => {
    if (id === 'founders') return 'Team';
    return id.charAt(0).toUpperCase() + id.slice(1);
  };

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <button className={styles.logo} onClick={() => router.push('/')}>
          <div className={styles.logoIconContainer}>
            <img src="/logo.png" alt="Quintexx Solutions" className={styles.logoIcon} />
          </div>
          <span>Quintexx Solutions</span>
        </button>

        <ul className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
          {navLinks.map(id => (
            <li key={id}>
              <button onClick={() => scrollTo(id)} className={styles.navLink}>{navLabel(id)}</button>
            </li>
          ))}
          {/* Login/Logout link shown in mobile menu */}
          {!session ? (
            <li className={styles.mobileOnly}>
              <button onClick={() => { setMenuOpen(false); router.push('/login'); }} className={styles.navLink}>Login</button>
            </li>
          ) : (
            <li className={styles.mobileOnly}>
              <button onClick={handleLogout} className={styles.navLink}>Logout</button>
            </li>
          )}
        </ul>

        <div className={styles.navActions}>
          {session ? (
            <>
              <button className={styles.loginBtn} onClick={() => scrollTo('contact')}>Contact</button>
              <button className={styles.dashboardBtn} onClick={handleLogout}>Log out</button>
            </>
          ) : (
            <>
              <button className={styles.loginBtn} onClick={() => router.push('/login')}>Log in</button>
              <button className={styles.cta} onClick={() => router.push('/login?callbackUrl=/get-started')}>Get started</button>
            </>
          )}
        </div>

        <button className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span/><span/><span/>
        </button>
      </div>
    </nav>
  );
}
