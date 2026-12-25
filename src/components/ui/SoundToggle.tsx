import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { isSoundEnabled, playSound, setSoundEnabled } from '../../lib/sound-effects';
import styles from './SoundToggle.module.scss';

export function SoundToggle() {
  const [enabled, setEnabled] = useState(isSoundEnabled);

  useEffect(() => {
    const syncPreference = () => setEnabled(isSoundEnabled());
    window.addEventListener('storage', syncPreference);
    return () => window.removeEventListener('storage', syncPreference);
  }, []);

  const toggle = () => {
    const next = !enabled;
    setEnabled(next);
    setSoundEnabled(next);
    if (next) playSound('hint');
  };

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? 'Turn sound effects off' : 'Turn sound effects on'}
      title={enabled ? 'Sound effects on' : 'Sound effects off'}
    >
      {enabled ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
      <span>Sound {enabled ? 'On' : 'Off'}</span>
    </button>
  );
}
