import { ArrowRight, CheckCircle2, Clock, Layers, Lock, Sparkles } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { ProgressIndicator } from '../../components/ui/ProgressIndicator';
import { cx } from '../../lib/cx';
import type { AcademyClass } from '../../types';
import styles from './ClassCard.module.scss';

export interface ClassCardProps {
  academyClass: AcademyClass;
  featured?: boolean;
}

export function ClassCard({ academyClass, featured = false }: ClassCardProps) {
  const isAvailable = academyClass.status === 'available';

  return (
    <Card
      tone={isAvailable ? undefined : academyClass.accentTone}
      interactive={isAvailable}
      padding={featured ? 'lg' : 'md'}
      className={cx(
        styles.card,
        featured && isAvailable && styles.featured,
        !isAvailable && styles.comingSoon,
      )}
    >
      <div className={styles.metaRow}>
        <Badge tone={isAvailable ? 'teal' : 'neutral'}>
          {isAvailable ? (
            <>
              <Sparkles size={13} aria-hidden="true" />
              {academyClass.numberLabel} · Open Now
            </>
          ) : (
            <>
              <Lock size={13} aria-hidden="true" />
              {academyClass.numberLabel} · Coming Soon
            </>
          )}
        </Badge>
        <Badge tone={isAvailable ? 'amber' : academyClass.accentTone}>
          {academyClass.difficultyLabel}
        </Badge>
      </div>

      <div>
        <h3 className={styles.title}>{academyClass.displayTitle}</h3>
      </div>

      <p className={styles.subtitle}>{academyClass.subtitleTanglish}</p>
      <p className={styles.desc}>{academyClass.descriptionTanglish}</p>

      <div className={styles.infoRow}>
        <span className={styles.infoItem}>
          <Clock size={15} aria-hidden="true" />~{academyClass.estimatedMinutes} mins
        </span>
        <span className={styles.infoItem}>
          <Layers size={15} aria-hidden="true" />
          {academyClass.skillIds.length} skill {academyClass.skillIds.length === 1 ? 'area' : 'areas'}
        </span>
      </div>

      {featured && (
        <ul className={styles.highlights}>
          {academyClass.highlightsTanglish.map((item) => (
            <li key={item} className={styles.highlightItem}>
              <CheckCircle2 size={16} className={styles.checkIcon} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      <div className={styles.footer}>
        {isAvailable && (
          <ProgressIndicator
            value={academyClass.progressPercent}
            label="Class overview progress (Phase 1)"
            tone={academyClass.accentTone}
          />
        )}

        {isAvailable ? (
          <Button to={`/skill-training/${academyClass.slug}`} size={featured ? 'lg' : 'md'}>
            Explore {academyClass.numberLabel}
            <ArrowRight size={18} aria-hidden="true" />
          </Button>
        ) : (
          <Button variant="secondary" disabled fullWidth>
            <Lock size={15} aria-hidden="true" />
            Future Chapter · Locked
          </Button>
        )}
      </div>
    </Card>
  );
}
