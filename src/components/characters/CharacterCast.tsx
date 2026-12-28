import { motion } from 'motion/react';
import { CHARACTERS } from '../../data/characters';
import { cx } from '../../lib/cx';
import { CharacterPlaceholder } from './CharacterPlaceholder';
import styles from './CharacterCast.module.scss';

export interface CharacterCastProps {
  variant?: 'default' | 'compact';
  showGreetings?: boolean;
  className?: string;
}

export function CharacterCast({
  variant = 'default',
  showGreetings = false,
  className,
}: CharacterCastProps) {
  return (
    <div className={cx(styles.castGrid, variant === 'compact' && styles.compactGrid, className)}>
      {CHARACTERS.map((character, index) => (
        <motion.div
          key={character.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.5,
            delay: index * 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <CharacterPlaceholder
            character={character}
            variant={variant === 'compact' ? 'compact' : character.id === 'lazy-sir' ? 'featured' : 'default'}
            showGreeting={showGreetings}
          />
        </motion.div>
      ))}
    </div>
  );
}
