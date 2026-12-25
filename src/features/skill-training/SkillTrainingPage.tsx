import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { Section } from '../../components/layout/Section';
import { Badge } from '../../components/ui/Badge';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ACADEMY_CLASSES } from '../../data/classes';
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
  const activeClasses = ACADEMY_CLASSES.filter((item) => item.status === 'available').sort((a, b) => Number(b.numberLabel.replace(/\D/g, '')) - Number(a.numberLabel.replace(/\D/g, '')));
  const featuredClass = activeClasses[0];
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
              Day 3-la confidence, spoken English, public speaking, creative thinking, digital AI skills and Maths logic ellathayum fun challenges moolama practice pannalam.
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
          subtitle="Class 01, Class 02 and Class 03 are available now. Day 3 is a six-skill adventure with cartoon-led challenges, hints and a full teacher skill check."
        />
        <div className={styles.dayThreeSpotlight}>
          <div className={styles.dayThreeCopy}>
            <Badge tone="amber"><Sparkles size={13} /> New lesson · Class 03</Badge>
            <h3>Alya's Superpower Adventure</h3>
            <p>Six connected skill missions: communication, Spoken English, public speaking, creative thinking, digital &amp; AI literacy, and Maths &amp; logical reasoning. Real cartoon characters guide every challenge.</p>
          </div>
          <Link className={styles.dayThreeButton} to="/skill-training/class-03">Start Day 3 Adventure &amp; Skill Check <ArrowRight size={17} /></Link>
        </div>
        <div className={styles.classesLayout}>
          {activeClasses.map((academyClass, index) => (
            <motion.div
              key={academyClass.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <ClassCard academyClass={academyClass} featured={academyClass.id === featuredClass?.id} />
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
