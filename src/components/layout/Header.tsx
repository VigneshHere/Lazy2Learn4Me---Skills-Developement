import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Rocket, X } from 'lucide-react';
import { SoundToggle } from '../ui/SoundToggle';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { cx } from '../../lib/cx';
import { Button } from '../ui/Button';
import { Navigation } from './Navigation';
import styles from './Header.module.scss';

export function Header() {
  const isScrolled = useScrollPosition(12);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      <header className={cx(styles.header, isScrolled && styles.scrolled)}>
        <div className={styles.inner}>
          <Link to="/" className={styles.brand} aria-label="Lazy2Learn4Me Academy Home">
            <img
              className={styles.brandLogo}
              src={`${import.meta.env.BASE_URL}assets/lazy2learn4me-logo.webp`}
              alt=""
              aria-hidden="true"
            />
            <span className={styles.brandText}>
              <span className={styles.brandName}>Lazy2Learn4Me</span>
              <span className={styles.brandSub}>Academy</span>
            </span>
          </Link>

          <div className={styles.desktopNav}>
            <Navigation />
            <SoundToggle />
            <Button to="/skill-training" size="sm">
              <Rocket size={16} aria-hidden="true" />
              Continue Learning
            </Button>
          </div>

          <button
            type="button"
            className={styles.menuToggle}
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              className={styles.drawerBackdrop}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              className={styles.drawer}
              aria-label="Navigation menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={styles.drawerHeader}>
                <span className={styles.brandName}>Menu</span>
                <button
                  type="button"
                  className={styles.menuToggle}
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <Navigation orientation="vertical" onNavigate={() => setDrawerOpen(false)} />
              <SoundToggle />

              <div className={styles.drawerFooter}>
                <Button
                  to="/skill-training"
                  variant="amber"
                  fullWidth
                  onClick={() => setDrawerOpen(false)}
                >
                  Open Learning Hub
                </Button>
                <p className={styles.drawerNote}>Lessons are organised inside the Learning Hub</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
