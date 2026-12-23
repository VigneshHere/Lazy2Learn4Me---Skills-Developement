import type { SkillCategory } from '../types';

/**
 * The six core skill domains introduced in Class 01 – Discover Your Skills.
 */
export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'confidence-communication',
    order: 1,
    title: 'Confidence and Communication',
    shortTitle: 'Confidence',
    accentTone: 'coral',
    iconName: 'sparkles',
    taglineTanglish: 'Thairiyama pesalam, clear-aa puriyaveikalam!',
    descriptionTanglish:
      'Friends, teachers, and new people kooda hesitation illama friendly-aa pesa & active listening practice panna basic steps.',
    outcomeEnglish: 'Builds self-belief and respectful everyday expression.',
    sampleActivityPreview: 'Friendly intro & body-language warm-up (Phase 2)',
    progressPercent: 0,
    statusLabel: 'Ready to Explore',
  },
  {
    id: 'spoken-english',
    order: 2,
    title: 'Spoken English',
    shortTitle: 'Spoken English',
    accentTone: 'sky',
    iconName: 'message-circle',
    taglineTanglish: 'Grammar tension illama daily English pesalam!',
    descriptionTanglish:
      'School life, hobbies, and daily chats-la use aagura natural phrases-ai simple Tanglish bridge moolama practice pannalam.',
    outcomeEnglish: 'Strengthens practical vocabulary and speaking fluency.',
    sampleActivityPreview: 'Real-life dialogue builder cards (Phase 2)',
    progressPercent: 0,
    statusLabel: 'Ready to Explore',
  },
  {
    id: 'public-speaking',
    order: 3,
    title: 'Public Speaking',
    shortTitle: 'Public Speaking',
    accentTone: 'amber',
    iconName: 'mic',
    taglineTanglish: 'Stage fear bye-bye! Voice-la power varattum!',
    descriptionTanglish:
      'Assembly announcement, class presentation, illa 1-minute story — clear voice & eye contact tips-oda stage ready aagalam.',
    outcomeEnglish: 'Develops poise, vocal clarity, and structured storytelling.',
    sampleActivityPreview: '60-second spotlight speech mission (Phase 2)',
    progressPercent: 0,
    statusLabel: 'Ready to Explore',
  },
  {
    id: 'creative-thinking',
    order: 4,
    title: 'Creative Thinking and Problem-Solving',
    shortTitle: 'Creative Thinking',
    accentTone: 'violet',
    iconName: 'lightbulb',
    taglineTanglish: 'Oru problem-ku 3 smart ideas kandupidikalam!',
    descriptionTanglish:
      'Box-ku veliya yosika, team puzzles solve panna, and everyday challenges-ku fresh solutions design panna kaththukalam.',
    outcomeEnglish: 'Encourages curiosity, design thinking, and calm problem-solving.',
    sampleActivityPreview: 'Idea spark mini-challenge (Phase 2)',
    progressPercent: 0,
    statusLabel: 'Ready to Explore',
  },
  {
    id: 'digital-skills',
    order: 5,
    title: 'Digital Skills',
    shortTitle: 'Digital Skills',
    accentTone: 'teal',
    iconName: 'laptop',
    taglineTanglish: 'Smart-aa & safe-aa technology use pannalam!',
    descriptionTanglish:
      'Internet safety, smart search habits, neat slides, and modern digital tools — responsible young creator-aa grow aagalam.',
    outcomeEnglish: 'Fosters safe digital citizenship and practical computer literacy.',
    sampleActivityPreview: 'Digital safety & smart creator checklist (Phase 2)',
    progressPercent: 0,
    statusLabel: 'Ready to Explore',
  },
  {
    id: 'maths-logical-reasoning',
    order: 6,
    title: 'Competitive Maths and Logical Reasoning',
    shortTitle: 'Maths & Logic',
    accentTone: 'emerald',
    iconName: 'brain',
    taglineTanglish: 'Patterns & puzzles-ai game maari crack pannalam!',
    descriptionTanglish:
      'Formula mug-up illama number tricks, visual patterns, and quick reasoning strategies moolama sharp brain workout pannalam.',
    outcomeEnglish: 'Sharpens analytical thinking, speed, and pattern recognition.',
    sampleActivityPreview: 'Quick pattern puzzle rounds (Phase 2)',
    progressPercent: 0,
    statusLabel: 'Ready to Explore',
  },
] as const;

export function getSkillById(id: SkillCategory['id']): SkillCategory | undefined {
  return SKILL_CATEGORIES.find((skill) => skill.id === id);
}
