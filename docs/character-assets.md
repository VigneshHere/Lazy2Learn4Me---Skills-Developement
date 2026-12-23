# Official Character Assets Guide

Lazy2Learn4Me Academy uses three existing characters:

| Character | File Path | Description |
| :--- | :--- | :--- |
| **Alya** | `public/characters/alya.png` | Teenage girl, curious and expressive |
| **Lazy Sir** | `public/characters/lazy-sir.png` | Friendly teacher and mentor |
| **Rayan** | `public/characters/rayan.png` | Teenage boy, friendly and inquisitive |

## Phase 1 Placeholder Policy

Do **not** redesign these characters. In Phase 1, `CharacterPlaceholder` renders temporary pastel storybook frames (`AL`, `LS`, `RY`) with `useOfficialImage={false}` so there are zero missing-image 404 console errors.

## Swapping In Official Artwork Later

1. Place transparent-background `.png` or `.webp` portraits in `public/characters/` matching the filenames above (recommended: `600×600px` square, optimized under `200 KB`).
2. Update `imageUrl` in `src/data/characters.ts` if using `.webp` instead of `.png`.
3. Change `useOfficialImage` default in `src/components/characters/CharacterPlaceholder.tsx` to `true` (and optionally update the Hero mini cast preview orbs in `src/features/home/HeroSection.tsx`).
