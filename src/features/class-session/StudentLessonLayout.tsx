import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Lightbulb, LockKeyhole, Play, Save, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { playLessonSound, playScrollCue, type LessonSoundCue } from '../../lib/student-lesson-sounds';
import styles from './StudentLessonLayout.module.scss';

type Character = 'alya' | 'rayan';
type SceneTone = 'classroom' | 'conversation' | 'microphone' | 'storybook' | 'creator' | 'studio' | 'video' | 'maths' | 'finish';

export interface StudentLessonLayoutProps {
  activityKey: string;
  lessonLabel: string;
  skillLabel: string;
  activityTitle: string;
  instruction: string;
  character: Character;
  partner: Character;
  sceneTone: SceneTone;
  duration: string;
  missionLabel: string;
  progressPercent: number;
  activityNumber: number;
  totalActivities: number;
  missionProgress?: string;
  hint?: string;
  hintOpen: boolean;
  onHint: () => void;
  ready: boolean;
  completed: boolean;
  isFirst: boolean;
  isLast: boolean;
  soundEnabled: boolean;
  soundVolume: number;
  soundPanelOpen: boolean;
  onSoundToggle: () => void;
  onSoundPanelToggle: () => void;
  onSoundVolumeChange: (volume: number) => void;
  onSave: () => void;
  onBack: () => void;
  onContinue: () => void;
  statusMessage?: string;
  onDismissStatus?: () => void;
  children: ReactNode;
  footerContent?: ReactNode;
}

const imageFor = (character: Character) => import.meta.env.BASE_URL + 'assets/' + character + '.webp';
const soundSamples: Array<[LessonSoundCue,string]> = [
  ['scroll','Scroll'],
  ['question','Question entry'],
  ['complete','Activity complete'],
  ['correct','Correct answer'],
  ['wrong','Try again'],
  ['hint','Hint'],
  ['next','Next activity'],
];

