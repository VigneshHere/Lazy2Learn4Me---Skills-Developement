import { ProgressIndicator } from '../../components/ui/ProgressIndicator';
import styles from './ProgressSummary.module.scss';

export interface ProgressSummaryProps {
  totalSkills: number;
  activeClasses: number;
  futureClasses: number;
}

export function ProgressSummary({
  totalSkills,
  activeClasses,
  futureClasses,
}: ProgressSummaryProps) {
  return (
    <section className={styles.summaryCard} aria-label="Learning journey readiness">
      <div className={styles.left}>
        <ProgressIndicator value={0} label="Overall progress preview" variant="ring" tone="teal" />
        <div className={styles.copy}>
          <h2 className={styles.title}>Unga Journey Start Aaga Ready!</h2>
          <p className={styles.desc}>
            Phase 1 preview mode — progress tracking & achievement badges will unlock automatically
            once Phase 2 activities are connected.
          </p>
        </div>
      </div>

      <div className={styles.stats}>
        <div className={styles.statBox}>
          <span className={styles.statValue}>{totalSkills}</span>
          <span className={styles.statLabel}>Core Skills</span>
        </div>
        <div className={styles.statBox}>
          <span className={styles.statValue}>{activeClasses}</span>
          <span className={styles.statLabel}>Open Class</span>
        </div>
        <div className={styles.statBox}>
          <span className={styles.statValue}>{futureClasses}</span>
          <span className={styles.statLabel}>Coming Soon</span>
        </div>
      </div>
    </section>
  );
}
