import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  GraduationCap,
  Layers,
  Play,
  Sparkles,
} from 'lucide-react';
import { CharacterCast } from '../../components/characters/CharacterCast';
import { Section } from '../../components/layout/Section';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { ProgressIndicator } from '../../components/ui/ProgressIndicator';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { getClassBySlug } from '../../data/classes';
import { getSkillById } from '../../data/skills';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { SkillAreaRow } from './SkillAreaRow';
import { StartClassModal } from './StartClassModal';
import styles from './ClassOverviewPage.module.scss';

export function ClassOverviewPage() {
  const { classSlug } = useParams<{ classSlug: string }>();
  const academyClass = classSlug ? getClassBySlug(classSlug) : undefined;
  const [startModalOpen, setStartModalOpen] = useState(false);

  useDocumentTitle(academyClass ? academyClass.displayTitle : 'Class Not Found');

  if (!academyClass) {
    return (
      <Section narrow>
        <div className={styles.notFoundWrap}>
          <Badge tone="coral">Class Not Found</Badge>
          <h1>Oops! Indha Class Ippo Illa</h1>
          <p className={styles.description}>
            We could not find a class matching that link. Head back to Skill Training to explore
            Class 01 – Discover Your Skills.
          </p>
          <Button to="/skill-training">Back to Skill Training</Button>
        </div>
      </Section>
    );
  }

  const skills = academyClass.skillIds
    .map((id) => getSkillById(id))
    .filter((skill): skill is NonNullable<typeof skill> => skill !== undefined);

  return (
    <>
      <div className={styles.heroBand}>
        <div className={styles.heroInner}>
          <Link to="/skill-training" className={styles.breadcrumb}>
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Skill Training
          </Link>

          <div className={styles.heroGrid}>
            <motion.div
              className={styles.heroCopy}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={styles.badges}>
                <Badge tone="teal">
                  <Sparkles size={13} aria-hidden="true" />
                  {academyClass.numberLabel} · Overview
                </Badge>
                <Badge tone="amber">{academyClass.difficultyLabel}</Badge>
              </div>

              <h1>{academyClass.displayTitle}</h1>
              <p className={styles.subtitle}>{academyClass.subtitleTanglish}</p>
              <p className={styles.description}>{academyClass.descriptionTanglish}</p>

              <div className={styles.metaBar}>
                <span className={styles.metaItem}>
                  <Clock size={16} aria-hidden="true" />~{academyClass.estimatedMinutes} mins
                  guided journey
                </span>
                <span className={styles.metaItem}>
                  <Layers size={16} aria-hidden="true" />
                  {skills.length} skill areas
                </span>
              </div>

              <div className={styles.ctaRow}>
                <Button
                  size="lg"
                  variant="amber"
                  onClick={() => setStartModalOpen(true)}
                  disabled={academyClass.status !== 'available'}
                >
                  <Play size={18} fill="currentColor" aria-hidden="true" />
                  Start Class
                </Button>
                <Button to="/skill-training" variant="secondary" size="lg">
                  Explore Skill Map
                </Button>
              </div>
            </motion.div>

            <motion.aside
              className={styles.mentorCard}
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Lazy Sir mentor note"
            >
              <div className={styles.mentorHeader}>
                <span className={styles.mentorAvatar} aria-hidden="true">
                  <GraduationCap size={26} />
                </span>
                <div>
                  <div className={styles.mentorTitle}>Lazy Sir&apos;s Note</div>
                  <div className={styles.mentorSub}>Friendly Teacher & Mentor</div>
                </div>
              </div>

              <p className={styles.mentorQuote}>{academyClass.mentorNoteTanglish}</p>

              <ProgressIndicator
                value={academyClass.progressPercent}
                label="Class readiness (Phase 1)"
                tone="teal"
              />

              <ul className={styles.highlightsList}>
                {academyClass.highlightsTanglish.map((item) => (
                  <li key={item} className={styles.highlightItem}>
                    <CheckCircle2 size={16} className={styles.checkIcon} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.aside>
          </div>
        </div>
      </div>

      <Section>
        <SectionHeading
          eyebrow="Inside This Class"
          eyebrowTone="violet"
          title={`${skills.length} Skill Areas You Will Discover`}
          subtitle="Ovvoru skill-um simple Tanglish examples & real school-life moments kooda introduce aagum. Click Start Class to preview what launches next!"
        />

        <div className={styles.skillList}>
          {skills.map((skill, index) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.38, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <SkillAreaRow skill={skill} />
            </motion.div>
          ))}
        </div>

        <div className={styles.bottomCta}>
          <h3>Ready to Begin Your {academyClass.numberLabel} Adventure?</h3>
          <p className={styles.description}>
            Phase 1-la overview & roadmap full-aa inspect pannalam. Next phase-la interactive
            challenges, demo videos & rewards open aagum!
          </p>
          <Button size="lg" variant="primary" onClick={() => setStartModalOpen(true)}>
            <Play size={18} fill="currentColor" aria-hidden="true" />
            Start Class
          </Button>
        </div>
      </Section>

      <Section surface="sky">
        <SectionHeading
          eyebrow="Your Companions"
          eyebrowTone="coral"
          title="Learning Squad for This Class"
          subtitle="Alya, Lazy Sir & Rayan — temporary placeholders ippo kaatrom; official character artwork will drop in seamlessly once supplied."
          align="center"
        />
        <div className={styles.castSection}>
          <CharacterCast variant="compact" />
        </div>
      </Section>

      <StartClassModal
        isOpen={startModalOpen}
        onClose={() => setStartModalOpen(false)}
        classTitle={academyClass.displayTitle}
      />
    </>
  );
}
