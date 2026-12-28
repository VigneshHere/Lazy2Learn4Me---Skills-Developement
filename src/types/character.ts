export type CharacterId = 'alya' | 'rayan' | 'lazy-sir';

export type AccentTone = 'coral' | 'sky' | 'amber' | 'violet' | 'teal' | 'emerald';

export interface CharacterProfile {
  id: CharacterId;
  name: string;
  role: string;
  personality: string;
  taglineTanglish: string;
  greetingTanglish: string;
  accentTone: AccentTone;
  /** Standard drop-in path in public/characters/. Falls back to temporary placeholder if missing. */
  imageUrl: string;
  placeholderInitials: string;
  badgeLabel: string;
}
