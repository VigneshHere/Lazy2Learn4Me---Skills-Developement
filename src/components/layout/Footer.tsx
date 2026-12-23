import { Link } from 'react-router-dom';
import { Heart, Sparkles } from 'lucide-react';
import { FOOTER_NAV_ITEMS } from '../../data/navigation';
import styles from './Footer.module.scss';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.brandBlock}>
            <div className={styles.brandRow}>
              <span className={styles.logoMark} aria-hidden="true">
                <Sparkles size={20} />
              </span>
              <span className={styles.brandName}>Lazy2Learn4Me Academy</span>
            </div>
            <p className={styles.tagline}>
              Alya, Rayan & Lazy Sir kooda school students-oda real-life skills build pannum warm
              storybook learning platform. Fun, stress-free & free-to-learn!
            </p>
          </div>

          <div>
            <h3 className={styles.colTitle}>Explore</h3>
            <ul className={styles.links}>
              {FOOTER_NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={styles.link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={styles.colTitle}>Phase 1 Notice</h3>
            <p className={styles.noteText}>
              Interactive activities, character videos, student registration & teacher reports are
              planned for upcoming phases. Official character artwork will replace placeholders
              soon.
            </p>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© {year} Lazy2Learn4Me Academy. Built for curious learners.</span>
          <span className={styles.heartRow}>
            Crafted with <Heart size={14} fill="#fb7185" color="#fb7185" aria-hidden="true" /> in
            Tanglish & English
          </span>
        </div>
      </div>
    </footer>
  );
}
