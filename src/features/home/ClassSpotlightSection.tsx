import { Section } from '../../components/layout/Section';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ACADEMY_CLASSES } from '../../data/classes';
import { ClassCard } from '../skill-training/ClassCard';
import { StudentEntryCard } from '../student-profile/StudentEntryCard';
import styles from './ClassSpotlightSection.module.scss';

export function ClassSpotlightSection() {
  const activeClasses = ACADEMY_CLASSES.filter((academyClass) => academyClass.status === 'available').sort((a, b) => Number(b.numberLabel.replace(/\\D/g, '')) - Number(a.numberLabel.replace(/\\D/g, '')));
  const featuredClass = activeClasses[0];

  return (
    <Section surface="mint">
      <div className={styles.spotlightWrap}>
        <SectionHeading
          eyebrow="Your Learning Journey"
          eyebrowTone="amber"
          title="Choose Your Class Day"
          subtitle="Your learning journey is organised into phases and class days. Choose an available lesson, then continue to the next step."
        />
        <div className={styles.spotlightGrid}>
          {activeClasses.map((academyClass) => (
            <ClassCard
              key={academyClass.id}
              academyClass={academyClass}
              featured={academyClass.id === featuredClass?.id}
            />
          ))}
        </div>
        <StudentEntryCard />
      </div>
    </Section>
  );
}
