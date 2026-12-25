import { Link, useLocation } from 'react-router-dom';
import { PRIMARY_NAV_ITEMS } from '../../data/navigation';
import { playSound } from '../../lib/sound-effects';
import { cx } from '../../lib/cx';
import styles from './Navigation.module.scss';
export interface NavigationProps { orientation?: 'horizontal' | 'vertical'; onNavigate?: () => void; }
export function Navigation({ orientation = 'horizontal', onNavigate }: NavigationProps) {
  const isVertical = orientation === 'vertical';
  const location = useLocation();
  return <nav aria-label={isVertical ? 'More navigation' : 'Primary navigation'}>
    <ul className={cx(styles.navList, isVertical && styles.navListMobile)}>
      {PRIMARY_NAV_ITEMS.map((item) => {
        const [path, hash = ''] = item.to.split('#');
        const isActive = location.pathname === path && (item.to.includes('#') ? location.hash === `#${hash}` : item.to === '/' || !location.hash);
        return <li key={item.to}><Link to={item.to} onClick={() => { playSound('tap'); onNavigate?.(); }} aria-current={isActive ? 'page' : undefined} className={cx(styles.link, isVertical && styles.linkMobile, isActive && styles.active)}><span>{item.label}</span></Link></li>;
      })}
    </ul>
  </nav>;
}