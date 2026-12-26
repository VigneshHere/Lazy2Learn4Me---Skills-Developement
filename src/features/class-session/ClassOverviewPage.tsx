import { Link, useParams } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { getClassBySlug } from '../../data/classes';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { DayOneDemo } from './DayOneDemo';
import { DayFourCreatorStudio } from './DayFourCreatorStudio';
import styles from './ClassOverviewPage.module.scss';

export function ClassOverviewPage() {
  const { classSlug } = useParams<{ classSlug: string }>();
  const academyClass = classSlug ? getClassBySlug(classSlug) : undefined;
  useDocumentTitle(academyClass ? academyClass.displayTitle : 'Class Not Found');

  if (!academyClass) {
    return (
      <div className={styles.notFoundWrap}>
        <h1>Class not found</h1>
        <Button to="/skill-training">Back to classes</Button>
      </div>
    );
  }

  if (academyClass.slug === 'class-01') return <DayOneDemo />;
  if (academyClass.slug === 'class-04') return <DayFourCreatorStudio />;
  if (academyClass.slug === 'class-02' || academyClass.slug === 'class-03') {
    return (
      <div className={styles.dayTwoWrap}>
        <iframe
          title={academyClass.slug === 'class-03' ? "Lazy2Learn4Me Class 03 – Alya's Superpower Adventure" : 'Lazy2Learn4Me Class 02 – Strong Foundations'}
          src={`${import.meta.env.BASE_URL}${academyClass.slug}.html`}
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className={styles.notFoundWrap}>
      <Sparkles />
      <h1>{academyClass.displayTitle}</h1>
      <p>This class is coming soon.</p>
      <Link to="/skill-training">Back to Skill Training</Link>
    </div>
  );
}
