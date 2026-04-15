// ============================================================
// WanderLog — Landing Page
// ============================================================
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin, Camera, CloudOff, Shield, Smartphone, Share2,
  Check, ArrowRight, Star, Compass, Zap
} from 'lucide-react';
import styles from './Landing.module.css';

const features = [
  { icon: MapPin, title: 'Pin Every Moment', desc: 'Tag journal entries to exact locations. Watch your map fill with memories as you explore.' },
  { icon: Camera, title: 'Photo Journals', desc: 'Upload, compress, and beautifully display your travel photos alongside your story.' },
  { icon: CloudOff, title: 'Offline First', desc: 'Works without internet. Write in the mountains, sync when you\'re back in civilization.' },
  { icon: Shield, title: 'Your Data, Locally', desc: 'Everything lives on your device. No cloud accounts, no surveillance, just your memories.' },
  { icon: Smartphone, title: 'Mobile Native', desc: 'Designed for phones first. Swipe, tap, and journal one-handed on the trail.' },
  { icon: Share2, title: 'Export & Share', desc: 'Export your entire journal as JSON or share individual trips with fellow travelers.' },
];

const testimonials = [
  { name: 'Priya Sharma', role: 'Solo Backpacker', text: 'Finally an app that works on my Himalayan treks. Wrote my entire Hampta Pass diary offline.', initials: 'PS' },
  { name: 'Arjun Mehta', role: 'Travel Vlogger', text: 'I use WanderLog to plan my shot lists and journal my experiences. The map view is incredible.', initials: 'AM' },
  { name: 'Sneha Reddy', role: 'Weekend Explorer', text: 'So much better than random Google Docs. My travel memories are finally organized beautifully.', initials: 'SR' },
];

