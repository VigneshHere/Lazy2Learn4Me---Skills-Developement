import { useMemo, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Download, LockKeyhole, Sparkles, Star } from 'lucide-react';
import './day-one-demo.scss';

type Answers = Record<string, string>;
const skillCards = [
  {id:'confidence',n:'01',title:'Confidence & Communication',tag:'Your voice matters',icon:'🌟',copy:'Confidence-na ellathayum theriyanum-nu illa. Theriyadhadha ketka courage irundhaa podhum.',task:'Imagine a new student joins your class. What is one friendly sentence you can say to make them comfortable?',placeholder:'Type your welcome sentence...'},
  {id:'english',n:'02',title:'Spoken English',tag:'Small sentences, big progress',icon:'💬',copy:'Perfect grammar wait panna vendam. Daily small sentences practice pannina fluency improve aagum.',task:'Introduce yourself in 3 simple English sentences. Include your name, class and one hobby.',placeholder:'Hello! My name is...'},
  {id:'speaking',n:'03',title:'Public Speaking',tag:'One idea at a time',icon:'🎤',copy:'Stage fear normal. Start with one person, one minute, one clear idea. Practice makes it easier.',task:'Your topic: “A skill every student should learn.” Write 3 points you would say in a one-minute talk.',placeholder:'Point 1...\nPoint 2...\nPoint 3...'},
  {id:'creative',n:'04',title:'Creative Thinking',tag:'There is more than one answer',icon:'💡',copy:'Problem vandhaa first answer mattum paakaama, at least three possible ideas yosichu paaru.',task:'A water bottle is usually used for drinking. Think of 3 other useful ways to reuse an empty bottle safely.',placeholder:'Idea 1...\nIdea 2...\nIdea 3...'},
  {id:'digital',n:'05',title:'Digital Literacy & Safety',tag:'Be smart. Be safe.',icon:'🛡️',copy:'Online-la ellame true illa. Verify pannunga, personal details share pannaadheenga, doubt irundhaa trusted adult-kitta sollunga.',task:'A stranger online asks for your school name, home address and phone number to give you a prize. What should you do?',placeholder:'I would... because...'},
];
const mathQuestions = [
  {q:'25% of 200 is:',opts:['25','40','50','75'],a:'50',why:'25% means 25 out of 100. (25 ÷ 100) × 200 = 50.'},
  {q:'Find the average of 10, 20 and 30.',opts:['15','20','25','30'],a:'20',why:'Average = total ÷ number of values = 60 ÷ 3 = 20.'},
  {q:'A pen costs ₹8. What is the cost of 7 pens?',opts:['₹48','₹54','₹56','₹64'],a:'₹56',why:'8 × 7 = ₹56.'},
  {q:'Complete the number pattern: 2, 4, 8, 16, __',opts:['18','24','30','32'],a:'32',why:'Each number is multiplied by 2.'},
  {q:'A journey of 120 km takes 2 hours. Average speed?',opts:['40 km/h','50 km/h','60 km/h','80 km/h'],a:'60 km/h',why:'Speed = distance ÷ time = 120 ÷ 2 = 60 km/h.'},
];
const timeline = ['Welcome & discover','Confidence & communication','Spoken English','Public speaking','Creative thinking','Digital skills','Maths & logical reasoning','Reflection & finish'];
function sendReport(payload: object) {
  const data = payload as {
    student: { name: string; grade: string; guardian: string; guardianEmail: string };
    answers: Record<string, string>;
    mathsAndLogic: { question: string; selected: string; correct: string; correctAnswer: boolean }[];
    score: string;
    submittedAt: string;
  };
  const bodyLines = [
    'Lazy2Learn4Me Academy | Class 01 – Discover Your Skills',
    'Submitted: ' + data.submittedAt,
    'Student: ' + data.student.name + ' | Grade: ' + data.student.grade,
    'Parent/Guardian: ' + (data.student.guardian || 'Not provided'),
    'Parent email: ' + (data.student.guardianEmail || 'Not provided'),
    '',
    'ACTIVITY ANSWERS',
    ...Object.entries(data.answers).map(([key, value]) => key.toUpperCase() + ': ' + value),
    '',
    'MATHS & LOGIC: ' + data.score,
    ...data.mathsAndLogic.map((item, i) => (i + 1) + '. ' + item.question + ' | Student: ' + item.selected + ' | Correct: ' + item.correct + ' | ' + (item.correctAnswer ? 'Correct' : 'Review')),
    '',
    'Please review and use these responses to plan the next lesson.',
  ];
  const compose =
    'https://mail.google.com/mail/?view=cm&fs=1&to=lazy2learn4me%40gmail.com&su=' +
    encodeURIComponent('Lazy2Learn4Me | Class 01 student report - ' + data.student.name) +
    '&body=' + encodeURIComponent(bodyLines.join(String.fromCharCode(10)));
  window.location.assign(compose);
}
function saveReport(payload: object) {
  const blob = new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href=url; a.download='Lazy2Learn4Me-Class01-Report.json'; a.click(); URL.revokeObjectURL(url);
}
export function DayOneDemo() {
  const [step,setStep]=useState(-1);
  const [student,setStudent]=useState({name:'',grade:'',guardian:'',guardianEmail:''});
  const [consent,setConsent]=useState(false);
  const [answers,setAnswers]=useState<Answers>({});
  const [quiz,setQuiz]=useState<Record<number,string>>({});
  const [finished,setFinished]=useState(false);
  const [showDayTwo,setShowDayTwo]=useState(false);
  const [showAnswers,setShowAnswers]=useState(false);
  const progress=Math.round(Math.max(0,step+1)/8*100);
  const score=mathQuestions.reduce((n,q,i)=>n+(quiz[i]===q.a?1:0),0);
  const report=useMemo(()=>({programme:'Lazy2Learn4Me Academy',class:'Class 01 – Discover Your Skills',submittedAt:new Date().toISOString(),student,guardianConsent:consent,answers,mathsAndLogic:mathQuestions.map((q,i)=>({question:q.q,selected:quiz[i]||'Not answered',correct:q.a,correctAnswer:quiz[i]===q.a})),score:score+'/'+mathQuestions.length,reflection:answers.reflection||''}),[student,consent,answers,quiz,score]);
  const update=(key:string,value:string)=>setAnswers(p=>({...p,[key]:value}));
  const next=()=>setStep(s=>Math.min(7,s+1));
  const back=()=>setStep(s=>Math.max(-1,s-1));
  const start=()=>{if(student.name.trim()&&student.grade&&consent) setStep(0);};
  if(finished && showDayTwo) return <div className="daytwo-embed"><iframe title="Lazy2Learn4Me Day 2 activities" src={`${import.meta.env.BASE_URL}class-02.html`} /></div>;
  if(finished) return <div className="dayone"><div className="finish-card"><span className="finish-icon">🎉</span><p className="eyebrow">CLASS 01 COMPLETE</p><h1>Super work, {student.name.split(' ')[0]}!</h1><p>You explored six important skills and completed your first learning journey.</p><div className="score-panel"><strong>{score}/{mathQuestions.length}</strong><span>Maths & logic score</span></div><div className="finish-actions"><button className="primary" onClick={()=>saveReport(report)}><Download size={18}/> Download teacher report</button><button className="secondary" onClick={()=>sendReport(report)}>Email report to teacher</button></div><p className="fineprint">Your report stays on this device until you choose to download it or send it. Email opens Gmail with the report details filled in; press Send there.</p><div className="continue-day"><h2>Ready for the next step?</h2><p>Continue to Day 2 without opening a new student link.</p><button className="primary" onClick={()=>setShowDayTwo(true)}>Continue to Day 2 <ChevronRight size={18}/></button></div></div></div>;
  return <div className="dayone">
    <header className="d1-header"><a className="d1-brand" href="#"><img className="brand-logo" src={`${import.meta.env.BASE_URL}assets/lazy2learn4me-logo.webp`} alt="Lazy2Learn4Me logo"/><span>Lazy2Learn4Me<small>ACADEMY</small></span></a><span className="class-pill">CLASS 01 · DAY 1</span></header>
    {step===-1 ? <section className="d1-hero"><div className="hero-copy"><span className="eyebrow">YOUR FIRST SKILL ADVENTURE</span><h1>Discover the <em>superpowers</em> inside you.</h1><p>Six real-life skills. Fun challenges. One confident you. Ready to begin?</p><div className="hero-chips"><span>🌟 Confidence</span><span>💬 English</span><span>🎤 Speaking</span><span>💡 Creativity</span><span>🛡️ Digital safety</span><span>🧠 Maths & logic</span></div></div><div className="hero-art"><div className="sun-disc">✦</div><div className="orbit orbit-one">💬</div><div className="orbit orbit-two">💡</div><div className="orbit orbit-three">🧠</div><div className="hero-book">YOUR<br/>IDEAS<br/><b>MATTER.</b></div><div className="hero-caption">Curiosity is your superpower.</div></div><div className="profile-card"><div><span className="eyebrow">LET'S GET STARTED</span><h2>First, tell us about you</h2><p>Only the basic details needed for today's class.</p></div><div className="profile-grid"><label>Student name<input value={student.name} onChange={e=>setStudent(p=>({...p,name:e.target.value}))} placeholder="Your first name" maxLength={60}/></label><label>Grade / Standard<select value={student.grade} onChange={e=>setStudent(p=>({...p,grade:e.target.value}))}><option value="">Choose grade</option>{['6','7','8','9','10','11','12'].map(x=><option key={x} value={x}>Grade {x}</option>)}</select></label><label>Parent / Guardian name <span className="optional">(optional)</span><input value={student.guardian} onChange={e=>setStudent(p=>({...p,guardian:e.target.value}))} placeholder="Parent or guardian" maxLength={60}/></label><label>Parent email <span className="optional">(optional)</span><input type="email" value={student.guardianEmail} onChange={e=>setStudent(p=>({...p,guardianEmail:e.target.value}))} placeholder="For class communication" maxLength={100}/></label></div><label className="consent"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/><span>I am a parent/guardian, or I have my parent/guardian's permission to take part and submit these learning answers to my teacher.</span></label><button className="primary start-button" disabled={!student.name.trim()||!student.grade||!consent} onClick={start}>Start my class <ChevronRight size={19}/></button><p className="privacy"><LockKeyhole size={14}/> Please do not enter your home address, phone number, passwords or private information.</p></div></section> :
    <><div className="progress-wrap"><div className="progress-top"><span>YOUR LEARNING JOURNEY</span><span>{Math.min(step+1,8)} OF 8</span></div><div className="progress-track"><span style={{width:progress+'%'}}/></div><div className="timeline">{timeline.map((t,i)=><span key={t} className={i<=step?'active':''}>{i+1}</span>)}</div></div>
    <section className="lesson-wrap">
      {step===0 && <article className="lesson-card intro"><span className="eyebrow">WELCOME, {student.name.toUpperCase()}!</span><div className="character-mentors"><div><img src={`${import.meta.env.BASE_URL}assets/alya.webp`} alt="Alya"/><b>Alya</b></div><div><img src={`${import.meta.env.BASE_URL}assets/lazy-sir.webp`} alt="Lazy Sir"/><b>Lazy Sir</b></div><div><img src={`${import.meta.env.BASE_URL}assets/rayan.webp`} alt="Rayan"/><b>Rayan</b></div></div><h1>Skills are your everyday <em>superpowers.</em></h1><p>Marks matter, but life also asks you to communicate, solve problems, think creatively, use technology safely and make decisions.</p><div className="mentor-note"><span>🧑‍🏫</span><div><b>Lazy Sir says:</b><p>“Perfect-aa answer sollanum nu pressure illa. Honest-aa try pannunga. Mistake-na learning-oda part!”</p></div></div><div className="mini-grid">{skillCards.map(c=><div key={c.id}><span>{c.icon}</span><b>{c.title}</b></div>)}<div><span>🧠</span><b>Maths & Logic</b></div></div><p className="challenge">Today's mission: discover what you can already do and choose one skill to grow.</p></article>}
      {step>=1&&step<=5 && (()=>{const c=skillCards[step-1];if(!c)return null;return <article className="lesson-card"><div className="lesson-heading"><span className="big-icon">{c.icon}</span><span className="eyebrow">SKILL {c.n} · {c.tag}</span></div><h1>{c.title}</h1><p className="lesson-copy">{c.copy}</p><div className="activity-box"><span className="eyebrow">YOUR TURN · ACTIVITY</span><h3>{c.task}</h3><textarea value={answers[c.id]||''} onChange={e=>update(c.id,e.target.value)} placeholder={c.placeholder} rows={5} maxLength={500}/><span className="char-count">{(answers[c.id]||'').length}/1200</span></div><div className="tip"><Sparkles size={17}/><span>Tip: Think in your own words. There is no need to copy a model answer.</span></div></article>})()}
      {step===6 && <article className="lesson-card"><span className="eyebrow">SKILL 06 · THINK SMART</span><h1>Maths & Logical Reasoning</h1><p className="lesson-copy">Competitive exams use basic concepts in clever ways. Build accuracy first, then speed. Try these five foundation questions.</p><div className="quiz-list">{mathQuestions.map((q,i)=><div className="quiz-item" key={q.q}><div className="quiz-q"><span>Q{i+1}</span><b>{q.q}</b></div><div className="quiz-options">{q.opts.map(o=><button key={o} className={quiz[i]===o?'chosen':''} onClick={()=>setQuiz(p=>({...p,[i]:o}))}>{o}</button>)}</div>{showAnswers&&<p className={quiz[i]===q.a?'right':'explain'}>{quiz[i]===q.a?'Correct! ':'Answer: '+q.a+'. '}{q.why}</p>}</div>)}</div><button className="text-button" onClick={()=>setShowAnswers(v=>!v)}>{showAnswers?'Hide explanations':'Check answers & explanations'}</button></article>}
      {step===7 && <article className="lesson-card"><span className="eyebrow">FINAL REFLECTION</span><h1>Your next step starts <em>today.</em></h1><p className="lesson-copy">Pause and think about what you discovered. Your answers help your teacher plan the next class.</p><div className="activity-box"><h3>1. Which skill do you most want to improve, and why?</h3><textarea rows={3} value={answers.reflection||''} onChange={e=>update('reflection',e.target.value)} placeholder="I want to improve... because..." maxLength={1200}/></div><div className="activity-box"><h3>2. What is one small action you will try this week?</h3><textarea rows={3} value={answers.action||''} onChange={e=>update('action',e.target.value)} placeholder="This week, I will..." maxLength={1200}/></div><div className="report-preview"><CheckCircle2/><div><b>Your class report is ready</b><p>{student.name} · Grade {student.grade} · Maths score {score}/5</p></div></div><button className="primary finish-button" onClick={()=>setFinished(true)}>Finish class & prepare report <Star size={18}/></button></article>}
      <div className="lesson-nav"><button className="secondary" onClick={back}><ChevronLeft size={17}/> Back</button><span>{step===6?'5 quick questions':step===7?'Almost there':'Take your time'}</span>{step<7&&<button className="primary" onClick={next}>Continue <ChevronRight size={17}/></button>}</div>
    </section></>}
    <footer className="d1-footer"><span>LAZY2LEARN4ME ACADEMY</span><span>Understand. Don’t just memorize.</span></footer>
  </div>;
}
