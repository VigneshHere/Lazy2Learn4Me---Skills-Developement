import type { AccentTone } from './character';

export type SkillCategoryId =
  | 'confidence-communication'
  | 'spoken-english'
  | 'public-speaking'
  | 'creative-thinking'
  | 'digital-skills'
  | 'maths-logical-reasoning';

export type SkillIconName =
  | 'sparkles'
  | 'message-circle'
  | 'mic'
  | 'lightbulb'
  | 'laptop'
  | 'brain';

export interface SkillCategory {
  id: SkillCategoryId;
  order: number;
  title: string;
  shortTitle: string;
  accentTone: AccentTone;
  iconName: SkillIconName;
  taglineTanglish: string;
  descriptionTanglish: string;
  outcomeEnglish: string;
  sampleActivityPreview: string;
  progressPercent: number;
  statusLabel: string;
}
