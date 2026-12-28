import { useEffect, useMemo, useRef, useState } from 'react';
import { AudioLines, CheckCircle2, Clipboard, Download, ExternalLink, FileImage, FileText, LockKeyhole, MessageCircle, Pause, Play, Rocket, Sparkles } from 'lucide-react';
import { StudentLessonLayout } from './StudentLessonLayout';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { getLessonSoundVolume, isLessonSoundEnabled, playLessonSound, setLessonSoundEnabled, setLessonSoundVolume } from '../../lib/student-lesson-sounds';
import styles from './DayFourCreatorStudio.module.scss';

type Character = 'alya' | 'rayan';
type Step = {
  id: string;
  mission: number;
  skill: string;
  title: string;
  time: string;
  character: Character;
  partner: Character;
  scene: 'classroom' | 'conversation' | 'microphone' | 'storybook' | 'creator' | 'studio' | 'video' | 'maths' | 'finish';
  instruction: string;
  hint?: string;
};
type StoredState = {
  alias: string;
  fields: Record<string, string>;
  checks: Record<string, boolean>;
  choices: Record<string, string>;
  firstChoices: Record<string, string>;
  attempts: Record<string, string[]>;
  completed: string[];
  stepIndex: number;
  updatedAt: string;
};

const STORAGE_KEY = 'lazy2learn4me-class04-creator-studio-v1';
const ASSET_DB = 'lazy2learn4me-class04-assets';
const ASSET_STORE = 'images';
const steps: Step[] = [
  {id:'welcome',mission:0,skill:'WELCOME',title:'Welcome to Creator Studio',time:'4 min',character:'alya',partner:'rayan',scene:'studio',instruction:'Today you are the creator. By the end of this adventure, you will have a channel idea, original character, first story, video plan and publishing pack.'},
  {id:'audience',mission:1,skill:'CONFIDENCE & COMMUNICATION',title:'Audience Detective',time:'4 min',character:'alya',partner:'rayan',scene:'conversation',instruction:'A creator should understand the people who may watch their videos. Choose the audience you would most enjoy creating for.',hint:'Think about what you enjoy teaching, explaining or making people smile about.'},
  {id:'channelExplain',mission:1,skill:'CONFIDENCE & COMMUNICATION',title:'Explain your channel idea',time:'4 min',character:'rayan',partner:'alya',scene:'conversation',instruction:'Imagine a new viewer asks: “What is your channel about, and why should I watch?” Explain it in your own words.',hint:'Mention the topic, the kind of videos and what a viewer may learn or enjoy.'},
  {id:'viewerFeedback',mission:1,skill:'CONFIDENCE & COMMUNICATION',title:'Respond to a viewer',time:'4 min',character:'rayan',partner:'alya',scene:'conversation',instruction:'A viewer says: “I could not understand that part of your video.” Choose a response that helps you improve.',hint:'Good creators listen to feedback without arguing or blaming the viewer.'},
  {id:'openingStyle',mission:2,skill:'SPOKEN ENGLISH',title:'Find a strong video opening',time:'3 min',character:'alya',partner:'rayan',scene:'microphone',instruction:'Which opening makes a viewer curious about a video on how plants make food?',hint:'A question can invite a viewer to think before the explanation begins.'},
  {id:'voiceLines',mission:2,skill:'SPOKEN ENGLISH',title:'Write your first voice-over',time:'4 min',character:'alya',partner:'rayan',scene:'microphone',instruction:'Write three short lines: welcome the viewer, ask an interesting question and introduce what they will discover. Use English, Tamil or Tanglish.'},
  {id:'voicePractice',mission:2,skill:'SPOKEN ENGLISH',title:'Practise your creator voice',time:'3 min',character:'rayan',partner:'alya',scene:'microphone',instruction:'Read your three lines aloud. Try once slowly, then again with expression and natural pauses. You do not need to record your face or share your voice online.'},
  {id:'channelPitch',mission:3,skill:'PUBLIC SPEAKING',title:'Prepare your 30-second channel pitch',time:'5 min',character:'alya',partner:'rayan',scene:'microphone',instruction:'Present four points in your own words: your channel idea, intended viewers, what they will enjoy and your first video topic.'},
  {id:'pitchPractice',mission:3,skill:'PUBLIC SPEAKING',title:'Deliver your channel pitch',time:'5 min',character:'rayan',partner:'alya',scene:'microphone',instruction:'Speak your pitch aloud as if you are introducing your channel at a school creativity event. A timer will help you practise for 30 seconds.'},
  {id:'character',mission:4,skill:'CREATIVE THINKING & PROBLEM-SOLVING',title:'Invent your original cartoon character',time:'3 min',character:'alya',partner:'rayan',scene:'storybook',instruction:'Create a character that belongs to your story world. Do not copy a famous cartoon or someone else’s character. Give your character a personality, a special quality, a weakness and a dream.'},
  {id:'storyIdeas',mission:4,skill:'CREATIVE THINKING & PROBLEM-SOLVING',title:'Three-story idea challenge',time:'3 min',character:'rayan',partner:'alya',scene:'storybook',instruction:'Imagine: your character discovers a mysterious box in a school garden. Invent three different stories about what might happen next. Do not use the first idea three times.'},
  {id:'storyChoice',mission:4,skill:'CREATIVE THINKING & PROBLEM-SOLVING',title:'Choose a story and solve its problem',time:'3 min',character:'alya',partner:'rayan',scene:'storybook',instruction:'Choose your favourite idea. Describe the problem, what happens when the first attempt fails, the clever solution and one thing the viewer can learn.'},
  {id:'storyboard',mission:4,skill:'CREATIVE THINKING & PROBLEM-SOLVING',title:'Build your six-scene storyboard',time:'3 min',character:'rayan',partner:'alya',scene:'storybook',instruction:'Turn your story into six short scenes: character introduction, discovery, problem, investigation, solution and final takeaway. One clear action in each scene is enough.'},
  {id:'break',mission:0,skill:'SHORT BREAK',title:'Five-minute screen break',time:'5 min',character:'alya',partner:'rayan',scene:'finish',instruction:'Take a real break away from the screen. Stand up, stretch gently, relax your eyes and have some water. Come back when your five-minute break is over.'},
  {id:'channelIdentity',mission:5,skill:'DIGITAL SKILLS · CHANNEL BRAND',title:'Choose your channel identity',time:'5 min',character:'alya',partner:'rayan',scene:'creator',instruction:'Choose a channel name, a short tagline and a simple description. A clear identity helps viewers understand what your channel offers.'},
  {id:'logo',mission:5,skill:'DIGITAL SKILLS · LOGO DESIGN',title:'Create your channel logo',time:'5 min',character:'rayan',partner:'alya',scene:'creator',instruction:'Use ChatGPT with an adult-approved account to create an original mascot logo. Keep it simple enough to recognise as a small profile picture. You can attach the downloaded image to your project here.'},
  {id:'banner',mission:5,skill:'DIGITAL SKILLS · CHANNEL BANNER',title:'Design your YouTube banner',time:'5 min',character:'alya',partner:'rayan',scene:'creator',instruction:'Create a wide banner that matches your logo. YouTube recommends a 2560 × 1440 pixel banner; keep the important name and tagline near the centre so they remain visible on different screens.'},
  {id:'videoScript',mission:5,skill:'DIGITAL SKILLS · SCRIPT & STORYLINE',title:'Write your first video script',time:'8 min',character:'rayan',partner:'alya',scene:'studio',instruction:'Use ChatGPT to expand your original story into a short animated-video script. Ask for narration, character dialogue and visual scene descriptions separately. Review the result and keep your own ideas.'},
  {id:'scenePrompts',mission:5,skill:'DIGITAL SKILLS · STORYBOARD PROMPTS',title:'Turn scenes into video prompts',time:'5 min',character:'rayan',partner:'alya',scene:'video',instruction:'Create a separate visual prompt for each of your six storyboard scenes. Repeat the same character description in every prompt to help the character look consistent.'},
  {id:'gemini',mission:5,skill:'DIGITAL SKILLS · GOOGLE GEMINI VIDEO',title:'Create animated scenes with Gemini',time:'12 min',character:'alya',partner:'rayan',scene:'video',instruction:'An adult must operate Gemini video generation because it is not available to under-18 users. You can prepare, copy and organise the prompts, then watch the adult-generated scenes and note what needs improvement.'},
  {id:'editing',mission:5,skill:'DIGITAL SKILLS · EDITING & THUMBNAIL',title:'Assemble your first video',time:'5 min',character:'rayan',partner:'alya',scene:'video',instruction:'Plan the clip order, narration, captions, sound and thumbnail. Use only original or properly licensed visuals and music. A short vertical pilot of around 30–60 seconds is a useful first project.'},
  {id:'seo',mission:5,skill:'DIGITAL SKILLS · YOUTUBE SEO',title:'Prepare your publishing package',time:'7 min',character:'alya',partner:'rayan',scene:'creator',instruction:'Use ChatGPT to prepare accurate titles, a description, relevant hashtags, comma-separated tags and a thumbnail idea based on the finished video. Do not promise views or use misleading clickbait.'},
  {id:'publish',mission:5,skill:'DIGITAL SKILLS · SAFE PUBLISHING',title:'Review before publishing',time:'3 min',character:'alya',partner:'rayan',scene:'creator',instruction:'The channel and upload must be managed by a parent or guardian. Review privacy, the correct audience setting, copyright, personal information and visibility before anything is published.'},
  {id:'mathDuration',mission:6,skill:'MATHS & LOGICAL REASONING',title:'Calculate your video duration',time:'4 min',character:'rayan',partner:'alya',scene:'maths',instruction:'A video has six clips. Change the clip lengths and calculate the total. Then work out how many seconds remain before a 60-second target.'},
  {id:'mathOrder',mission:6,skill:'MATHS & LOGICAL REASONING',title:'Put your scenes in order',time:'3 min',character:'alya',partner:'rayan',scene:'maths',instruction:'A story needs a sensible sequence. Which order will help the viewer understand the story from beginning to end?',hint:'First introduce the character. Then reveal something, show the problem and move towards a solution.'},
  {id:'mathVotes',mission:6,skill:'MATHS & LOGICAL REASONING',title:'Read the thumbnail vote chart',time:'3 min',character:'rayan',partner:'alya',scene:'maths',instruction:'A class is choosing between three thumbnail ideas. Read the vote totals, identify the most popular option and calculate the difference.',hint:'Find the largest number first. Then subtract Thumbnail A’s votes from it.'},
  {id:'portfolio',mission:6,skill:'YOUR CREATOR PORTFOLIO',title:'Your first creator project',time:'2 min',character:'alya',partner:'rayan',scene:'finish',instruction:'Look at everything you created today. Save your progress and prepare a copy of your creator portfolio to share with your parent or guardian.'},
];