export function StudentLessonLayout(props: StudentLessonLayoutProps) {
  useEffect(() => {
    const timeout = window.setTimeout(() => playLessonSound('question'), 360);
    return () => window.clearTimeout(timeout);
  },[props.activityKey]);

  useEffect(() => {
    let lastPosition = window.scrollY;
    let lastCueAt = 0;
    const onScroll = () => {
      const current = window.scrollY;
      if (Math.abs(current-lastPosition)>420 && Date.now()-lastCueAt>1500) {
        playScrollCue();
        lastPosition=current;
        lastCueAt=Date.now();
      }
    };
    window.addEventListener('scroll',onScroll,{passive:true});
    return () => window.removeEventListener('scroll',onScroll);
  },[]);

  return (
    <div className={styles.lessonPage}>
      <div className={styles.lessonTop}>
        <div className={styles.brandLine}>
          <span className={styles.brandMark}><Sparkles size={18}/></span>
          <span><b>Lazy2Learn4Me Academy</b><small>{props.lessonLabel}</small></span>
        </div>
        <div className={styles.soundControls}>
          <button type="button" className={styles.soundToggle} onClick={props.onSoundToggle} aria-label={props.soundEnabled?'Mute sounds':'Turn sounds on'}>
            {props.soundEnabled?<Volume2 size={18}/>:<VolumeX size={18}/>}<span>{props.soundEnabled?'Sound on':'Muted'}</span>
          </button>
          <button type="button" className={styles.soundMore} onClick={props.onSoundPanelToggle} aria-expanded={props.soundPanelOpen}>Sound settings</button>
        </div>
      </div>
      {props.soundPanelOpen&&<section className={styles.soundPanel}>
        <div className={styles.soundPanelTop}><b>Seven Creator Studio sound effects</b><button type="button" onClick={props.onSoundPanelToggle}>Close</button></div>
        <label className={styles.volumeControl}>Volume <input type="range" min="0" max="100" value={Math.round(props.soundVolume*100)} onChange={(event)=>props.onSoundVolumeChange(Number(event.target.value)/100)}/><b>{Math.round(props.soundVolume*100)}%</b></label>
        <div className={styles.soundSamples}>{soundSamples.map(([cue,label])=><button key={cue} type="button" disabled={!props.soundEnabled} onClick={()=>playLessonSound(cue)}>{label}<Play size={12}/></button>)}</div>
      </section>}
      <section className={styles.lessonMain} aria-label="Student learning activities">
        <div className={styles.progressPanel}>
          <div className={styles.progressTopline}><span>{props.missionLabel}</span><b>{props.progressPercent}% complete</b></div>
          <div className={styles.progressTrack}><span style={{width:props.progressPercent+'%'}}/></div>
          <div className={styles.progressFoot}><span>Activity {props.activityNumber} of {props.totalActivities}</span><span>{props.duration}</span></div>
          {props.missionProgress&&<div className={styles.missionProgress}>{props.missionProgress}</div>}
        </div>
        <AnimatePresence mode="wait">
          <motion.section key={props.activityKey} className={styles.activityCard} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:.22}}>
            <div className={styles.activityHeading}>
              <div><span className={styles.activityEyebrow}>{props.skillLabel}</span><h1>{props.activityTitle}</h1><p>{props.instruction}</p></div>
              <span className={styles.timePill}>{props.duration}</span>
            </div>
            <div className={[styles.characterScene,styles['scene_'+props.sceneTone]].join(' ')}>
              <div className={styles.sceneBackdropShape}/>
              <div className={styles.sceneDialogue}>
                <span>{props.character==='alya'?'ALYA':'RAYAN'} SAYS</span>
                <b>{props.activityKey==='welcome'?'I have a creative mission for you!':props.activityKey==='gemini'?'Let’s turn your story into moving scenes!':props.activityKey==='mathDuration'?'Every clip adds to your total time.':props.activityKey==='storyIdeas'?'Let’s think of three different possibilities!':'Your idea is the beginning of something special.'}</b>
              </div>
              <div className={styles.sceneCharacters}>
                <img className={styles.characterPrimary} src={imageFor(props.character)} alt={props.character.replace('-',' ')}/>
                <img className={styles.characterPartner} src={imageFor(props.partner)} alt={props.partner.replace('-',' ')}/>
              </div>
            </div>
            <div className={styles.hintArea}>
              <button type="button" className={styles.hintButton} onClick={props.onHint}><Lightbulb size={17}/> Need a hint?</button>
              {props.hintOpen&&<p>{props.hint || 'Break the task into one small step. Think of one idea, try it and then improve it.'}</p>}
            </div>
            <div className={styles.activityContent}>{props.children}</div>
            <div className={styles.statusLine}>{props.completed?<><CheckCircle2 size={15}/> Activity saved on this device</>:props.ready?<><Check size={15}/> Ready to continue</>:<><LockKeyhole size={14}/> Complete this activity to continue</>}</div>
            <div className={styles.navigation}>
              <button type="button" className={styles.secondaryButton} onClick={props.onBack} disabled={props.isFirst}><ArrowLeft size={17}/> Back</button>
              <button type="button" className={styles.primaryButton} onClick={props.onContinue} disabled={!props.ready}>{props.isLast?'Finish & view portfolio':'Save & continue'}<ArrowRight size={17}/></button>
            </div>
          </motion.section>
        </AnimatePresence>
        {props.statusMessage&&<div className={styles.feedbackToast} role="status">{props.statusMessage}<button type="button" onClick={props.onDismissStatus}>Dismiss</button></div>}
        <div className={styles.sessionFooter}>
          <span><LockKeyhole size={14}/> Progress is saved in this browser.</span>
          <button type="button" onClick={props.onSave}><Save size={15}/> Save progress now</button>
        </div>
        {props.footerContent}
      </section>
    </div>
  );
}
