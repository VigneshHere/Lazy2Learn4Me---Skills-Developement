import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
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
              <img className={styles.footerLogo} src={`${import.meta.env.BASE_URL}assets/lazy2learn4me-logo.webp`} alt="" aria-hidden="true" />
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
              New lessons are added to the Learning Hub in phases. Student reports can be shared by WhatsApp or saved from the browser print dialog.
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