const missionNames = ['Welcome','Confidence & Communication','Spoken English','Public Speaking','Creative Thinking','Digital Skills','Maths & Logical Reasoning'];
const promptIntro = 'Act as a friendly creative mentor for a Class 6 beginner. Keep the task age-appropriate, explain one step at a time, encourage original ideas, do not do all the thinking for the student, and never ask for personal information. ';
const escapeHtml = (value: string) => value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

function openAssetDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('Image storage is not available in this browser.'));
      return;
    }
    const request = indexedDB.open(ASSET_DB, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(ASSET_STORE)) db.createObjectStore(ASSET_STORE);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Could not open local image storage.'));
  });
}

async function saveLocalImage(key: string, file: File): Promise<void> {
  const db = await openAssetDatabase();
  await new Promise<void>((resolve, reject) => {
    const transaction = db.transaction(ASSET_STORE, 'readwrite');
    transaction.objectStore(ASSET_STORE).put(file, key);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error || new Error('Could not save image.'));
    transaction.onabort = () => reject(transaction.error || new Error('Image save was cancelled.'));
  });
  db.close();
}

async function loadLocalImage(key: string): Promise<Blob | null> {
  const db = await openAssetDatabase();
  const result = await new Promise<Blob | null>((resolve, reject) => {
    const request = db.transaction(ASSET_STORE, 'readonly').objectStore(ASSET_STORE).get(key);
    request.onsuccess = () => resolve((request.result as Blob | undefined) ?? null);
    request.onerror = () => reject(request.error || new Error('Could not read image.'));
  });
  db.close();
  return result;
}

function makeChannelPrompt(name: string, tagline: string, audience: string, topic: string): string {
  return promptIntro + 'Help me finalise a new original cartoon YouTube channel. Channel name: ' + (name || '[channel name]') +
    '. Tagline: ' + (tagline || '[tagline]') + '. Intended viewers: ' + (audience || '[audience]') +
    '. Main idea: ' + (topic || '[channel idea]') +
    '. Give me three improved channel descriptions, five original video topics and a simple consistent colour palette. Do not copy existing brands or characters.';
}
function makeLogoPrompt(name: string, tagline: string, character: string, colours: string): string {
  return 'Create an original, friendly cartoon mascot logo for a YouTube channel named "' + (name || '[Channel Name]') +
    '". Tagline: "' + (tagline || '[Tagline]') + '". Main character: ' + (character || '[original character description]') +
    '. Colour palette: ' + (colours || 'two cheerful colours and one dark contrast') +
    '. Make it clear at a small profile-picture size, with a simple silhouette, readable lettering and a transparent or clean background. Original design only; do not imitate famous cartoon characters, logos or studios.';
}
function makeBannerPrompt(name: string, tagline: string, about: string): string {
  return 'Create a wide YouTube channel banner for "' + (name || '[Channel Name]') + '". Tagline: "' + (tagline || '[Tagline]') +
    '". Channel theme: ' + (about || '[channel description]') +
    '. Canvas 2560 x 1440 pixels. Place the channel name and tagline in the central safe area, with original cartoon characters and a clean colourful background. Keep important text away from the edges. Do not imitate an existing channel.';
}
function makeScriptPrompt(data: Record<string,string>): string {
  return promptIntro + 'Write an original 45–60 second animated YouTube Short for Class 6-friendly viewers. Channel: ' +
    (data.channelName || '[channel]') + '. Main character: ' + (data.characterName || '[character]') +
    '. Character personality: ' + (data.characterPersonality || '[personality]') +
    '. Story idea: ' + (data.storyChosen || '[selected idea]') +
    '. Problem: ' + (data.storyProblem || '[problem]') + '. Failed first attempt: ' + (data.storyAttempt || '[first attempt]') +
    '. Solution: ' + (data.storySolution || '[solution]') + '. Learning takeaway: ' + (data.storyTakeaway || '[takeaway]') +
    '. Start with a curiosity hook. Provide narration, character dialogue and visual direction in separate sections. Use simple language and check factual claims.';
}
function makeScenePrompt(data: Record<string,string>, sceneIndex: number): string {
  const sceneNames = ['Character introduction','Discovery','Problem appears','Investigation','Solution','Final takeaway'];
  const key = 'scene' + String(sceneIndex + 1);
  return 'Create one 5–10 second animated scene for an original cartoon short. Channel: ' + (data.channelName || '[channel]') +
    '. Keep this character identical to the reference image: ' + (data.characterName || '[character]') +
    ', ' + (data.characterPersonality || '[description]') +
    '. Scene ' + String(sceneIndex + 1) + ': ' + sceneNames[sceneIndex] +
    '. Action and narration: ' + (data[key] || '[scene action]') +
    '. Maintain the same outfit, face, colours and proportions as the reference. Show one clear action, expressive movement and a suitable background. No text overlays, logos or extra characters unless requested.';
}
function makeSeoPrompt(data: Record<string,string>): string {
  return 'Act as a careful YouTube publishing assistant. Review this finished video. Channel: ' + (data.channelName || '[channel]') +
    '. Audience: ' + (data.audience || '[audience]') + '. Language: ' + (data.videoLanguage || 'Tamil / English / Tanglish') +
    '. Storyline: ' + (data.storyChosen || '[story]') + '. Script or video summary: ' + (data.videoScript || '[paste summary]') +
    '. Suggest five accurate titles, one recommended title with a reason, a clear description with useful opening lines, relevant hashtags, comma-separated tags and a thumbnail concept. Suggest two reasonable India posting-time test windows, but explain that there is no guaranteed best time for a new channel. Do not use clickbait, unrelated hashtags or promises of views.';
}

