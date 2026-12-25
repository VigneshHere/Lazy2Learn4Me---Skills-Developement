export type SoundCue = 'correct' | 'wrong' | 'hint' | 'tap' | 'complete' | 'unlock';

const SOUND_STORAGE_KEY = 'lazy2learn4me-sounds-enabled';
let audioContext: AudioContext | null = null;

export function isSoundEnabled(): boolean {
  try {
    return window.localStorage.getItem(SOUND_STORAGE_KEY) !== 'false';
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  try {
    window.localStorage.setItem(SOUND_STORAGE_KEY, String(enabled));
  } catch {
    // Sound remains available for this page even when storage is unavailable.
  }
}

const PATTERNS: Record<SoundCue, Array<{ frequency: number; start: number; duration: number; type?: OscillatorType }>> = {
  correct: [
    { frequency: 660, start: 0, duration: 0.12, type: 'sine' },
    { frequency: 880, start: 0.13, duration: 0.2, type: 'sine' },
  ],
  wrong: [
    { frequency: 260, start: 0, duration: 0.11, type: 'triangle' },
    { frequency: 210, start: 0.12, duration: 0.13, type: 'triangle' },
  ],
  hint: [
    { frequency: 740, start: 0, duration: 0.1, type: 'sine' },
    { frequency: 988, start: 0.1, duration: 0.16, type: 'sine' },
  ],
  tap: [{ frequency: 520, start: 0, duration: 0.045, type: 'sine' }],
  complete: [
    { frequency: 523, start: 0, duration: 0.13, type: 'sine' },
    { frequency: 659, start: 0.13, duration: 0.13, type: 'sine' },
    { frequency: 784, start: 0.26, duration: 0.22, type: 'sine' },
  ],
  unlock: [
    { frequency: 587, start: 0, duration: 0.11, type: 'sine' },
    { frequency: 740, start: 0.12, duration: 0.11, type: 'sine' },
    { frequency: 880, start: 0.24, duration: 0.19, type: 'sine' },
  ],
};

export function playSound(cue: SoundCue): void {
  if (!isSoundEnabled() || typeof window === 'undefined') return;

  try {
    const AudioContextConstructor = window.AudioContext;
    if (!AudioContextConstructor) return;
    audioContext ??= new AudioContextConstructor();
    if (audioContext.state === 'suspended') void audioContext.resume();

    const now = audioContext.currentTime;
    PATTERNS[cue].forEach(({ frequency, start, duration, type = 'sine' }) => {
      const oscillator = audioContext!.createOscillator();
      const gain = audioContext!.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, now + start);
      gain.gain.setValueAtTime(0.0001, now + start);
      gain.gain.exponentialRampToValueAtTime(0.075, now + start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + start + duration);
      oscillator.connect(gain);
      gain.connect(audioContext!.destination);
      oscillator.start(now + start);
      oscillator.stop(now + start + duration + 0.02);
    });
  } catch {
    // Audio is an enhancement; it must never block an activity.
  }
}
