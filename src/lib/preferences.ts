export interface Preferences {
  favorites: string[];
  recent: string[];
  speed: number;
  quality: 'high' | 'low';
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export const PREFERENCES_KEY = 'universe-explorer:preferences:v1';
export const defaultPreferences: Preferences = { favorites: [], recent: [], speed: 1, quality: 'high' };

export function toggleFavorite(favorites: string[], id: string): string[] {
  const unique = [...new Set(favorites)];
  return unique.includes(id) ? unique.filter((favoriteId) => favoriteId !== id) : [...unique, id].slice(-64);
}

export function recordRecent(recent: string[], id: string): string[] {
  return [id, ...recent.filter((recentId) => recentId !== id)].slice(0, 8);
}

function getStorage(storage?: StorageLike | null): StorageLike | null {
  if (storage !== undefined) return storage;
  try {
    return globalThis.localStorage;
  } catch {
    return null;
  }
}

function cleanIds(value: unknown, validIds: Set<string>, limit: number): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((item): item is string => typeof item === 'string' && validIds.has(item)))].slice(0, limit);
}

export function loadPreferences(storage: StorageLike | null | undefined, knownIds: string[]): Preferences {
  const resolved = getStorage(storage);
  if (!resolved) return { ...defaultPreferences, favorites: [], recent: [] };
  try {
    const rawText = resolved.getItem(PREFERENCES_KEY);
    if (!rawText) return { ...defaultPreferences, favorites: [], recent: [] };
    const raw: unknown = JSON.parse(rawText);
    if (!raw || typeof raw !== 'object') return { ...defaultPreferences, favorites: [], recent: [] };
    const values = raw as Record<string, unknown>;
    const speed = typeof values.speed === 'number' && Number.isFinite(values.speed) ? Math.min(4, Math.max(0.25, values.speed)) : 1;
    const validIds = new Set(knownIds);
    return {
      favorites: cleanIds(values.favorites, validIds, 64),
      recent: cleanIds(values.recent, validIds, 8),
      speed,
      quality: values.quality === 'low' ? 'low' : 'high',
    };
  } catch {
    return { ...defaultPreferences, favorites: [], recent: [] };
  }
}

export function savePreferences(storage: StorageLike | null | undefined, value: Preferences): boolean {
  const resolved = getStorage(storage);
  if (!resolved) return false;
  try {
    resolved.setItem(PREFERENCES_KEY, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
