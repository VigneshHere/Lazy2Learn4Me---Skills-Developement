import { ArrowRight, Compass, Sparkles } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import styles from './StudentEntryCard.module.scss';

/**
 * Lightweight Phase 1 student entry section.
 * Intentionally does NOT collect student data, registration, or guardian consent yet.
 */
export function StudentEntryCard() {
  return (
    <div className={styles.entryCard}>
      <div className={styles.orb} aria-hidden="true" />
      <div className={styles.copy}>
        <span className={styles.eyebrow}>
          <Sparkles size={14} aria-hidden="true" />
          Student Entry · No Sign-Up Required Yet
        </span>
        <h2 className={styles.title}>Ready-aa Friends? Explore Free-aa Start Pannalam!</h2>
        <p className={styles.text}>
          Class 01 overview ippo open-la irukku! Login illama, registration illama, first unga 6
          skill areas-ai free-aa explore panni paakalam.
        </p>
        <p className={styles.footnote}>
          Student profile & guardian-consent registration will be introduced in a future phase.
        </p>
      </div>

      <div className={styles.actions}>
        <Button to="/skill-training/class-01" variant="amber" size="lg" fullWidth>
          Open Class 01
          <ArrowRight size={18} aria-hidden="true" />
        </Button>
        <Button to="/skill-training" variant="secondary" size="md" fullWidth>
          <Compass size={17} aria-hidden="true" />
          View Skill Map
        </Button>
      </div>
    </div>
  );
}
