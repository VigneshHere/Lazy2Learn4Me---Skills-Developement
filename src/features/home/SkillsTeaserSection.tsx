import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Section } from '../../components/layout/Section';
import { Button } from '../../components/ui/Button';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { SKILL_CATEGORIES } from '../../data/skills';
import { SkillCategoryCard } from '../skill-training/SkillCategoryCard';
import styles from './SkillsTeaserSection.module.scss';

export function SkillsTeaserSection() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="What You Will Build"
        eyebrowTone="violet"
        title="6 Life Skills, Oru Fun Learning World"
        subtitle="Stage-la confident-aa pesuradhu mudhal smart logical puzzles crack pannuradhu varaikkum — ovvoru skill-um simple steps-la design pannirukkom."
        align="center"
      />

      <div className={styles.grid}>
        {SKILL_CATEGORIES.map((skill, index) => (
          <motion.div
            key={skill.id}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <SkillCategoryCard skill={skill} showProgress={false} />
          </motion.div>
        ))}
      </div>

      <div className={styles.ctaWrap}>
        <Button to="/skill-training" size="lg">
          Open Skill Training Dashboard
          <ArrowRight size={19} aria-hidden="true" />
        </Button>
      </div>
    </Section>
  );
}
