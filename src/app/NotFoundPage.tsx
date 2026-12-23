import { Compass, Home } from 'lucide-react';
import { Section } from '../components/layout/Section';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import styles from './NotFoundPage.module.scss';

export function NotFoundPage() {
  useDocumentTitle('Page Not Found');

  return (
    <Section narrow>
      <div className={styles.wrap}>
        <Badge tone="coral">Lost in the Storybook</Badge>
        <div className={styles.code}>404</div>
        <h1>Oops! Indha Page Kandupidika Mudiyala</h1>
        <p className={styles.desc}>
          Looks like you wandered off the learning path. No worries — head back home or jump into
          the Skill Training map!
        </p>
        <div className={styles.actions}>
          <Button to="/" size="lg">
            <Home size={18} aria-hidden="true" />
            Go Home
          </Button>
          <Button to="/skill-training" variant="secondary" size="lg">
            <Compass size={18} aria-hidden="true" />
            Skill Training
          </Button>
        </div>
      </div>
    </Section>
  );
}
