import { Link } from 'react-router-dom';
import { BookOpen, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import styles from './ParentCornerPage.module.scss';
const topics=[
{icon:BookOpen,title:'How the learning journey works',text:'Lessons are grouped into phases. Each day has a practical activity, a teacher-led discussion and a short reflection. New days appear in the Learning Hub as they are prepared.'},
{icon:ShieldCheck,title:'Student privacy and safety',text:'Students should never enter home addresses, phone numbers, passwords or OTPs into learning activities. Activity reports remain on the student device until a parent or student chooses to share them.'},
{icon:MessageCircle,title:'Sharing a class report',text:'At the end of an activity, use Share via WhatsApp to prepare a report message. The sender must review the message and tap Send. A report can also be printed or saved as PDF from the browser print dialog.'}];
export function ParentCornerPage(){
 useDocumentTitle('Parent Corner');
 return <div className={styles.page}><Badge tone="amber"><Sparkles size={13}/> For parents and guardians</Badge><h1>Learning grows stronger with support.</h1><p className={styles.intro}>A simple guide to how Lazy2Learn4Me activities work, how we approach learning and how families can support children at home.</p>
 <div className={styles.grid}>{topics.map(({icon:Icon,title,text})=><article className={styles.card} key={title}><span className={styles.icon}><Icon size={22}/></span><h2>{title}</h2><p>{text}</p></article>)}</div>
 <section className={styles.encourage}><h2>Our approach</h2><p>We value curiosity, effort, kindness and independent thinking. Mistakes are treated as useful feedback, not as a reason to feel ashamed. The teacher records the help a student needs so the next lesson can start at the right level.</p></section><Link className={styles.hubLink} to="/skill-training">Explore the Learning Hub →</Link></div>;
}