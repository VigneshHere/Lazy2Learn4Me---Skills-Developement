import { Section } from '../../components/layout/Section';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ACADEMY_CLASSES, PRIMARY_CLASS } from '../../data/classes';
import { ClassCard } from '../skill-training/ClassCard';
import { StudentEntryCard } from '../student-profile/StudentEntryCard';
import styles from './ClassSpotlightSection.module.scss';

export function ClassSpotlightSection() {
  const activeClasses = ACADEMY_CLASSES.filter((academyClass) => academyClass.status === 'available');

  return (
    <Section surface="mint">
      <div className={styles.spotlightWrap}>
        <SectionHeading
          eyebrow="Your Learning Journey"
          eyebrowTone="amber"
          title="Choose Your Class Day"
          subtitle="Class 01 – Discover Your Skills and Class 02 – Strong Foundations are both available. Continue your journey from either class card."
        />
        <div className={styles.spotlightGrid}>
          {activeClasses.map((academyClass) => (
            <ClassCard
              key={academyClass.id}
              academyClass={academyClass}
              featured={academyClass.id === PRIMARY_CLASS.id}
            />
          ))}
        </div>
        <StudentEntryCard />
      </div>
    </Section>
  );
}
