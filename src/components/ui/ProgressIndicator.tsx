import { cx } from '../../lib/cx';
import type { AccentTone } from '../../types';
import styles from './ProgressIndicator.module.scss';

export interface ProgressIndicatorProps {
  value: number;
  label: string;
  variant?: 'linear' | 'ring';
  tone?: AccentTone;
  size?: number;
  showValue?: boolean;
  className?: string;
}

export function ProgressIndicator({
  value,
  label,
  variant = 'linear',
  tone = 'teal',
  size = 86,
  showValue = true,
  className,
}: ProgressIndicatorProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));

  if (variant === 'ring') {
    const strokeWidth = 9;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (clamped / 100) * circumference;

    return (
      <div
        className={cx(styles.ringWrap, className)}
        style={{ width: size, height: size }}
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clamped}
      >
        <svg className={styles.ringSvg} width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <circle
            className={styles.ringTrack}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            strokeWidth={strokeWidth}
          />
          <circle
            className={cx(styles.ringProgress, styles[`ring-${tone}`])}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className={styles.ringCenter} aria-hidden="true">
          <span className={styles.ringValue}>{clamped}%</span>
          <span className={styles.ringLabel}>Ready</span>
        </div>
      </div>
    );
  }

  return (
    <div className={cx(styles.linear, className)}>
      <div className={styles.metaRow}>
        <span>{label}</span>
        {showValue && <span className={styles.percent}>{clamped}%</span>}
      </div>
      <div
        className={styles.track}
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clamped}
      >
        <div
          className={cx(styles.fill, styles[`fill-${tone}`])}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
