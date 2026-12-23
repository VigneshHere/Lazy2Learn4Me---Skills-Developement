import { cx } from '../../lib/cx';
import type { AccentTone } from '../../types';
import { Badge } from './Badge';
import styles from './SectionHeading.module.scss';

export interface SectionHeadingProps {
  eyebrow?: string;
  eyebrowTone?: AccentTone | 'neutral';
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  eyebrowTone = 'teal',
  title,
  subtitle,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <div className={cx(styles.heading, align === 'center' && styles.center, className)}>
      {eyebrow && <Badge tone={eyebrowTone}>{eyebrow}</Badge>}
      <h2>{title}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  );
}
