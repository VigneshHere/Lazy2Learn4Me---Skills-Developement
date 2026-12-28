import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import styles from './Section.module.scss';

export interface SectionProps {
  id?: string;
  surface?: 'default' | 'warm' | 'sky' | 'mint';
  spacing?: 'normal' | 'tight';
  narrow?: boolean;
  className?: string;
  children: ReactNode;
}

export function Section({
  id,
  surface = 'default',
  spacing = 'normal',
  narrow = false,
  className,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cx(
        styles.section,
        spacing === 'tight' && styles.tight,
        surface !== 'default' && styles[surface],
        className,
      )}
    >
      <div className={narrow ? styles.narrow : styles.container}>{children}</div>
    </section>
  );
}
