import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <div className={styles.logoIconContainer}>
            <img src="/logo.png" alt="Quintexx Solutions" className={styles.logoIcon} />
          </div>
          <span>Quintexx Solutions</span>
        </div>
        <p className={styles.tagline}>Your vision. Our craft. One result.</p>
        <div className={styles.links}>
          <a href="#services">Services</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#blog">Blog</a>
          <a href="/get-started">Contact</a>
        </div>
        <p className={styles.copy}>© {new Date().getFullYear()} Quintexx. All rights reserved.</p>
      </div>
    </footer>
  );
}
