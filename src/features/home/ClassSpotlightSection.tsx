import { Section } from '../../components/layout/Section';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { PRIMARY_CLASS } from '../../data/classes';
import { ClassCard } from '../skill-training/ClassCard';
import { StudentEntryCard } from '../student-profile/StudentEntryCard';
import styles from './ClassSpotlightSection.module.scss';

export function ClassSpotlightSection() {
  return (
    <Section surface="mint">
      <div className={styles.spotlightWrap}>
        <SectionHeading
          eyebrow="First Chapter Open"
          eyebrowTone="amber"
          title="Begin with Class 01 – Discover Your Skills"
          subtitle="Unga skills journey-oda starting point idhu dhaan! Class 01 overview paarunga — future classes seekiram idhe roadmap-la add aagum."
        />

        <ClassCard academyClass={PRIMARY_CLASS} featured />

        <StudentEntryCard />
      </div>
    </Section>
  );
}
