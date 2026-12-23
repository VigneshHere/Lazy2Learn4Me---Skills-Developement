import { Badge } from '../../components/ui/Badge';
import { ProgressIndicator } from '../../components/ui/ProgressIndicator';
import { SkillIcon } from '../../components/ui/SkillIcon';
import { cx } from '../../lib/cx';
import type { SkillCategory } from '../../types';
import styles from './SkillAreaRow.module.scss';

export interface SkillAreaRowProps {
  skill: SkillCategory;
}

export function SkillAreaRow({ skill }: SkillAreaRowProps) {
  return (
    <article className={styles.row}>
      <span className={cx(styles.iconTile, styles[`icon-${skill.accentTone}`])}>
        <SkillIcon name={skill.iconName} size={26} />
      </span>

      <div className={styles.body}>
        <div className={styles.headerLine}>
          <Badge tone={skill.accentTone}>Area 0{skill.order}</Badge>
          <h3 className={styles.title}>{skill.title}</h3>
        </div>
        <p className={styles.tagline}>{skill.taglineTanglish}</p>
        <p className={styles.desc}>{skill.descriptionTanglish}</p>
        <span className={styles.previewChip}>Next up: {skill.sampleActivityPreview}</span>
      </div>

      <div className={styles.sideProgress}>
        <ProgressIndicator
          value={skill.progressPercent}
          label="Preview status"
          tone={skill.accentTone}
        />
      </div>
    </article>
  );
}
