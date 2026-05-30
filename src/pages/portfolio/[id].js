import Head from 'next/head';
import { useRouter } from 'next/router';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import styles from './portfolio.module.css';

const projects = {
  'bloom-bakery': {
    title: 'Bloom Bakery',
    category: 'Web Development',
    color: '#FFE4B5',
    year: '2024',
    duration: '3 weeks',
    desc: 'Bloom Bakery needed a warm, inviting online presence to showcase their handcrafted products and allow customers to place orders easily. We designed and built a fully responsive website that reflects the bakery\'s cozy brand identity.',
    challenge: 'The client had no existing digital presence and needed a site that felt personal and approachable, while also being easy for non-technical staff to manage.',
    solution: 'We built a custom Next.js website with a CMS-powered menu, online inquiry form, and Instagram feed integration. The warm color palette and hand-drawn style illustrations bring the brand to life.',
    results: ['300% increase in online inquiries', 'Launched in 3 weeks', 'Mobile-first design', 'Instagram integration'],
    stack: ['Next.js', 'CSS Modules', 'Contentful CMS', 'Vercel'],
    emoji: '🧁',
  },
  'novatech': {
    title: 'NovaTech Solutions',
    category: 'App Development',
    color: '#E0E8FF',
    year: '2024',
    duration: '6 weeks',
    desc: 'NovaTech required a powerful internal dashboard app to manage client projects, team tasks, and real-time analytics. We delivered a sleek, fast web application tailored to their workflow.',
    challenge: 'The team was using multiple disconnected tools — spreadsheets, email threads, and Trello — which made tracking projects a nightmare.',
    solution: 'We built a unified React dashboard with real-time task management, team collaboration features, and an analytics overview that pulls live data from their backend.',
    results: ['40% faster project delivery', 'Single unified platform', 'Real-time collaboration', 'Custom analytics dashboard'],
    stack: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    emoji: '💻',
  },
  'greenroute': {
    title: 'GreenRoute Logistics',
    category: 'Web Development',
    color: '#D4F5E9',
    year: '2024',
    duration: '4 weeks',
    desc: 'GreenRoute Logistics needed a professional website to attract enterprise clients and showcase their eco-friendly delivery network across South India.',
    challenge: 'The company had been operating without a website, losing potential B2B clients who couldn\'t verify their legitimacy online.',
    solution: 'We created a polished, professional website with service pages, a live route coverage map, client testimonials, and a custom quote request system.',
    results: ['First enterprise client signed within 2 months', '5x more inbound inquiries', 'Professional credibility established', 'Quote system saves 5hrs/week'],
    stack: ['Next.js', 'Tailwind CSS', 'Google Maps API', 'Netlify'],
    emoji: '🚛',
  },
  'artisan-coffee': {
    title: 'Artisan Coffee Co.',
    category: 'Web Development',
    color: '#FFE8E8',
    year: '2025',
    duration: '2 weeks',
    desc: 'Artisan Coffee Co. is a premium specialty coffee brand that needed a website as refined as their product. We built an elegant, minimal site that tells their story and drives online sales.',
    challenge: 'The brand had a strong offline identity but zero digital presence, missing out on a large audience of coffee enthusiasts shopping online.',
    solution: 'We designed a visually stunning website with a product showcase, brand story section, brew guides, and a seamless shop integration for their coffee subscriptions.',
    results: ['Launched online store in 2 weeks', '₹2L+ in first month sales', 'Subscription feature added', 'Brand story drove 60% more engagement'],
    stack: ['Next.js', 'Shopify Integration', 'CSS Modules', 'Vercel'],
    emoji: '☕',
  },
  'fintrack': {
    title: 'FinTrack Pro',
    category: 'App Development',
    color: '#E8E0FF',
    year: '2025',
    duration: '8 weeks',
    desc: 'FinTrack Pro is a personal finance tracking app that helps individuals and small business owners manage budgets, track expenses, and visualize their financial health in real time.',
    challenge: 'Most finance apps are either too complex for everyday users or too simple to be useful. The client wanted something in between — powerful but easy to use.',
    solution: 'We built a cross-platform mobile app with intuitive expense categorization, budget alerts, monthly reports, and beautiful charts — all with a clean, friendly interface.',
    results: ['500+ users in first month', '4.8 star rating', 'Average session time: 8 mins', 'Featured in local tech blog'],
    stack: ['React Native', 'Firebase', 'Expo', 'Chart.js'],
    emoji: '💰',
  },
  'urban-stays': {
    title: 'Urban Stays',
    category: 'Web + App',
    color: '#FFF4E0',
    year: '2025',
    duration: '10 weeks',
    desc: 'Urban Stays is a short-term property rental platform connecting property owners with travellers across Hyderabad. We built the full platform — web for hosts and a mobile app for guests.',
    challenge: 'The client had a business model ready but needed an entire platform built from scratch — host dashboard, guest app, booking system, and payment integration.',
    solution: 'We delivered a full-stack solution: a Next.js web platform for property hosts to list and manage bookings, and a React Native app for guests to browse, book, and pay — all integrated.',
    results: ['50+ properties listed at launch', 'Full booking & payment flow', 'Host + guest dual platform', 'Launched in 10 weeks'],
    stack: ['Next.js', 'React Native', 'Node.js', 'PostgreSQL', 'Razorpay'],
    emoji: '🏠',
  },
};

export default function PortfolioPage() {
  const router = useRouter();
  const { id } = router.query;
  const project = projects[id];

  if (!project) return null;

  return (
    <>
      <Head>
        <title>{project.title} — Quintexx</title>
        <meta name="description" content={project.desc} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Navbar />

      <div className={styles.page}>

        {/* HERO */}
        <div className={styles.hero} style={{ background: project.color }}>
          <div className={styles.container}>
            <button onClick={() => router.back()} className={styles.back}>← Back to projects</button>
            <div className={styles.heroEmoji}>{project.emoji}</div>
            <span className={styles.category}>{project.category}</span>
            <h1 className={styles.title}>{project.title}</h1>
            <div className={styles.meta}>
              <span>📅 {project.year}</span>
              <span>⏱ {project.duration}</span>
            </div>
          </div>
        </div>

        {/* CONTENT */}
        <div className={styles.content}>
          <div className={styles.container}>

            <div className={styles.grid}>
              <div className={styles.main}>

                <section className={styles.section}>
                  <h2>About the project</h2>
                  <p>{project.desc}</p>
                </section>

                <section className={styles.section}>
                  <h2>The challenge</h2>
                  <p>{project.challenge}</p>
                </section>

                <section className={styles.section}>
                  <h2>Our solution</h2>
                  <p>{project.solution}</p>
                </section>

              </div>

              <div className={styles.sidebar}>

                <div className={styles.sideCard}>
                  <h3>Results</h3>
                  <ul className={styles.results}>
                    {project.results.map((r, i) => (
                      <li key={i}>
                        <span className={styles.dot}/>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.sideCard}>
                  <h3>Tech stack</h3>
                  <div className={styles.stack}>
                    {project.stack.map((s, i) => (
                      <span key={i} className={styles.tag}>{s}</span>
                    ))}
                  </div>
                </div>

                <div className={styles.sideCard}>
                  <h3>Want something similar?</h3>
                  <p style={{ fontSize: '14px', color: '#888', marginBottom: '1rem' }}>
                    We would love to build your next project.
                  </p>
                  <button onClick={() => router.push('/#contact')} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    Get in touch →
                  </button>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>

      <Footer />
    </>
  );
}
