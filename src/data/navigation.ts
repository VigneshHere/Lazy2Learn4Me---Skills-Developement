import type { NavItem } from '../types';
export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', to: '/', end: true },
  { label: 'Learning Hub', to: '/skill-training', end: true },
  { label: 'Skills', to: '/skill-training#skills' },
  { label: 'My Progress', to: '/progress' },
  { label: 'Parent Corner', to: '/parents' },
] as const;
export const FOOTER_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Learning Hub', to: '/skill-training' },
  { label: 'Explore six core skills', to: '/skill-training#skills' },
  { label: 'My Progress', to: '/progress' },
  { label: 'Parent Corner', to: '/parents' },
] as const;