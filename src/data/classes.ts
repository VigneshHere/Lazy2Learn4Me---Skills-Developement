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
    title: 'Speak With Spark',
    displayTitle: 'Class 02 – Speak With Spark',
    subtitleTanglish: 'Daily English chats & mini stage intros confident-aa pesa practice!',
    descriptionTanglish:
      'Spoken English & Public Speaking foundation-ai fun role-play scenarios moolama next level-ku kondu pogum future chapter.',
    status: 'coming-soon',
    estimatedMinutes: 40,
    difficultyLabel: 'Level 1',
    accentTone: 'sky',
    skillIds: ['confidence-communication', 'spoken-english', 'public-speaking'],
    mentorNoteTanglish: '“Class 01 mudinja odane voice magic start aagum — stay tuned!”',
    highlightsTanglish: ['Everyday dialogue quests', 'Mini storytelling tips'],
    progressPercent: 0,
  },
  {
    id: 'class-03',
    numberLabel: 'Class 03',
    slug: 'class-03',
    title: 'Think Like a Creator',
    displayTitle: 'Class 03 – Think Like a Creator',
    subtitleTanglish: 'Creative ideas & safe digital tools-oda mini projects create pannalam!',
    descriptionTanglish:
      'Problem-solving mindset-um digital creativity-um combine panni, smart student habits build pannum upcoming class.',
    status: 'coming-soon',
    estimatedMinutes: 45,
    difficultyLabel: 'Level 1',
    accentTone: 'violet',
    skillIds: ['creative-thinking', 'digital-skills'],
    mentorNoteTanglish: '“Fresh ideas-ku eppavum welcome — Phase 2+ roadmap-la ready aagudhu!”',
    highlightsTanglish: ['Design challenge warm-ups', 'Safe internet missions'],
    progressPercent: 0,
  },
  {
    id: 'class-04',
    numberLabel: 'Class 04',
    slug: 'class-04',
    title: 'Crack the Puzzle Lab',
    displayTitle: 'Class 04 – Crack the Puzzle Lab',
    subtitleTanglish: 'Speed maths tricks & logical brain teasers game-aa try pannalam!',
    descriptionTanglish:
      'Competitive maths & logical reasoning patterns-ai pressure illama playful challenges moolama master pannum future class.',
    status: 'coming-soon',
    estimatedMinutes: 40,
    difficultyLabel: 'Level 2',
    accentTone: 'emerald',
    skillIds: ['maths-logical-reasoning', 'creative-thinking'],
    mentorNoteTanglish: '“Rayan-oda favourite puzzle lab seekiram open aagum!”',
    highlightsTanglish: ['Visual logic puzzles', 'Smart shortcut strategies'],
    progressPercent: 0,
  },
] as const;

export function getClassBySlug(slug: string): AcademyClass | undefined {
  return ACADEMY_CLASSES.find((item) => item.slug === slug);
}
