import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Compass,
  HeartHandshake,
  MessageCircleHeart,
  Sparkles,
  Star,
} from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { cx } from '../../lib/cx';
import styles from './HeroSection.module.scss';

export function HeroSection() {
  return (
    <section className={styles.hero} aria-label="Lazy2Learn4Me Academy introduction">
      <div className={styles.decorCircleA} aria-hidden="true" />
      <div className={styles.decorCircleB} aria-hidden="true" />

      <div className={styles.inner}>
        <motion.div
          className={styles.copy}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <Badge tone="amber">
            <Sparkles size={14} aria-hidden="true" />
            Welcome to Lazy2Learn4Me Academy
          </Badge>

          <h1>
            Unakulla Irukura{' '}
            <span className={styles.highlightText}>Superpowers-ai</span> Kandupidi!
          </h1>

          <p className={styles.lead}>
            Alya, Rayan &amp; Lazy Sir kooda fun storybook adventures moolama confidence, spoken
            English, creative thinking, digital skills &amp; logical maths kaththukalam — step by
            step, no stress!
          </p>

          <div className={styles.ctaGroup}>
            <Button to="/skill-training" size="lg">
              View All Class Plans
              <ArrowRight size={19} aria-hidden="true" />
            </Button>
            <Button to="/skill-training/class-01" variant="secondary" size="lg">
              <Compass size={19} aria-hidden="true" />
              Start Class 01
            </Button>
            <Button to="/skill-training/class-02" variant="secondary" size="lg">
              <BookOpen size={18} aria-hidden="true" />
              Open Class 02
            </Button>
          </div>

          <div className={styles.chips}>
            <span className={styles.chip}>
              <Star size={16} className={styles.chipIconAmber} aria-hidden="true" />
              6 Core Life Skills
            </span>
            <span className={styles.chip}>
              <MessageCircleHeart size={16} className={styles.chipIconCoral} aria-hidden="true" />
              Tanglish + English
            </span>
            <span className={styles.chip}>
              <HeartHandshake size={16} className={styles.chipIconTeal} aria-hidden="true" />
              100% Free &amp; Friendly
            </span>
          </div>
        </motion.div>

        <motion.div
          className={styles.stageWrap}
          initial={{ opacity: 0, scale: 0.94, y: 26 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.62, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.stageCard}>
            <span className={styles.floatingStar} aria-hidden="true">
              <Star size={24} fill="currentColor" />
            </span>
            <span className={styles.floatingBook} aria-hidden="true">
              <BookOpen size={22} />
            </span>

            <div className={styles.stageHeader}>
              <span className={styles.stageLabel}>Storybook Cast · Phase 1</span>
              <span className={styles.stageDotRow} aria-hidden="true">
                <span className={cx(styles.dot, styles.dotCoral)} />
                <span className={cx(styles.dot, styles.dotAmber)} />
                <span className={cx(styles.dot, styles.dotSky)} />
              </span>
            </div>

            <div className={styles.castPreview} aria-label="Alya, Lazy Sir and Rayan, the original Lazy2Learn4Me characters">
              <div className={cx(styles.miniChar, styles.miniAlya)}>
                <img className={styles.characterImage} src={`${import.meta.env.BASE_URL}assets/alya.webp`} alt="Alya, curious student guide" />
                <span className={styles.miniName}>Alya</span>
                <span className={styles.miniRole}>Curious</span>
              </div>
              <div className={cx(styles.miniChar, styles.miniLazy)}>
                <img className={styles.characterImage} src={`${import.meta.env.BASE_URL}assets/lazy-sir.webp`} alt="Lazy Sir, learning mentor" />
                <span className={styles.miniName}>Lazy Sir</span>
                <span className={styles.miniRole}>Mentor</span>
              </div>
              <div className={cx(styles.miniChar, styles.miniRayan)}>
                <img className={styles.characterImage} src={`${import.meta.env.BASE_URL}assets/rayan.webp`} alt="Rayan, curious student guide" />
                <span className={styles.miniName}>Rayan</span>
                <span className={styles.miniRole}>Inquisitive</span>
              </div>
            </div>

            <div className={styles.storyBubble}>
              <span className={styles.bubbleTitle}>
                <Sparkles size={15} aria-hidden="true" />
                Lazy Sir says:
              </span>
              <p className={styles.bubbleText}>
                “Vanakkam friends! Marks mattum pothaadhu — real-life skills dhaan unga real
                confidence. Class 01 ready-aa irukku, vaanga explore pannalam!”
              </p>
            </div>

            <div className={styles.stageFooter}>
              <span>Meet your learning team</span>
              <Link to="/skill-training">2 class days available →</Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
