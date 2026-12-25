const STORAGE_KEY = 'lazy2learn4me-completed-classes';

export function getCompletedClassIds(): string[] {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

export function markClassCompleted(classId: string): void {
  try {
    const current = new Set(getCompletedClassIds());
    current.add(classId);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...current]));
  } catch {
    // The lesson still completes normally when local storage is unavailable.
  }
}
