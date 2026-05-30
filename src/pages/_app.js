import { SessionProvider } from 'next-auth/react';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import '../styles/globals.css';

function PageLoader() {
  const [phase, setPhase] = useState('enter'); // enter → ripple → exit → done
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Phase 1: Logo appears (0–600ms)
    // Phase 2: Ripple expands (600ms–1400ms)
    // Phase 3: Slide up exit (1400ms–2000ms)
    const t1 = setTimeout(() => setPhase('ripple'), 600);
    const t2 = setTimeout(() => setPhase('exit'), 1500);
    const t3 = setTimeout(() => setShow(false), 2200);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  if (!show) return null;

  return (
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
        <div className="loaderTagline">Your vision. Our craft.</div>
        <div className="loaderBar">
          <div className="loaderBarFill" />
        </div>
      </div>
      <div className="loaderGrid" />
    </div>
  );
}

export default function App({ Component, pageProps: { session, ...pageProps } }) {
  const router = useRouter();
  const isHome = router.pathname === '/';

  return (
    <SessionProvider session={session}>
      {isHome && <PageLoader />}
      <Component {...pageProps} />
    </SessionProvider>
  );
}
