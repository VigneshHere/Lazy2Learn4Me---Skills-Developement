import { Compass, GraduationCap, HelpCircle, Image as ImageIcon, Sparkles } from 'lucide-react';
import { cx } from '../../lib/cx';
import type { CharacterProfile } from '../../types';
import styles from './CharacterPlaceholder.module.scss';

export interface CharacterPlaceholderProps {
  character: CharacterProfile;
  variant?: 'default' | 'compact' | 'featured';
  showGreeting?: boolean;
  /**
   * Flip to true once official artwork is placed in `public/characters/`.
   * Kept false in Phase 1 to avoid missing-asset 404 console errors.
   */
  useOfficialImage?: boolean;
  className?: string;
}

function getCharacterBadgeIcon(id: CharacterProfile['id']) {
  switch (id) {
    case 'alya':
      return <Sparkles size={18} aria-hidden="true" />;
    case 'rayan':
      return <HelpCircle size={18} aria-hidden="true" />;
    case 'lazy-sir':
      return <GraduationCap size={18} aria-hidden="true" />;
  }
}

export function CharacterPlaceholder({
  character,
  variant = 'default',
  showGreeting = false,
  useOfficialImage = false,
  className,
}: CharacterPlaceholderProps) {
  const toneClass =
    character.accentTone === 'coral'
      ? styles.coral
      : character.accentTone === 'sky'
        ? styles.sky
        : styles.amber;

  return (
    <article
      className={cx(
        styles.placeholderCard,
        toneClass,
        variant === 'compact' && styles.compact,
        variant === 'featured' && styles.featured,
        className,
      )}
      aria-label={`${character.name} — ${character.personality}`}
    >
      <div className={styles.stage}>
        {useOfficialImage ? (
          <img
            src={character.imageUrl}
            alt={`${character.name}, ${character.role}`}
            className={styles.officialImg}
          />
        ) : (
          <div className={styles.avatarGlyph} aria-hidden="true">
            <span className={styles.initials}>{character.placeholderInitials}</span>
            {variant !== 'compact' && <Compass size={16} opacity={0.82} />}
          </div>
        )}
        <span className={styles.roleIconChip}>{getCharacterBadgeIcon(character.id)}</span>
      </div>

      {!useOfficialImage && (
        <span className={styles.slotTag}>
          <ImageIcon size={12} aria-hidden="true" />
          Artwork placeholder
        </span>
      )}

      <h3 className={styles.name}>{character.name}</h3>
      <p className={styles.role}>{character.badgeLabel}</p>
      <p className={styles.tagline}>{character.taglineTanglish}</p>

      {showGreeting && <p className={styles.greetingBubble}>{character.greetingTanglish}</p>}
      {variant !== 'compact' && (
        <span className={styles.personalityBadge}>{character.personality}</span>
      )}
    </article>
  );
}
