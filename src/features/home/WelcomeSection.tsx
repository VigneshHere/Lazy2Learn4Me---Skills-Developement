import { CharacterCast } from '../../components/characters/CharacterCast';
import { Section } from '../../components/layout/Section';
import { SectionHeading } from '../../components/ui/SectionHeading';
import styles from './WelcomeSection.module.scss';

export function WelcomeSection() {
  return (
    <Section id="welcome" surface="warm">
      <SectionHeading
        eyebrow="Meet Your Learning Squad"
        eyebrowTone="coral"
        title="Vanakkam! Friendly Guides Kooda Kaththukalam"
        subtitle="Lazy2Learn4Me Academy-la yaarum thaniya padika maateenga. Curious Alya, inquisitive Rayan, and friendly mentor Lazy Sir unga koodave travel pannuvaanga!"
        align="center"
      />

      <div className={styles.castWrap}>
        <CharacterCast showGreetings />
      </div>

      <p className={styles.noteBanner}>
        Temporary visual placeholders shown in Phase 1 — official reference illustrations for Alya,
        Rayan &amp; Lazy Sir will be plugged in later without redesigning them.
      </p>
    </Section>
  );
}
