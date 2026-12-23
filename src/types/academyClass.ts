import type { AccentTone } from './character';
import type { SkillCategoryId } from './skill';

export type ClassStatus = 'available' | 'coming-soon';

export interface AcademyClass {
  id: string;
  numberLabel: string;
  slug: string;
  title: string;
  displayTitle: string;
  subtitleTanglish: string;
  descriptionTanglish: string;
  status: ClassStatus;
  estimatedMinutes: number;
  difficultyLabel: string;
  accentTone: AccentTone;
  skillIds: SkillCategoryId[];
  mentorNoteTanglish: string;
  highlightsTanglish: string[];
  progressPercent: number;
}
