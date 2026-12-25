import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Circle, LockKeyhole, Sparkles } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { getCompletedClassIds } from '../../lib/student-progress';
import styles from './ProgressPage.module.scss';
const journey=[
{id:'class-01',phase:'Phase 1 · Discover',day:'Day 01',title:'Discover Your Skills',detail:'Recognise your strengths and explore six life skills.',to:'/skill-training/class-01',available:true},
{id:'class-02',phase:'Phase 1 · Discover',day:'Day 02',title:'Strong Foundations',detail:'Practise Maths, reading, digital basics and creative thinking.',to:'/skill-training/class-02',available:true},
{id:'class-03',phase:'Phase 1 · Discover',day:'Day 03',title:"Alya's Superpower Adventure",detail:'Practise all six core skills through cartoon-led real-life challenges and a full teacher skill check.',to:'/skill-training/class-03',available:true},
{id:'class-04',phase:'Phase 1 · Discover',day:'Day 04',title:'Thinking Creatively',detail:'Explore more ways to solve everyday problems.',to:'/skill-training',available:false},
{id:'class-05',phase:'Phase 1 · Discover',day:'Day 05',title:'My First Challenge',detail:'Combine skills in a practical mini challenge.',to:'/skill-training',available:false}];
export function ProgressPage(){
 useDocumentTitle('My Progress');const [completed]=useState(getCompletedClassIds);const doneCount=journey.filter(x=>completed.includes(x.id)).length;
 return <div className={styles.page}>
  <section className={styles.hero}><Badge tone="amber"><Sparkles size={13}/> Your learning journey</Badge><h1>Every small step counts.</h1><p>Track completed lessons on this device. Your answers stay private unless you choose to share a report.</p><div className={styles.progressTrack} aria-label={`${doneCount} of ${journey.length} preview lessons completed`}><span style={{width:`${doneCount/journey.length*100}%`}}/></div><strong>{doneCount} of {journey.length} preview lessons completed</strong></section>
  <section className={styles.list} aria-label="Learning plan"><div className={styles.sectionHead}><div><span>LEARNING HUB</span><h2>Your class timeline</h2></div><Link to="/skill-training">Open Learning Hub <ArrowRight size={16}/></Link></div>
   {journey.map(item=>{const done=completed.includes(item.id);return <article className={styles.item} key={item.id}><div className={styles.statusIcon}>{done?<CheckCircle2 aria-label="Completed"/>:item.available?<Circle aria-label="Available"/>:<LockKeyhole aria-label="Coming soon"/>}</div><div className={styles.itemCopy}><span>{item.phase} · {item.day}</span><h3>{item.title}</h3><p>{item.detail}</p></div>{done?<Badge tone="emerald">Completed</Badge>:item.available?<Link className={styles.action} to={item.to}>Open lesson <ArrowRight size={15}/></Link>:<Badge tone="neutral">Planned</Badge>}</article>;})}
  </section><p className={styles.note}>Progress is saved locally in this browser. It does not sync between devices or create a teacher account.</p>
 </div>;
}