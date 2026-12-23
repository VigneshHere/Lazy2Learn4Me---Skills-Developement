import type { NavItem } from '../types';

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', to: '/', end: true },
  { label: 'Skill Training', to: '/skill-training', end: true },
  { label: 'Class 01', to: '/skill-training/class-01', badge: 'New' },
] as const;

export const FOOTER_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', to: '/', end: true },
  { label: 'Skill Training', to: '/skill-training' },
  { label: 'Class 01 – Discover Your Skills', to: '/skill-training/class-01' },
] as const;