const pricingPlans = [
  {
    name: 'Free',
    price: '₹0',
    period: 'forever',
    features: ['5 trips', '10 photos per entry', 'Map view', 'Offline support', 'JSON export'],
    cta: 'Start Free',
    featured: false,
  },
  {
    name: 'Explorer',
    price: '₹299',
    period: '/year',
    features: ['Unlimited trips', 'Unlimited photos', 'Advanced stats', 'Priority support', 'PDF export', 'Trip sharing'],
    cta: 'Go Explorer',
    featured: true,
  },
  {
    name: 'Wanderer',
    price: '₹799',
    period: '/year',
    features: ['Everything in Explorer', 'Cloud backup', 'Printed trip books', 'AI trip narratives', 'Multi-device sync', 'Early features'],
    cta: 'Go Wanderer',
    featured: false,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className={styles.landing}>
      {/* Nav */}
      <nav className={styles.nav}>
        <div className={styles.navLogo}>
          <div className={styles.navLogoIcon}>W</div>
          <span>WanderLog</span>
        </div>
        <div className={styles.navLinks}>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#testimonials">Stories</a>
        </div>
        <div className={styles.navActions}>
          <button className={styles.navCta} onClick={() => navigate('/app')}>
            Open App <ArrowRight size={16} />
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroOrbs}>
          <div className={`${styles.orb} ${styles.orb1}`} />
          <div className={`${styles.orb} ${styles.orb2}`} />
          <div className={`${styles.orb} ${styles.orb3}`} />
        </div>

        <motion.div
          className={styles.heroContent}
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div className={styles.heroBadge} variants={fadeUp}>
            <span className={styles.badgeDot} />
            Your personal travel companion
          </motion.div>

          <motion.h1 className={styles.heroTitle} variants={fadeUp}>
            Every Journey{' '}
            <span className={styles.gradientText}>Deserves</span>
            <br />a Beautiful Story
          </motion.h1>

          <motion.p className={styles.heroSubtitle} variants={fadeUp}>
            The offline-first travel diary for trekkers, vloggers, and adventurers.
            Capture locations, photos, and memories — beautifully preserved forever.
          </motion.p>

          <motion.div className={styles.heroActions} variants={fadeUp}>
            <button className={styles.btnPrimary} onClick={() => navigate('/app')}>
              Start Your Diary <ArrowRight size={18} />
            </button>
            <button className={styles.btnSecondary} onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}>
              See Features
            </button>
          </motion.div>

          <motion.div className={styles.heroStats} variants={fadeUp}>
            <div className={styles.heroStat}>
              <span className={styles.heroStatVal}>100%</span>
              <span className={styles.heroStatLabel}>Offline</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.heroStatVal}>0</span>
              <span className={styles.heroStatLabel}>Server Cost</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.heroStatVal}>∞</span>
              <span className={styles.heroStatLabel}>Memories</span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className={styles.features}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>Features</span>
          <h2 className={styles.sectionTitle}>Built for Real Travelers</h2>
          <p className={styles.sectionDesc}>Not another planning app. WanderLog is where you preserve the story after the trip.</p>
        </div>
        <div className={styles.featuresGrid}>
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className={styles.featureCard}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              custom={i}
              variants={fadeUp}
            >
              <div className={styles.featureIcon}>
                <f.icon size={22} />
              </div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className={styles.howItWorks}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>How It Works</span>
          <h2 className={styles.sectionTitle}>Three Steps to Forever</h2>
        </div>
        <div className={styles.steps}>
          {[
            { num: '01', title: 'Create a Trip', desc: 'Name it, set dates, pick a type. Your adventure starts here.' },
            { num: '02', title: 'Journal Daily', desc: 'Add entries with photos, locations, moods. Write as much or as little as you want.' },
            { num: '03', title: 'Relive & Share', desc: 'Browse your map, scroll your gallery, export your stories.' },
          ].map((s, i) => (
            <motion.div
              key={s.num}
              className={styles.step}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              variants={fadeUp}
            >
              <div className={styles.stepNum}>{s.num}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className={styles.testimonials}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>Stories</span>
          <h2 className={styles.sectionTitle}>Loved by Travelers</h2>
        </div>
        <div className={styles.testimonialsGrid}>
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className={styles.testimonialCard}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              variants={fadeUp}
            >
              <div className={styles.testimonialStars}>
                {[...Array(5)].map((_, j) => <Star key={j} size={14} fill="var(--accent)" stroke="var(--accent)" />)}
              </div>
              <p className={styles.testimonialText}>"{t.text}"</p>
              <div className={styles.testimonialAuthor}>
                <div className={styles.testimonialAvatar}>{t.initials}</div>
                <div>
                  <div className={styles.testimonialName}>{t.name}</div>
                  <div className={styles.testimonialRole}>{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className={styles.pricing}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>Pricing</span>
          <h2 className={styles.sectionTitle}>Simple, Honest Pricing</h2>
          <p className={styles.sectionDesc}>Start free. Upgrade when you need more.</p>
        </div>
        <div className={styles.pricingGrid}>
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.name}
              className={`${styles.pricingCard} ${plan.featured ? styles.pricingFeatured : ''}`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              variants={fadeUp}
            >
              {plan.featured && <div className={styles.pricingPopular}>Most Popular</div>}
              <h3 className={styles.pricingName}>{plan.name}</h3>
              <div className={styles.pricingPrice}>{plan.price}</div>
              <div className={styles.pricingPeriod}>{plan.period}</div>
              <ul className={styles.pricingFeatures}>
                {plan.features.map(f => (
                  <li key={f}><Check size={16} /> {f}</li>
                ))}
              </ul>
              <button
                className={plan.featured ? styles.btnPrimary : styles.btnSecondary}
                style={{ width: '100%' }}
                onClick={() => navigate('/app')}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <motion.div
          className={styles.ctaBox}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2>Ready to Start Your Journey?</h2>
          <p>Join thousands of travelers who preserve their memories beautifully.</p>
          <button className={styles.btnPrimary} onClick={() => navigate('/app')}>
            Open WanderLog <ArrowRight size={18} />
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerBrand}>
            <div className={styles.navLogo}>
              <div className={styles.navLogoIcon}>W</div>
              <span>WanderLog</span>
            </div>
            <p>Your journeys, beautifully preserved. Built with ❤️ for the travel community.</p>
          </div>
          <div className={styles.footerGroup}>
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#testimonials">Stories</a>
          </div>
          <div className={styles.footerGroup}>
            <h4>Resources</h4>
            <a href="#">Blog</a>
            <a href="#">Support</a>
            <a href="#">Changelog</a>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <span>© 2026 WanderLog. All rights reserved.</span>
          <span>Made in India 🇮🇳</span>
        </div>
      </footer>
    </div>
  );
}
