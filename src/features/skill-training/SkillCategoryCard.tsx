import { Card } from '../../components/ui/Card';
import { ProgressIndicator } from '../../components/ui/ProgressIndicator';
import { SkillIcon } from '../../components/ui/SkillIcon';
import { cx } from '../../lib/cx';
import type { SkillCategory } from '../../types';
import styles from './SkillCategoryCard.module.scss';

export interface SkillCategoryCardProps {
  skill: SkillCategory;
  showProgress?: boolean;
}

export function SkillCategoryCard({ skill, showProgress = true }: SkillCategoryCardProps) {
  return (
    <Card tone={skill.accentTone} interactive className={styles.card}>
      <div className={styles.topRow}>
        <span className={cx(styles.iconTile, styles[`icon-${skill.accentTone}`])}>
          <SkillIcon name={skill.iconName} size={26} />
        </span>
        <span className={styles.orderChip}>0{skill.order}</span>
      </div>

      <h3 className={styles.title}>{skill.title}</h3>
      <p className={styles.tagline}>{skill.taglineTanglish}</p>
      <p className={styles.desc}>{skill.descriptionTanglish}</p>

      <div className={styles.footer}>
        <span className={styles.outcome}>{skill.outcomeEnglish}</span>
        {showProgress && (
          <ProgressIndicator
            value={skill.progressPercent}
            label={skill.statusLabel}
            tone={skill.accentTone}
          />
        )}
      </div>
    </Card>
  );
}
