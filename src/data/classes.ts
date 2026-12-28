import type { AcademyClass } from '../types';

/**
 * Scalable class registry.
 * To add a future class, append a new AcademyClass entry here —
 * the dashboard cards and dynamic route `/skill-training/:classSlug` adapt automatically.
 */
export const PRIMARY_CLASS: AcademyClass = {
  id: 'class-01',
  numberLabel: 'Class 01',
  slug: 'class-01',
  title: 'Discover Your Skills',
  displayTitle: 'Class 01 – Discover Your Skills',
  subtitleTanglish: 'Unakulla irukura 6 superpowers-ai first step-aa discover pannalam!',
  descriptionTanglish:
    'Idhu unga Academy journey-oda starting chapter! Alya, Rayan, and Lazy Sir kooda ovvoru skill area-yum eppadi unga school life & future-la help pannudhu-nu friendly-aa explore pannalam.',
  status: 'available',
  estimatedMinutes: 35,
  difficultyLabel: 'Beginner Friendly',
  accentTone: 'teal',
  skillIds: [
    'confidence-communication',
    'spoken-english',
    'public-speaking',
    'creative-thinking',
    'digital-skills',
    'maths-logical-reasoning',
  ],
  mentorNoteTanglish:
    '“Yaaru first try-la perfect-aa iruka thevai illa! Curious mind irundhaa podhum — Class 01 unga skills map-ai open panna super warm-up!”',
  highlightsTanglish: [
    '6 core life skills oru clear roadmap-la',
    'Natural Tanglish + English explanations',
    'Alya & Rayan friendly student examples',
    'Interactive activities & videos Phase 2-la unlock aagum',
  ],
  progressPercent: 0,
};

export const ACADEMY_CLASSES: readonly AcademyClass[] = [
  PRIMARY_CLASS,
  {
    id: 'class-02',
    numberLabel: 'Class 02',
    slug: 'class-02',
    title: 'Strong Foundations',
    displayTitle: 'Class 02 – Strong Foundations',
    subtitleTanglish: 'Maths basics, reading confidence & digital skills-ai real-life challenges moolama build pannalam!',
    descriptionTanglish:
      'Day 1-la discover pannina strengths-ai use panni, Maths foundations, English reading and digital basics-ai pressure illama step-by-step practice pannalam.',
    status: 'available',
    estimatedMinutes: 120,
    difficultyLabel: 'Personalised Foundation',
    accentTone: 'sky',
    skillIds: [
      'public-speaking',
      'spoken-english',
      'maths-logical-reasoning',
      'digital-skills',
      'creative-thinking',
    ],
    mentorNoteTanglish:
      '“First try pannu. Hint venumna kekkalam. Mistake vandhaalum parava illa - namma serndhu learn pannuvom!”',
    highlightsTanglish: [
      'Mini storyteller challenge',
      'English reading & comprehension',
      'Maths foundation missions with first-attempt tracking',
      'Browser basics, typing and online safety',
      'Creative school-garden problem challenge',
    ],
    progressPercent: 0,
  },
  {
    id: 'class-03',
    numberLabel: 'Class 03',
    slug: 'class-03',
    title: "Alya's Superpower Adventure",
    displayTitle: "Class 03 – Alya's Superpower Adventure",
    subtitleTanglish: 'Six skill missions oru adventure-la! Think, speak, create, solve and explore.',
    descriptionTanglish:
      'Alya, Rayan and Lazy Sir kooda friendship role-play, everyday English, school assembly presentation, mini garden design, original ChatGPT Magic Words practical learning and visual Maths puzzles try pannalam. Each skill-ku first attempt, hints, own explanation and teacher observation irukkum.',
    status: 'available',
    estimatedMinutes: 120,
    difficultyLabel: 'Six-Skill Adventure',
    accentTone: 'teal',
    skillIds: [
      'confidence-communication',
      'spoken-english',
      'public-speaking',
      'creative-thinking',
      'digital-skills',
      'maths-logical-reasoning',
    ],
    mentorNoteTanglish:
      '“Oru answer correct-aa sollradhu mattum goal illa. Un idea-va explain pannu, try pannu, hint use pannina adhayum learn pannu!”',
    highlightsTanglish: [
      'Interactive friendship conversation and listening practice',
      'Everyday English sentence-building and dialogue',
      '30-second assembly speaking challenge with teacher observation',
      'Mini Wonder Garden: invent, design, test and improve',
      'All 26 ChatGPT Magic Words and supervised practical learning',
      'Six visual and real-life Maths & logical reasoning puzzles',
      'Six-skill teacher assessment with WhatsApp, PDF and JSON reports',
    ],
    progressPercent: 0,
  },
  {
    id: 'class-04',
    numberLabel: 'Class 04',
    slug: 'class-04',
    title: 'My First Creator Studio',
    displayTitle: 'Class 04 – My First Creator Studio',
    subtitleTanglish: 'Un own cartoon YouTube channel idea, character, first story and video publishing pack create pannalam!',
    descriptionTanglish:
      'Alya, Rayan and Lazy Sir kooda audience identify pannuvom, creator voice practice pannuvom, original cartoon character and storyline design pannuvom, ChatGPT prompts, logo, banner, Gemini video workflow and YouTube publishing package prepare pannuvom.',
    status: 'available',
    estimatedMinutes: 120,
    difficultyLabel: 'Creative Project',
    accentTone: 'emerald',
    skillIds: [
      'confidence-communication',
      'spoken-english',
      'public-speaking',
      'creative-thinking',
      'digital-skills',
      'maths-logical-reasoning',
    ],
    mentorNoteTanglish:
      '“Idea unnudaiyadhu. Tools help pannum. Aana creator nee dhaan — think, design, tell your story and create responsibly!”',
    highlightsTanglish: [
      'Audience detective and creator communication challenge',
      'Natural video introduction and voice-over practice',
      '30-second channel pitch and speaking timer',
      'Original cartoon character, storyline and six-scene storyboard',
      'ChatGPT prompts for channel identity, logo, banner, script and SEO',
      'Guardian-operated Gemini scene generation and video workflow',
      'Creator Maths: duration, scene order and thumbnail data',
      'Student-only progress, creator portfolio and shareable report',
    ],
    progressPercent: 0,
  },
] as const;

export function getClassBySlug(slug: string): AcademyClass | undefined {
  return ACADEMY_CLASSES.find((item) => item.slug === slug);
}
