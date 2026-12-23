import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import type { AccentTone } from '../../types';
import styles from './Badge.module.scss';

export interface BadgeProps {
  tone?: AccentTone | 'neutral';
  className?: string;
  children: ReactNode;
}

export function Badge({ tone = 'teal', className, children }: BadgeProps) {
  return <span className={cx(styles.badge, styles[tone], className)}>{children}</span>;
}
