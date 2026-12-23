import type { CharacterProfile } from '../types';

/**
 * Existing Lazy2Learn4Me Academy characters.
 * Official reference artwork will be supplied later in `public/characters/`.
 * Temporary visual placeholders are rendered until those files exist.
 */
export const CHARACTERS: readonly CharacterProfile[] = [
  {
    id: 'alya',
    name: 'Alya',
    role: 'Curious Student Explorer',
    personality: 'Teenage girl · Curious & expressive',
    taglineTanglish: 'Puthu ideas & questions keka eppavum ready!',
    greetingTanglish:
      'Hi friends! Naan Alya. Ovvoru skill-um try pannitu, namma hidden talent enna-nu sernthu discover pannalam!',
    accentTone: 'coral',
    imageUrl: '/characters/alya.png',
    placeholderInitials: 'AL',
    badgeLabel: 'Curious & Expressive',
  },
  {
    id: 'lazy-sir',
    name: 'Lazy Sir',
    role: 'Friendly Mentor & Teacher',
    personality: 'Friendly teacher & mentor',
    taglineTanglish: 'Stress illama, step by step smart-aa kaththukalam!',
    greetingTanglish:
      'Vanakkam students! Naan unga Lazy Sir. Marks mattum illa, real-life skills dhaan unga true superpower — vaanga start pannalam!',
    accentTone: 'amber',
    imageUrl: '/characters/lazy-sir.png',
    placeholderInitials: 'LS',
    badgeLabel: 'Mentor & Guide',
  },
  {
    id: 'rayan',
    name: 'Rayan',
    role: 'Inquisitive Teammate',
    personality: 'Teenage boy · Friendly & inquisitive',
    taglineTanglish: '“Idhu eppadi work aagudhu?” — eppavum oru fresh twist!',
    greetingTanglish:
      'Hey team! Naan Rayan. Puzzles, tech tips, and stage talk ellam konjam fun-aa try panni paakalam — ready-aa?',
    accentTone: 'sky',
    imageUrl: '/characters/rayan.png',
    placeholderInitials: 'RY',
    badgeLabel: 'Friendly & Inquisitive',
  },
] as const;

export function getCharacterById(id: CharacterProfile['id']): CharacterProfile | undefined {
  return CHARACTERS.find((character) => character.id === id);
}
