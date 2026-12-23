import { NavLink } from 'react-router-dom';
import { PRIMARY_NAV_ITEMS } from '../../data/navigation';
import { cx } from '../../lib/cx';
import styles from './Navigation.module.scss';

export interface NavigationProps {
  orientation?: 'horizontal' | 'vertical';
  onNavigate?: () => void;
}

export function Navigation({ orientation = 'horizontal', onNavigate }: NavigationProps) {
  const isVertical = orientation === 'vertical';

  return (
    <nav aria-label={isVertical ? 'Mobile navigation' : 'Primary navigation'}>
      <ul className={cx(styles.navList, isVertical && styles.navListMobile)}>
        {PRIMARY_NAV_ITEMS.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.end}
              onClick={onNavigate}
              className={({ isActive }) =>
                cx(styles.link, isVertical && styles.linkMobile, isActive && styles.active)
              }
            >
              <span>{item.label}</span>
              {item.badge && <span className={styles.badge}>{item.badge}</span>}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
