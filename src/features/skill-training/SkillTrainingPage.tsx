import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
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
  const location = useLocation();
  useEffect(() => {
    if (location.hash !== '#skills') return;
    const target = document.getElementById('skills');
    if (target) window.setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  }, [location.hash]);
  const activeClasses = ACADEMY_CLASSES.filter((item) => item.status === 'available');
  const futureClasses = ACADEMY_CLASSES.filter((item) => item.status === 'coming-soon');

  return (
    <>
      <div className={styles.heroBand}>
        <div className={styles.heroInner}>
          <Link to="/" className={styles.breadcrumb}>
            <ArrowLeft size={16} aria-hidden="true" /> Back to Home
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
              Day 1-la strengths discover pannalam. Day 2-la foundational skills practice pannalam.
              Day 3-la ChatGPT-ai smart-aa use panna, prompts create panna and AI answers verify panna kathukkalam.
              Open-a irukkura class-ai select panni continue pannunga!
            </p>
          </motion.div>
          <ProgressSummary
            totalSkills={SKILL_CATEGORIES.length}
            activeClasses={activeClasses.length}
            futureClasses={futureClasses.length}
          />
        </div>
      </div>

      <Section>
        <SectionHeading
          eyebrow="Your Learning Journey"
          eyebrowTone="amber"
          title="Choose Your Class Day"
          subtitle="Class 01 and Class 02 are open now. Each class has its own activities, but both belong to the same Lazy2Learn4Me learning journey."
        />
        <div className={styles.classesLayout}>
          {activeClasses.map((academyClass, index) => (
            <motion.div
              key={academyClass.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <ClassCard academyClass={academyClass} featured={academyClass.id === PRIMARY_CLASS.id} />
            </motion.div>
          ))}
        </div>
        {futureClasses.length > 0 && (
          <>
            <h3 className={styles.subLabel}>Coming Next</h3>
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
          </>
        )}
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
