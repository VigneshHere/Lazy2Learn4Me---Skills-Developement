import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import type { AccentTone } from '../../types';
import styles from './Card.module.scss';

export interface CardProps {
  children: ReactNode;
  tone?: AccentTone;
  interactive?: boolean;
  padding?: 'md' | 'lg';
  className?: string;
}

export function Card({
  children,
  tone,
  interactive = false,
  padding = 'md',
  className,
}: CardProps) {
  return (
    <div
      className={cx(
        styles.card,
        tone && styles[`tone-${tone}`],
        interactive && styles.interactive,
        padding === 'lg' && styles.paddedLg,
        className,
      )}
    >
      {children}
    </div>
  );
}
