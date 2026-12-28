import { CheckCircle2, Sparkles } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import styles from './StartClassModal.module.scss';

export interface StartClassModalProps {
  isOpen: boolean;
  onClose: () => void;
  classTitle: string;
}

const UPCOMING_ITEMS = [
  'Interactive drag-and-drop warm-up activities',
  'Official Alya, Rayan & Lazy Sir demonstration videos',
  'Student registration & guardian consent flow',
  'Progress tracking & teacher assessment reports',
] as const;

export function StartClassModal({ isOpen, onClose, classTitle }: StartClassModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`${classTitle} — Coming Next!`}>
      <div className={styles.content}>
        <Badge tone="amber">
          <Sparkles size={13} aria-hidden="true" />
          Phase 1 Preview
        </Badge>

        <p className={styles.lead}>
          Super excitement! Intha Phase 1 build-la Class 01 overview ready-aa irukku. Lazy Sir,
          Alya & Rayan kooda interactive session rooms next phase-la unlock aagum:
        </p>

        <ul className={styles.list}>
          {UPCOMING_ITEMS.map((item) => (
            <li key={item} className={styles.listItem}>
              <CheckCircle2 size={17} className={styles.dotIcon} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <Button variant="secondary" onClick={onClose}>
            Okay, Got It!
          </Button>
          <Button to="/skill-training" onClick={onClose}>
            Back to Skill Map
          </Button>
        </div>
      </div>
    </Modal>
  );
}