export function DayFourCreatorStudio() {
  useDocumentTitle('Class 04 – My First Creator Studio');
  const [loaded,setLoaded] = useState(false);
  const [state,setState] = useState<StoredState>({
    alias:'',fields:{clip1:'6',clip2:'8',clip3:'10',clip4:'8',clip5:'9',clip6:'7'},checks:{},choices:{},firstChoices:{},attempts:{},completed:[],stepIndex:0,updatedAt:''
  });
  const [soundOn,setSoundOn] = useState(isLessonSoundEnabled());
  const [volume,setVolume] = useState(getLessonSoundVolume());
  const [soundPanel,setSoundPanel] = useState(false);
  const [hintOpen,setHintOpen] = useState(false);
  const [copyMessage,setCopyMessage] = useState('');
  const [speechSeconds,setSpeechSeconds] = useState(30);
  const [speechRunning,setSpeechRunning] = useState(false);
  const [logoPreview,setLogoPreview] = useState('');
  const [bannerPreview,setBannerPreview] = useState('');
  const [assetMessage,setAssetMessage] = useState('');
  const speechTimer = useRef<number | null>(null);
  const previewUrls = useRef<string[]>([]);

  const activeIndex = Math.max(0, Math.min(state.stepIndex, steps.length - 1));
  const activeStep = steps[activeIndex]!;
  const missionSteps = steps.filter((step) => step.mission === activeStep.mission);
  const missionComplete = state.completed.filter((id) => missionSteps.some((step) => step.id === id)).length;
  const percent = Math.round((state.completed.length / steps.length) * 100);
  const currentAnswer = (key: string) => state.fields[key] || '';
  const currentChoice = (key: string) => state.choices[key] || '';
  const answerKey = (key: string, value: string) => setState((current) => ({
    ...current,
    fields:{...current.fields,[key]:value},
    updatedAt:new Date().toISOString(),
  }));
  const setChoice = (key: string, value: string) => {
    const step = steps.find((item) => item.id === key);
    const quizMap: Record<string,string> = {
      viewerFeedback:'ask', openingStyle:'curiosity', mathsOrder:'order', mathsVotes:'b'
    };
    const expected = quizMap[key];
    const correct = !expected || expected === value;
    setState((current) => ({
      ...current,
      choices:{...current.choices,[key]:value},
      firstChoices:{...current.firstChoices,[key]:current.firstChoices[key] ?? value},
      attempts:{...current.attempts,[key]:[...(current.attempts[key] || []),value]},
      updatedAt:new Date().toISOString(),
    }));
    playLessonSound(expected ? (correct ? 'correct' : 'wrong') : 'question');
    if (!correct && step?.hint) setHintOpen(false);
  };
  const markCheck = (key: string, value: boolean) => setState((current) => ({
    ...current,
    checks:{...current.checks,[key]:value},
    updatedAt:new Date().toISOString(),
  }));
  const completeActivity = (id: string) => setState((current) => ({
    ...current,
    completed:current.completed.includes(id)?current.completed:[...current.completed,id],
    updatedAt:new Date().toISOString(),
  }));

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<StoredState>;
        setState((current) => ({
          ...current,
          ...parsed,
          fields:{clip1:'6',clip2:'8',clip3:'10',clip4:'8',clip5:'9',clip6:'7',...(parsed.fields || {})},
          checks:parsed.checks || {},
          choices:parsed.choices || {},
          firstChoices:parsed.firstChoices || {},
          attempts:parsed.attempts || {},
          completed:Array.isArray(parsed.completed)?parsed.completed:[],
          stepIndex:typeof parsed.stepIndex==='number'?Math.max(0,Math.min(parsed.stepIndex,steps.length-1)):0,
        }));
      }
    } catch {
      // A damaged local record must not prevent a new session from opening.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    const value = {...state,updatedAt:new Date().toISOString()};
    try {
      window.localStorage.setItem(STORAGE_KEY,JSON.stringify(value));
    } catch {
      setCopyMessage('Some progress could not be saved. Download your report as a backup.');
    }
  }, [loaded,state]);

  useEffect(() => {
    setLessonSoundEnabled(soundOn);
  }, [soundOn]);
  useEffect(() => {
    setLessonSoundVolume(volume);
  }, [volume]);

  useEffect(() => () => {
    if (speechTimer.current !== null) window.clearInterval(speechTimer.current);
  }, []);

  useEffect(() => {
    void loadLocalImage('logo').then((blob) => {
      if (blob) { const url = URL.createObjectURL(blob); previewUrls.current.push(url); setLogoPreview(url); }
    }).catch(() => undefined);
    void loadLocalImage('banner').then((blob) => {
      if (blob) { const url = URL.createObjectURL(blob); previewUrls.current.push(url); setBannerPreview(url); }
    }).catch(() => undefined);
    return () => { previewUrls.current.forEach((url) => URL.revokeObjectURL(url)); previewUrls.current = []; };
  }, []);

  const ready = useMemo(() => {
    const f = state.fields;
    const c = state.checks;
    const ch = state.choices;
    switch(activeStep.id) {
      case 'welcome': return true;
      case 'break': return true;
      case 'audience': return Boolean(ch.audience);
      case 'channelExplain': return (f.channelExplanation || '').trim().length >= 20;
      case 'viewerFeedback': return ch.viewerFeedback === 'ask';
      case 'openingStyle': return ch.openingStyle === 'curiosity';
      case 'voiceLines': return (f.voiceLines || '').trim().length >= 20;
      case 'voicePractice': return c.voicePractised === true;
      case 'channelPitch': return (f.channelPitch || '').trim().length >= 20;
      case 'pitchPractice': return c.pitchPractised === true;
      case 'character': return ['characterName','characterPersonality','characterSpecial','characterWeakness','characterDream'].every((key) => (f[key] || '').trim().length >= 2);
      case 'storyIdeas': return ['storyIdea1','storyIdea2','storyIdea3'].every((key) => (f[key] || '').trim().length >= 8);
      case 'storyChoice': return (f.storyChosen || '').trim().length >= 8 && (f.storyProblem || '').trim().length >= 8 && (f.storyAttempt || '').trim().length >= 8 && (f.storySolution || '').trim().length >= 8 && (f.storyTakeaway || '').trim().length >= 8;
      case 'storyboard': return Array.from({length:6},(_,i)=>'scene'+(i+1)).every((key) => (f[key] || '').trim().length >= 5);
      case 'channelIdentity': return (f.channelName || '').trim().length >= 3 && (f.channelTagline || '').trim().length >= 5 && (f.channelAbout || '').trim().length >= 15;
      case 'logo': return c.logoCreated === true;
      case 'banner': return c.bannerCreated === true;
      case 'videoScript': return (f.videoScript || '').trim().length >= 30;
      case 'scenePrompts': return c.scenePromptsPrepared === true;
      case 'gemini': return c.geminiAttempted === true || c.geminiPromptsReady === true;
      case 'editing': return (f.thumbnailIdea || '').trim().length >= 10 && c.editingPlanDone === true;
      case 'seo': return (f.videoTitle || '').trim().length >= 5 && (f.videoDescription || '').trim().length >= 10 && (f.hashtags || '').trim().length >= 3 && c.seoPromptUsed === true;
      case 'publish': return ['guardianManaged','audienceReviewed','privacyChecked','rightsChecked','privateReview'].every((key) => c[key] === true);
      case 'mathDuration': return Array.from({length:6},(_,i)=>Number(f['clip'+(i+1)]||0)).every((value)=>Number.isFinite(value)&&value>=1&&value<=30);
      case 'mathOrder': return ch.mathsOrder === 'order';
      case 'mathVotes': return ch.mathsVotes === 'b';
      case 'portfolio': return true;
      default: return false;
    }
  },[activeStep.id,state.fields,state.checks,state.choices]);

  const moveTo = (next: number) => {
    if (speechTimer.current !== null) window.clearInterval(speechTimer.current);
    speechTimer.current = null;
    setSpeechRunning(false);
    setHintOpen(false);
    setState((current) => ({...current,stepIndex:Math.max(0,Math.min(next,steps.length-1)),updatedAt:new Date().toISOString()}));
    window.scrollTo({top:0,behavior:'smooth'});
  };
  const handleContinue = () => {
    if (!ready) return;
    completeActivity(activeStep.id);
    playLessonSound('complete');
    if (activeIndex < steps.length - 1) {
      window.setTimeout(() => {
        playLessonSound('next');
        moveTo(activeIndex + 1);
      }, 760);
    }
  };
  const handleBack = () => {
    if (activeIndex === 0) return;
    window.setTimeout(() => playLessonSound('next'),80);
    moveTo(activeIndex - 1);
  };
  const showHint = () => {
    setHintOpen(true);
    playLessonSound('hint');
  };
  const setSound = (enabled: boolean) => {
    setSoundOn(enabled);
    setLessonSoundEnabled(enabled);
    if (enabled) playLessonSound('question',true);
  };
  const promptCopy = async (value: string, message: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const area = document.createElement('textarea');
        area.value = value;
        area.setAttribute('readonly','');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        const copied = document.execCommand('copy');
        area.remove();
        if (!copied) throw new Error('Clipboard unavailable');
      }
      setCopyMessage(message);
    } catch {
      setCopyMessage('Copy was blocked by the browser. Select the prompt text and copy it manually.');
    }
  };
  const openExternal = (url: string) => {
    window.open(url,'_blank','noopener,noreferrer');
  };
  const updateFile = async (key: 'logo'|'banner', file?: File) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) { setAssetMessage('Please choose an image file.'); return; }
    if (file.size > 6 * 1024 * 1024) { setAssetMessage('Please choose an image smaller than 6 MB.'); return; }
    try {
      await saveLocalImage(key,file);
      const url = URL.createObjectURL(file);
      previewUrls.current.push(url);
      if (key==='logo') setLogoPreview(url); else setBannerPreview(url);
      setAssetMessage(key==='logo'?'Logo saved privately in this browser.':'Banner saved privately in this browser.');
    } catch {
      setAssetMessage('Image preview is available, but this browser could not save it for later.');
      const url=URL.createObjectURL(file);
      previewUrls.current.push(url);
      if(key==='logo')setLogoPreview(url);else setBannerPreview(url);
    }
  };
  const startSpeechTimer = () => {
    if (speechTimer.current !== null) window.clearInterval(speechTimer.current);
    setSpeechSeconds(30);
    setSpeechRunning(true);
    speechTimer.current = window.setInterval(() => {
      setSpeechSeconds((current) => {
        if (current <= 1) {
          if (speechTimer.current !== null) window.clearInterval(speechTimer.current);
          speechTimer.current = null;
          setSpeechRunning(false);
          playLessonSound('complete');
          return 0;
        }
        return current - 1;
      });
    },1000);
  };
  const stopSpeechTimer = () => {
    if (speechTimer.current !== null) window.clearInterval(speechTimer.current);
    speechTimer.current = null;
    setSpeechRunning(false);
  };
  const saveNow = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY,JSON.stringify({...state,updatedAt:new Date().toISOString()}));
      setCopyMessage('Progress saved on this device.');
    } catch {
      setCopyMessage('Could not save in this browser. Download the JSON report as a backup.');
    }
  };
  const makeReport = () => ({
    programme:'Lazy2Learn4Me Academy',
    lesson:'Class 04 – My First Creator Studio',
    completedAt:new Date().toISOString(),
    studentAlias:state.fields.alias || 'Creator',
    progressPercent:percent,
    completedActivities:state.completed,
    answers:state.fields,
    selectedChoices:state.choices,
    firstAttempts:state.firstChoices,
    attemptHistory:state.attempts,
    checklists:state.checks,
    project:{
      audience:state.choices.audience,
      channelName:state.fields.channelName,
      tagline:state.fields.channelTagline,
      about:state.fields.channelAbout,
      character:{name:state.fields.characterName,personality:state.fields.characterPersonality,specialQuality:state.fields.characterSpecial,weakness:state.fields.characterWeakness,dream:state.fields.characterDream},
      storyIdeas:[state.fields.storyIdea1,state.fields.storyIdea2,state.fields.storyIdea3],
      chosenStory:state.fields.storyChosen,
      storyboard:Array.from({length:6},(_,i)=>state.fields['scene'+(i+1)]),
      scenePrompts:Array.from({length:6},(_,i)=>makeScenePrompt(state.fields,i)),
      channelPrompt:promptForChannel,
      logoPrompt:promptForLogo,
      bannerPrompt:promptForBanner,
      videoScriptPrompt:promptForScript,
      seoPrompt:promptForSeo,
      videoScript:state.fields.videoScript,
      videoTitle:state.fields.videoTitle,
      videoDescription:state.fields.videoDescription,
      hashtags:state.fields.hashtags,
      tags:state.fields.videoTags,
      logoAttached:!!logoPreview,
      bannerAttached:!!bannerPreview,
    },
    privacy:'No account passwords, home address or personal phone numbers are collected by this learning activity. Progress is stored locally in this browser.',
  });
  const downloadJson = () => {
    const blob = new Blob([JSON.stringify(makeReport(),null,2)],{type:'application/json'});
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href=url;
    anchor.download='Lazy2Learn4Me-Class04-Creator-Portfolio.json';
    anchor.click();
    URL.revokeObjectURL(url);
  };
  const shareWhatsApp = () => {
    const report = makeReport();
    const message = [
      'Lazy2Learn4Me Academy – Class 04 Creator Portfolio',
      'Student alias: ' + report.studentAlias,
      'Channel: ' + (state.fields.channelName || 'Not selected'),
      'Audience: ' + (state.choices.audience || 'Not selected'),
      'Character: ' + (state.fields.characterName || 'Not created'),
      'First story: ' + (state.fields.storyChosen || 'Not selected'),
      'Video title: ' + (state.fields.videoTitle || 'Not prepared'),
      'Activities completed: ' + state.completed.length + '/' + steps.length,
      'Progress: ' + percent + '%',
      '',
      'This is a learning project. Any account creation, AI video generation and publishing must be managed by a parent or guardian.',
    ].join('\n');
    openExternal('https://wa.me/?text='+encodeURIComponent(message));
  };
  const printReport = () => {
    const report=makeReport();
    const skills=['Confidence & Communication','Spoken English','Public Speaking','Creative Thinking & Problem-Solving','Digital Skills','Maths & Logical Reasoning'];
    const body='<h1>My First Creator Studio</h1><p>Lazy2Learn4Me Academy · Class 04</p><p>Creator: '+escapeHtml(report.studentAlias)+' · Progress: '+percent+'%</p>'+
      '<h2>My channel</h2><p>'+escapeHtml(state.fields.channelName||'Not selected')+' — '+escapeHtml(state.fields.channelTagline||'')+'</p><p>'+escapeHtml(state.fields.channelAbout||'')+'</p>'+
      '<h2>My character and story</h2><p>'+escapeHtml(state.fields.characterName||'')+' — '+escapeHtml(state.fields.characterPersonality||'')+'</p><p>'+escapeHtml(state.fields.storyChosen||'')+'</p>'+
      '<h2>My six-scene storyboard</h2><ol>'+Array.from({length:6},(_,i)=>'<li>'+escapeHtml(state.fields['scene'+(i+1)]||'Not created')+'</li>').join('')+'</ol>'+
      '<h2>My publishing package</h2><p><b>Title:</b> '+escapeHtml(state.fields.videoTitle||'')+'</p><p><b>Description:</b> '+escapeHtml(state.fields.videoDescription||'')+'</p><p><b>Hashtags:</b> '+escapeHtml(state.fields.hashtags||'')+'</p>'+
      '<h2>Activity progress</h2><p>'+skills.map(escapeHtml).join(' · ')+'</p><p>'+state.completed.length+' of '+steps.length+' activities completed.</p>';
    const win=window.open('','_blank');
    if(!win){setCopyMessage('Please allow pop-ups to print or save your PDF portfolio.');return;}
    win.document.open();
    win.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Creator Portfolio</title><style>body{font:14px/1.65 Arial,sans-serif;color:#244338;max-width:850px;margin:30px auto;padding:0 24px}h1,h2{color:#1e5948}li{margin:7px 0}.actions{margin:24px 0}button{background:#1e5948;color:white;border:0;border-radius:8px;padding:11px 18px}@media print{button{display:none}body{margin:0}}</style></head><body>'+body+'<button onclick="window.print()">Print / Save as PDF</button></body></html>');
    win.document.close();
  };

  const promptForLogo = makeLogoPrompt(state.fields.channelName || '',state.fields.channelTagline || '',state.fields.characterName || '',state.fields.brandColours || '');
  const promptForBanner = makeBannerPrompt(state.fields.channelName || '',state.fields.channelTagline || '',state.fields.channelAbout || '');
  const promptForChannel = makeChannelPrompt(state.fields.channelName || '',state.fields.channelTagline || '',state.choices.audience || '',state.fields.channelAbout || state.fields.channelExplanation || '');
  const promptForScript = makeScriptPrompt(state.fields);
  const promptForScenes = Array.from({length:6},(_,i)=>makeScenePrompt(state.fields,i)).join('\n\n--- NEXT SCENE ---\n\n');
  const promptForSeo = makeSeoPrompt(state.fields);

  const field = (id: string, label: string, placeholder: string, rows = 3) => (
    <label className={styles.field} htmlFor={id}>
      <span>{label}</span>
      <textarea id={id} rows={rows} maxLength={1200} value={currentAnswer(id)} placeholder={placeholder} onChange={(event) => answerKey(id,event.target.value)} />
    </label>
  );
  const singleField = (id: string, label: string, placeholder: string) => (
    <label className={styles.field} htmlFor={id}>
      <span>{label}</span>
      <input id={id} maxLength={140} value={currentAnswer(id)} placeholder={placeholder} onChange={(event) => answerKey(id,event.target.value)} />
    </label>
  );
  const checkbox = (id: string, label: string) => (
    <label className={styles.checkRow}>
      <input type="checkbox" checked={state.checks[id]===true} onChange={(event) => markCheck(id,event.target.checked)} />
      <span>{label}</span>
    </label>
  );
  const copyButton = (value: string, label: string) => (
    <button type="button" className={styles.secondaryButton} onClick={() => void promptCopy(value,label)}>
      <Clipboard size={16} /> {label}
    </button>
  );
  const promptPanel = (value: string, label: string) => (
    <div className={styles.promptPanel}>
      <div className={styles.promptHeading}><Sparkles size={17} /><b>{label}</b></div>
      <pre>{value}</pre>
      {copyButton(value,'Copy prompt')}
    </div>
  );

  const renderActivity = () => {
    switch(activeStep.id) {
      case 'welcome':
        return <div className={styles.welcomeActivity}>
          <div className={styles.welcomeMark}><Rocket size={28}/></div>
          <h2>Today, you are the creator.</h2>
          <p>We will build a channel idea, invent a character, write a story, plan a cartoon video and prepare a responsible publishing pack.</p>
          <div className={styles.welcomeChips}><span>Think</span><span>Speak</span><span>Create</span><span>Build</span><span>Publish responsibly</span></div>
          {singleField('alias','What should we call you in this project? (Optional)','A creator nickname')}
          <p className={styles.privacyNote}><LockKeyhole size={15}/> Use a nickname only. Do not enter your full name, school, address, phone number or account passwords.</p>
        </div>;
      case 'audience':
        return <div className={styles.activityBody}>
          <div className={styles.optionGrid}>
            {([
              ['young-learners','Children who enjoy cartoons and fun stories','Story adventures and playful characters'],
              ['students','Students who want school topics explained','Simple learning, examples and visual notes'],
              ['curious','Curious viewers who love facts and mysteries','Interesting questions and discoveries'],
            ] as const).map(([value,title,description])=><button key={value} type="button" className={currentChoice('audience')===value?styles.selectedOption:styles.option} onClick={()=>{setChoice('audience',value);answerKey('audienceLabel',title);}}><b>{title}</b><small>{description}</small></button>)}
          </div>
          <p className={styles.studentTip}>Choose the audience you would genuinely enjoy making videos for. You can change this idea later.</p>
        </div>;
      case 'channelExplain':
        return <div className={styles.activityBody}>
          {field('channelExplanation','Explain your channel in your own words','My channel will make videos about... It will help viewers...',4)}
        </div>;
      case 'viewerFeedback':
        return <div className={styles.activityBody}>
          <div className={styles.feedbackQuote}>“I could not understand that part of your video.”</div>
          <div className={styles.optionGrid}>
            <button type="button" className={currentChoice('viewerFeedback')==='argue'?styles.option:styles.option} onClick={()=>setChoice('viewerFeedback','argue')}>Tell the viewer they should listen more carefully.</button>
            <button type="button" className={currentChoice('viewerFeedback')==='ask'?styles.selectedOption:styles.option} onClick={()=>setChoice('viewerFeedback','ask')}>Ask which part was confusing and think about how to improve it.</button>
            <button type="button" className={currentChoice('viewerFeedback')==='ignore'?styles.option:styles.option} onClick={()=>setChoice('viewerFeedback','ignore')}>Ignore the feedback and never change anything.</button>
          </div>
          {currentChoice('viewerFeedback')==='ask'&&<p className={styles.successNote}><CheckCircle2 size={17}/> Listening to feedback can help you make a clearer video.</p>}
          {currentChoice('viewerFeedback')&&currentChoice('viewerFeedback')!=='ask'&&<p className={styles.tryNote}>Try another response. Feedback is a chance to improve, not a reason to argue.</p>}
        </div>;
      case 'openingStyle':
        return <div className={styles.activityBody}>
          <p className={styles.sampleLine}>Topic: How do plants make their own food?</p>
          <div className={styles.optionGrid}>
            <button type="button" className={currentChoice('openingStyle')==='plain'?styles.option:styles.option} onClick={()=>setChoice('openingStyle','plain')}>“Today I am going to explain a science chapter.”</button>
            <button type="button" className={currentChoice('openingStyle')==='curiosity'?styles.selectedOption:styles.option} onClick={()=>setChoice('openingStyle','curiosity')}>“Have you ever wondered how a tiny plant makes its own food?”</button>
            <button type="button" className={currentChoice('openingStyle')==='unclear'?styles.option:styles.option} onClick={()=>setChoice('openingStyle','unclear')}>“Plants, okay, so maybe let's start.”</button>
          </div>
          {currentChoice('openingStyle')==='curiosity'&&<p className={styles.successNote}><CheckCircle2 size={17}/> A curious question gives the viewer a reason to keep listening.</p>}
          {currentChoice('openingStyle')&&currentChoice('openingStyle')!=='curiosity'&&<p className={styles.tryNote}>Try a question that makes the viewer curious about the answer.</p>}
        </div>;
      case 'voiceLines':
        return <div className={styles.activityBody}>
          {field('voiceLines','Write your three voice-over lines','1. Welcome viewers...\\n2. Have you ever wondered...\\n3. Today we will discover...',5)}
          <p className={styles.studentTip}>Short sentences are easier to narrate. You may write in English, Tamil or Tanglish.</p>
        </div>;
      case 'voicePractice':
        return <div className={styles.activityBody}>
          <div className={styles.practiceCard}><AudioLines size={26}/><b>Creator voice practice</b><p>Read your introduction slowly. Pause after the question. Read it again with a friendly expression.</p></div>
          {checkbox('voicePractised','I practised reading my introduction aloud twice.')}
          <p className={styles.studentTip}>No recording or public sharing is needed for this practice.</p>
        </div>;
      case 'channelPitch':
        return <div className={styles.activityBody}>
          {field('channelPitch','My 30-second channel pitch','My channel is called... It is about... Viewers will enjoy... My first video is...',5)}
        </div>;
      case 'pitchPractice':
        return <div className={styles.activityBody}>
          <div className={styles.timerCard}><strong>{String(Math.floor(speechSeconds/60)).padStart(2,'0')}:{String(speechSeconds%60).padStart(2,'0')}</strong><span>30-second practice timer</span></div>
          <div className={styles.timerActions}><button type="button" className={styles.primaryButton} onClick={startSpeechTimer}><Play size={16}/> {speechRunning?'Restart speaking timer':'Start speaking'}</button><button type="button" className={styles.secondaryButton} onClick={stopSpeechTimer}><Pause size={16}/> Stop</button></div>
          {checkbox('pitchPractised','I presented my channel pitch aloud.')}
          <p className={styles.studentTip}>Try to speak clearly and finish your main idea. It is okay if you need another attempt.</p>
        </div>;
      case 'character':
        return <div className={styles.activityBody}>
          <div className={styles.formGrid}>
            {singleField('characterName','Character name','A new name you invented')}
            {singleField('characterPersonality','Personality','Curious, funny, brave...')}
            {singleField('characterSpecial','Special quality','What can this character do well?')}
            {singleField('characterWeakness','Something to improve','What does the character find difficult?')}
            {singleField('characterDream','A dream or goal','What does the character hope to do?')}
          </div>
          <p className={styles.studentTip}>Original characters are more memorable. Do not copy a famous cartoon hero or use a real person's private photo.</p>
        </div>;
      case 'storyIdeas':
        return <div className={styles.activityBody}>
          <div className={styles.formGrid}>
            {field('storyIdea1','Story idea 1','What could be inside the box?',2)}
            {field('storyIdea2','Story idea 2','Think of a very different possibility.',2)}
            {field('storyIdea3','Story idea 3','Try a surprising third direction.',2)}
          </div>
          <p className={styles.studentTip}>Try to make each idea different: a mystery, a funny surprise or a helpful discovery.</p>
        </div>;
      case 'storyChoice':
        return <div className={styles.activityBody}>
          <div className={styles.formGrid}>
            {field('storyChosen','My chosen story','The story I want to create is...',2)}
            {field('storyProblem','The main problem','The character needs to...',2)}
            {field('storyAttempt','The first attempt that fails','At first, the character tries...',2)}
            {field('storySolution','The clever solution','The character solves it by...',2)}
            {field('storyTakeaway','What viewers can learn','The story shows us that...',2)}
          </div>
        </div>;
      case 'storyboard':
        return <div className={styles.activityBody}>
          <div className={styles.storyboardGrid}>
            {['Meet the character','Discover the mystery','Show the problem','Investigate and find clues','Solve the problem','Share the takeaway'].map((label,index)=><label key={label} className={styles.storyboardCard}><span>SCENE {index+1}</span><b>{label}</b><textarea rows={3} maxLength={420} value={currentAnswer('scene'+(index+1))} onChange={(event)=>answerKey('scene'+(index+1),event.target.value)} placeholder="What happens in this scene?"/></label>)}
          </div>
        </div>;
      case 'channelIdentity':
        return <div className={styles.activityBody}>
          <div className={styles.formGrid}>
            {singleField('channelName','Original channel name','A short, easy-to-remember name')}
            {singleField('channelTagline','Channel tagline','A short promise to viewers')}
            {field('channelAbout','What will your channel offer?','Describe your cartoons, stories or learning videos...',3)}
            {singleField('brandColours','Choose two or three brand colours','For example: teal, yellow and cream')}
          </div>
          {promptPanel(promptForChannel,'Copy this prompt into ChatGPT to refine your channel idea')}
          <div className={styles.infoPanel}><b>Safe AI use</b><p>For a learner under 13, an adult must conduct the actual ChatGPT interaction. You can suggest ideas and review the result together. Do not create an account for this activity or share private information.</p></div>
          {copyButton(promptForChannel,'Copy channel idea prompt')}
          <button type="button" className={styles.secondaryButton} onClick={()=>openExternal('https://chatgpt.com/')}><ExternalLink size={16}/> Open ChatGPT with adult supervision</button>
        </div>;
      case 'logo':
        return <div className={styles.activityBody}>
          {promptPanel(promptForLogo,'Original mascot logo prompt')}
          <div className={styles.actionsRow}>{copyButton(promptForLogo,'Copy logo prompt')}<button type="button" className={styles.secondaryButton} onClick={()=>openExternal('https://chatgpt.com/')}><ExternalLink size={16}/> Open ChatGPT</button></div>
          <label className={styles.uploadBox}><FileImage size={22}/><b>Attach your finished logo (optional)</b><span>Choose an image up to 6 MB. It is stored in this browser, not uploaded to a server.</span><input type="file" accept="image/*" onChange={(event)=>void updateFile('logo',event.target.files?.[0])}/></label>
          {logoPreview&&<img className={styles.logoPreview} src={logoPreview} alt="Your channel logo preview"/>}
          {checkbox('logoCreated','I created my original logo or saved a design I want to improve.')}
        </div>;
      case 'banner':
        return <div className={styles.activityBody}>
          {promptPanel(promptForBanner,'YouTube banner design prompt')}
          <div className={styles.actionsRow}>{copyButton(promptForBanner,'Copy banner prompt')}<button type="button" className={styles.secondaryButton} onClick={()=>openExternal('https://chatgpt.com/')}><ExternalLink size={16}/> Open ChatGPT</button></div>
          <div className={styles.infoPanel}><b>Design reminder</b><p>Recommended banner canvas: 2560 × 1440 px. Minimum upload dimensions are 2048 × 1152 px. At minimum size, keep text and logos inside the 1235 × 338 px central safe area, because the banner is cropped differently across devices.</p></div>
          <label className={styles.uploadBox}><FileImage size={22}/><b>Attach your finished banner (optional)</b><span>Choose an image up to 6 MB. It is stored privately in this browser.</span><input type="file" accept="image/*" onChange={(event)=>void updateFile('banner',event.target.files?.[0])}/></label>
          {bannerPreview&&<img className={styles.bannerPreview} src={bannerPreview} alt="Your channel banner preview"/>}
          {checkbox('bannerCreated','I created my original channel banner or saved a design to improve.')}
        </div>;
      case 'videoScript':
        return <div className={styles.activityBody}>
          {promptPanel(promptForScript,'Your personalised first-video script prompt')}
          <div className={styles.actionsRow}>{copyButton(promptForScript,'Copy script prompt')}<button type="button" className={styles.secondaryButton} onClick={()=>openExternal('https://chatgpt.com/')}><ExternalLink size={16}/> Open ChatGPT</button></div>
          {field('videoScript','Paste or write your reviewed first-video script','Paste the narration and character dialogue you want to use...',7)}
          <p className={styles.studentTip}>Read the result. Keep your own idea, correct anything that sounds wrong and check facts using a trusted source.</p>
        </div>;
      case 'scenePrompts':
        return <div className={styles.activityBody}>
          <div className={styles.infoPanel}><b>One scene at a time</b><p>Each prompt describes a short clip. Use the same original character reference image and repeat the character details so the design stays consistent.</p></div>
          <div className={styles.scenePromptList}>{Array.from({length:6},(_,i)=><div className={styles.scenePromptItem} key={i}><b>Scene {i+1} · {['Introduction','Discovery','Problem','Investigation','Solution','Takeaway'][i]}</b><p>{currentAnswer('scene'+(i+1))||'Add this scene in your storyboard first.'}</p><button type="button" className={styles.textAction} onClick={()=>void promptCopy(makeScenePrompt(state.fields,i),'Scene '+(i+1)+' prompt copied.')}>Copy scene prompt</button></div>)}</div>
          {checkbox('scenePromptsPrepared','I prepared the six scene prompts using my storyboard.')}
        </div>;
      case 'gemini':
        return <div className={styles.activityBody}>
          <div className={styles.infoPanel}><b>Adult-operated video generation</b><p>Google Gemini video generation is not available to users under 18. A parent or guardian must operate an eligible account and review the results. You can organise the prompts and learn how each scene is made; never try to bypass an age restriction.</p></div>
          <div className={styles.promptPanel}><div className={styles.promptHeading}><Sparkles size={17}/><b>Six-scene prompt pack</b></div><pre>{promptForScenes}</pre>{copyButton(promptForScenes,'Copy all six scene prompts')}</div>
          <button type="button" className={styles.secondaryButton} onClick={()=>openExternal('https://gemini.google.com/')}><ExternalLink size={16}/> Open Gemini with a parent or guardian</button>
          <div className={styles.formGrid}>
            {checkbox('geminiPromptsReady','My six scene prompts are ready for adult-operated video generation.')}
            {checkbox('geminiAttempted','A parent or guardian tried generating at least one scene with Gemini.')}
          </div>
          {field('geminiNotes','What did you notice about the generated scene?','The character looked... The movement...',3)}
          <p className={styles.studentTip}>If an eligible adult account is not available today, keep the prompts ready and continue with the storyboard. No child account is needed.</p>
        </div>;
      case 'editing':
        return <div className={styles.activityBody}>
          <div className={styles.timelineVisual}>{['1. Story','2. Clips','3. Voice','4. Captions','5. Music','6. Thumbnail'].map((label,index)=><span key={label}><b>{label}</b><small>{['Choose the script','Arrange scenes','Add narration','Check readability','Use safe audio','Create a clear cover'][index]}</small></span>)}</div>
          {field('thumbnailIdea','Describe your thumbnail','One clear character, one interesting moment and a few readable words...',3)}
          {checkbox('editingPlanDone','I planned the clip order, narration, captions and safe background audio.')}
          <p className={styles.studentTip}>Use original artwork or music you have permission to use. Keep the thumbnail easy to understand on a phone.</p>
        </div>;
      case 'seo':
        return <div className={styles.activityBody}>
          {promptPanel(promptForSeo,'YouTube publishing and SEO prompt')}
          {copyButton(promptForSeo,'Copy YouTube SEO prompt')}
          <button type="button" className={styles.secondaryButton} onClick={()=>openExternal('https://chatgpt.com/')}><ExternalLink size={16}/> Open ChatGPT</button>
          <div className={styles.formGrid}>
            {singleField('videoTitle','Chosen video title','An accurate and interesting title')}
            {singleField('videoLanguage','Video language','Tamil, English or Tanglish')}
            {field('videoDescription','Video description','Explain what viewers will discover...',3)}
            {singleField('hashtags','Relevant hashtags','Example: #CartoonLearning #ScienceStory')}
            {field('videoTags','YouTube tags (comma-separated)','Use only relevant topic and audience tags...',2)}
          </div>
          {checkbox('seoPromptUsed','I reviewed the title, description and hashtags against my actual video.')}
          <div className={styles.infoPanel}><b>Posting time reminder</b><p>A new channel has no audience history. Choose a reasonable test time with the guardian, then use YouTube Analytics later. No time guarantees views.</p></div>
        </div>;
      case 'publish':
        return <div className={styles.activityBody}>
          <div className={styles.infoPanel}><b>Guardian-managed publishing</b><p>The channel account, upload and publishing decisions must be handled by a parent or guardian. A student should not create or manage an account before meeting the platform's age requirements.</p></div>
          <div className={styles.checklist}>
            {checkbox('guardianManaged','A parent or guardian owns and manages the channel and upload.')}
            {checkbox('audienceReviewed','The guardian has chosen the correct audience setting for this video.')}
            {checkbox('privacyChecked','The video contains no school name, uniform, home location, phone number or private information.')}
            {checkbox('rightsChecked','The characters, music, images and sounds are original or properly licensed.')}
            {checkbox('privateReview','The first upload will be reviewed privately or as Unlisted before any public release.')}
          </div>
          <p className={styles.studentTip}>The audience setting must match the video's actual intended audience. The guardian makes the final publishing decision.</p>
        </div>;
      case 'mathDuration': {
        const durations=[1,2,3,4,5,6].map((n,index)=>Number(currentAnswer('clip'+n)||[6,8,10,8,9,7][index]));
        const total=durations.reduce((sum,value)=>sum+value,0);
        return <div className={styles.activityBody}>
          <div className={styles.formGrid}>{durations.map((value,index)=><label key={index} className={styles.field}><span>Scene {index+1} duration (seconds)</span><input type="number" min="1" max="30" value={value} onChange={(event)=>answerKey('clip'+(index+1),event.target.value)}/></label>)}</div>
          <div className={styles.mathResult}><div><small>Total video length</small><strong>{total} seconds</strong></div><div><small>Time remaining to 60 seconds</small><strong>{Math.max(0,60-total)} seconds</strong></div></div>
          <p className={styles.studentTip}>Try changing one scene length and watch how the total changes. If the total goes above 60 seconds, decide which clip could be shortened.</p>
        </div>;
      }
      case 'mathOrder':
        return <div className={styles.activityBody}>
          <div className={styles.sequenceCards}><span>Problem appears</span><span>Meet the character</span><span>Solution</span><span>Investigation</span><span>Discovery</span><span>Takeaway</span></div>
          <div className={styles.optionGrid}>
            <button type="button" className={currentChoice('mathsOrder')==='order'?styles.selectedOption:styles.option} onClick={()=>setChoice('mathsOrder','order')}>Meet the character → Discovery → Problem → Investigation → Solution → Takeaway</button>
            <button type="button" className={currentChoice('mathsOrder')==='random'?styles.option:styles.option} onClick={()=>setChoice('mathsOrder','random')}>Solution → Takeaway → Problem → Meet the character → Discovery → Investigation</button>
            <button type="button" className={currentChoice('mathsOrder')==='reverse'?styles.option:styles.option} onClick={()=>setChoice('mathsOrder','reverse')}>Takeaway → Solution → Investigation → Problem → Discovery → Meet the character</button>
          </div>
          {currentChoice('mathsOrder')==='order'&&<p className={styles.successNote}><CheckCircle2 size={17}/> A clear sequence helps a viewer understand the story.</p>}
          {currentChoice('mathsOrder')&&currentChoice('mathsOrder')!=='order'&&<p className={styles.tryNote}>Try arranging the story from the beginning. The viewer needs to meet the character before the problem.</p>}
        </div>;
      case 'mathVotes':
        return <div className={styles.activityBody}>
          <div className={styles.voteChart}><div><b>Thumbnail A</b><span style={{height:'40%'}}/><strong>8 votes</strong></div><div><b>Thumbnail B</b><span style={{height:'60%'}}/><strong>12 votes</strong></div><div><b>Thumbnail C</b><span style={{height:'25%'}}/><strong>5 votes</strong></div></div>
          <p className={styles.sampleLine}>Which thumbnail received the most votes, and how many more votes did it get than Thumbnail A?</p>
          <div className={styles.optionGrid}>
            <button type="button" className={currentChoice('mathsVotes')==='a'?styles.option:styles.option} onClick={()=>setChoice('mathsVotes','a')}>Thumbnail A, 4 more votes</button>
            <button type="button" className={currentChoice('mathsVotes')==='b'?styles.selectedOption:styles.option} onClick={()=>setChoice('mathsVotes','b')}>Thumbnail B, 4 more votes</button>
            <button type="button" className={currentChoice('mathsVotes')==='c'?styles.option:styles.option} onClick={()=>setChoice('mathsVotes','c')}>Thumbnail C, 7 more votes</button>
          </div>
          {currentChoice('mathsVotes')==='b'&&<p className={styles.successNote}><CheckCircle2 size={17}/> 12 is the highest. 12 − 8 = 4 votes more.</p>}
          {currentChoice('mathsVotes')&&currentChoice('mathsVotes')!=='b'&&<p className={styles.tryNote}>Check the highest bar first. Then subtract Thumbnail A's votes.</p>}
        </div>;
      case 'break':
        return <div className={styles.activityBody}>
          <div className={styles.practiceCard}><Sparkles size={28}/><b>Pause and recharge!</b><p>Five minutes away from the screen will help you return with fresh ideas. Stretch gently, relax your eyes and take a drink of water. You do not need to finish anything during this break.</p></div>
          <p className={styles.studentTip}>When your five-minute break is complete, press Continue to enter the Creator Studio.</p>
        </div>;
      case 'portfolio':
        return <div className={styles.portfolioSummary}>
          <div className={styles.portfolioItem}><b>Channel</b><span>{currentAnswer('channelName')||'Your channel idea'}</span></div>
          <div className={styles.portfolioItem}><b>Character</b><span>{currentAnswer('characterName')||'Your original character'}</span></div>
          <div className={styles.portfolioItem}><b>First story</b><span>{currentAnswer('storyChosen')||'Your story idea'}</span></div>
          <div className={styles.portfolioItem}><b>First video title</b><span>{currentAnswer('videoTitle')||'Your video title'}</span></div>
          <div className={styles.portfolioItem}><b>Activities completed</b><span>{state.completed.length} / {steps.length}</span></div>
          <p className={styles.studentTip}>Save your portfolio before leaving. Logo and banner images attached on this browser stay in its local image storage.</p>
        </div>;
      default:
        return <p>Let's continue your creator adventure.</p>;
    }
  };

  if (!loaded) return <div className={styles.loading}><Sparkles/> Opening your Creator Studio...</div>;

  return (
    <StudentLessonLayout
      activityKey={activeStep.id}
      lessonLabel="MY FIRST CREATOR STUDIO · CLASS 04"
      skillLabel={activeStep.skill}
      activityTitle={activeStep.title}
      instruction={activeStep.instruction}
      character={activeStep.character}
      partner={activeStep.partner}
      sceneTone={activeStep.scene}
      duration={activeStep.time}
      missionLabel={activeStep.id==='break'?'SHORT BREAK':activeStep.mission===0?'YOUR CREATOR ADVENTURE':'MISSION '+activeStep.mission+' OF 6 · '+activeStep.skill}
      progressPercent={percent}
      activityNumber={activeIndex+1}
      totalActivities={steps.length}
      missionProgress={activeStep.mission>0?missionNames[activeStep.mission]+' · '+missionComplete+' / '+missionSteps.length+' activities completed':undefined}
      hint={activeStep.hint}
      hintOpen={hintOpen}
      onHint={showHint}
      ready={ready}
      completed={state.completed.includes(activeStep.id)}
      isFirst={activeIndex===0}
      isLast={activeIndex===steps.length-1}
      soundEnabled={soundOn}
      soundVolume={volume}
      soundPanelOpen={soundPanel}
      onSoundToggle={()=>setSound(!soundOn)}
      onSoundPanelToggle={()=>setSoundPanel((value)=>!value)}
      onSoundVolumeChange={setVolume}
      onSave={saveNow}
      onBack={handleBack}
      onContinue={handleContinue}
      statusMessage={copyMessage||assetMessage}
      onDismissStatus={()=>{setCopyMessage('');setAssetMessage('');}}
      footerContent={activeStep.id==='portfolio'?(
        <section className={styles.reportPanel}>
          <div><h2>Your creator portfolio is ready to save</h2><p>Choose a copy for yourself or share the summary with your parent or guardian.</p></div>
          <div className={styles.reportActions}>
            <button type="button" className={styles.primaryButton} onClick={printReport}><FileText size={17}/> Download / Print PDF</button>
            <button type="button" className={styles.secondaryButton} onClick={downloadJson}><Download size={17}/> Download JSON</button>
            <button type="button" className={styles.whatsappButton} onClick={shareWhatsApp}><MessageCircle size={17}/> Share on WhatsApp</button>
          </div>
        </section>
      ):undefined}
    >
      {renderActivity()}
    </StudentLessonLayout>
  );
}
