import { Link, useParams } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { getClassBySlug } from '../../data/classes';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { DayOneDemo } from './DayOneDemo';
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
  if (academyClass.slug === 'class-02') {
    return (
      <div className={styles.notFoundWrap}>
        <Sparkles />
        <h1>Class 02 - Strong Foundations</h1>
        <p>Maths foundations, English reading and digital basics through practical challenges.</p>
        <a href={`${import.meta.env.BASE_URL}class-02.html`}>Start Day 2 activities</a>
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
