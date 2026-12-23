import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Section } from '../../components/layout/Section';
import { Badge } from '../../components/ui/Badge';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ACADEMY_CLASSES, PRIMARY_CLASS } from '../../data/classes';
import { SKILL_CATEGORIES } from '../../data/skills';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { ProgressSummary } from '../progress/ProgressSummary';
import { ClassCard } from './ClassCard';
import { SkillCategoryCard } from './SkillCategoryCard';
import styles from './SkillTrainingPage.module.scss';

export function SkillTrainingPage() {
  useDocumentTitle('Skill Training');

  const futureClasses = ACADEMY_CLASSES.filter((item) => item.status === 'coming-soon');
  const activeCount = ACADEMY_CLASSES.filter((item) => item.status === 'available').length;

  return (
    <>
      <div className={styles.heroBand}>
        <div className={styles.heroInner}>
          <Link to="/" className={styles.breadcrumb}>
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Home
          </Link>

          <motion.div
            className={styles.headerCopy}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <Badge tone="teal">Skill Training Dashboard</Badge>
            <h1>Unga Skill Training Map</h1>
            <p className={styles.subtitle}>
              Communication, Spoken English, Public Speaking, Creative Thinking, Digital Skills &
              Logical Maths — ellam oru friendly place-la! Class 01-la start panni, future classes
              step by step unlock aagum.
            </p>
          </motion.div>

          <ProgressSummary
            totalSkills={SKILL_CATEGORIES.length}
            activeClasses={activeCount}
            futureClasses={futureClasses.length}
          />
        </div>
      </div>

      <Section>
        <SectionHeading
          eyebrow="Your Classes"
          eyebrowTone="amber"
          title="Start with Class 01 & Peek Ahead"
          subtitle="Ippo Class 01 – Discover Your Skills open-la irukku. Future chapters data-driven structure-la ready-aa irukku — pudhu classes add panna design change thevai illa!"
        />

        <div className={styles.classesLayout}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <ClassCard academyClass={PRIMARY_CLASS} featured />
          </motion.div>
        </div>

        <h3 className={styles.subLabel}>Future Class Placeholders</h3>
        <div className={styles.futureGrid}>
          {futureClasses.map((futureClass, index) => (
            <motion.div
              key={futureClass.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <ClassCard academyClass={futureClass} />
            </motion.div>
          ))}
        </div>
      </Section>

      <Section surface="warm">
        <SectionHeading
          eyebrow="6 Core Domains"
          eyebrowTone="violet"
          title="Explore All Six Skill Categories"
          subtitle="School toppers mattum illa, smart real-world thinkers aaga indha 6 foundation skills dhaan key!"
        />

        <div className={styles.skillsGrid}>
          {SKILL_CATEGORIES.map((skill, index) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.42, delay: (index % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <SkillCategoryCard skill={skill} />
            </motion.div>
          ))}
        </div>
      </Section>
    </>
  );
}
