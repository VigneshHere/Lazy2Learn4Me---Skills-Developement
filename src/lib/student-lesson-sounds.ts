export type LessonSoundCue =
  | 'scroll'
  | 'question'
  | 'complete'
  | 'correct'
  | 'wrong'
  | 'hint'
  | 'next';

const ENABLED_KEY = 'lazy2learn4me-lesson-sound-enabled';
const VOLUME_KEY = 'lazy2learn4me-lesson-sound-volume';
let context: AudioContext | null = null;
let masterGain: GainNode | null = null;
let lastCueAt = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined' || !window.AudioContext) return null;
  context ??= new window.AudioContext();
  if (!masterGain && context) {
    masterGain = context.createGain();
    masterGain.gain.value = getLessonSoundVolume();
    masterGain.connect(context.destination);
  }
  if (context.state === 'suspended') void context.resume();
  return context;
}

export function isLessonSoundEnabled(): boolean {
  try {
    return window.localStorage.getItem(ENABLED_KEY) !== 'false';
  } catch {
    return true;
  }
}

export function setLessonSoundEnabled(enabled: boolean): void {
  try {
    window.localStorage.setItem(ENABLED_KEY, String(enabled));
  } catch {
    // Keep the in-memory setting for this session.
  }
}

export function getLessonSoundVolume(): number {
  try {
    const saved = Number(window.localStorage.getItem(VOLUME_KEY));
    return Number.isFinite(saved) ? Math.max(0, Math.min(1, saved)) : 0.58;
  } catch {
    return 0.32;
  }
}

export function setLessonSoundVolume(volume: number): void {
  const next = Math.max(0, Math.min(1, volume));
  try {
    window.localStorage.setItem(VOLUME_KEY, String(next));
  } catch {
    // Keep the in-memory setting for this session.
  }
  if (masterGain && context) {
    masterGain.gain.setTargetAtTime(next, context.currentTime, 0.025);
  }
}

function tone(
  audio: AudioContext,
  frequency: number,
  start: number,
  duration: number,
  type: OscillatorType,
  peak: number,
  endFrequency?: number,
): void {
  if (!masterGain) return;
  const oscillator = audio.createOscillator();
  const envelope = audio.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  if (endFrequency) {
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(35, endFrequency), start + duration);
  }
  envelope.gain.setValueAtTime(0.0001, start);
  envelope.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), start + 0.014);
  envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(envelope);
  envelope.connect(masterGain);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.025);
}

function filteredSweep(audio: AudioContext, start: number, duration: number, peak: number): void {
  if (!masterGain) return;
  const length = Math.max(1, Math.floor(audio.sampleRate * duration));
  const buffer = audio.createBuffer(1, length, audio.sampleRate);
  const channel = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    const fade = Math.sin((i / length) * Math.PI);
    channel[i] = (Math.random() * 2 - 1) * fade;
  }
  const source = audio.createBufferSource();
  const filter = audio.createBiquadFilter();
  const envelope = audio.createGain();
  source.buffer = buffer;
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1200, start);
  filter.frequency.exponentialRampToValueAtTime(350, start + duration);
  filter.Q.value = 0.8;
  envelope.gain.setValueAtTime(0.0001, start);
  envelope.gain.exponentialRampToValueAtTime(peak, start + duration * 0.32);
  envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  source.connect(filter);
  filter.connect(envelope);
  envelope.connect(masterGain);
  source.start(start);
  source.stop(start + duration + 0.02);
}

/** Short, distinct original UI cues generated locally. No external audio files are required. */
export function playLessonSound(cue: LessonSoundCue, force = false): void {
  if (!force && !isLessonSoundEnabled()) return;
  try {
    const audio = getAudioContext();
    if (!audio || !masterGain) return;
    masterGain.gain.setTargetAtTime(getLessonSoundVolume(), audio.currentTime, 0.02);
    const now = audio.currentTime + 0.008;
    switch (cue) {
      case 'scroll':
        filteredSweep(audio, now, 0.16, 0.018);
        tone(audio, 330, now + 0.025, 0.13, 'sine', 0.014, 250);
        break;
      case 'question':
        tone(audio, 720, now, 0.075, 'triangle', 0.036);
        tone(audio, 1040, now + 0.075, 0.12, 'sine', 0.028);
        break;
      case 'complete':
        tone(audio, 523.25, now, 0.13, 'sine', 0.045);
        tone(audio, 659.25, now + 0.12, 0.14, 'sine', 0.045);
        tone(audio, 783.99, now + 0.24, 0.2, 'sine', 0.05);
        tone(audio, 1046.5, now + 0.38, 0.24, 'sine', 0.026);
        break;
      case 'correct':
        tone(audio, 659.25, now, 0.095, 'sine', 0.042);
        tone(audio, 880, now + 0.09, 0.15, 'sine', 0.05);
        tone(audio, 1174.66, now + 0.2, 0.18, 'sine', 0.025);
        break;
      case 'wrong':
        tone(audio, 310, now, 0.11, 'triangle', 0.026, 250);
        tone(audio, 245, now + 0.12, 0.15, 'triangle', 0.022, 205);
        break;
      case 'hint':
        tone(audio, 880, now, 0.07, 'sine', 0.027);
        tone(audio, 1174.66, now + 0.065, 0.1, 'sine', 0.034);
        tone(audio, 1568, now + 0.15, 0.13, 'sine', 0.02);
        break;
      case 'next':
        filteredSweep(audio, now, 0.22, 0.024);
        tone(audio, 440, now + 0.04, 0.12, 'triangle', 0.018, 760);
        break;
      default:
        break;
    }
    lastCueAt = Date.now();
  } catch {
    // Audio is an enhancement; failures must never interrupt learning.
  }
}

export function playScrollCue(): void {
  const now = Date.now();
  if (now - lastCueAt < 1500) return;
  playLessonSound('scroll');
}
