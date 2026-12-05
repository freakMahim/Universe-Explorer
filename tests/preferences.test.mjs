import test from 'node:test';
import assert from 'node:assert/strict';
import { loadPreferences, recordRecent, savePreferences, toggleFavorite } from '../src/lib/preferences.ts';

const knownIds = ['earth', 'mars'];
const defaults = { favorites: [], recent: [], speed: 1, quality: 'high' };

function memoryStorage(initialValue = null) {
  let value = initialValue;
  return {
    getItem() { return value; },
    setItem(_key, next) { value = next; },
  };
}

test('loadPreferences returns defaults for corrupt JSON', () => {
  assert.deepEqual(loadPreferences(memoryStorage('{'), knownIds), defaults);
});

test('loadPreferences filters unknown IDs and clamps saved speed', () => {
  const saved = JSON.stringify({ favorites: ['mars', 'jupiter', 'mars'], recent: ['earth', 'pluto'], speed: 99, quality: 'ultra' });
  assert.deepEqual(loadPreferences(memoryStorage(saved), knownIds), {
    favorites: ['mars'], recent: ['earth'], speed: 4, quality: 'high',
  });
});

test('loadPreferences tolerates storage access throwing', () => {
  const brokenStorage = { getItem() { throw new Error('storage disabled'); } };
  assert.deepEqual(loadPreferences(brokenStorage, knownIds), defaults);
});

test('savePreferences returns false when storage is unavailable', () => {
  const brokenStorage = { setItem() { throw new Error('quota exceeded'); } };
  assert.equal(savePreferences(brokenStorage, defaults), false);
});

test('toggleFavorite adds and removes an ID without mutating the original list', () => {
  const original = ['earth'];
  assert.deepEqual(toggleFavorite(original, 'mars'), ['earth', 'mars']);
  assert.deepEqual(toggleFavorite(original, 'earth'), []);
  assert.deepEqual(original, ['earth']);
});

test('recordRecent moves an object to the front and keeps at most eight unique IDs', () => {
  assert.deepEqual(recordRecent(['earth', 'mars', 'jupiter'], 'mars'), ['mars', 'earth', 'jupiter']);
  assert.deepEqual(recordRecent(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], 'i'), ['i', 'a', 'b', 'c', 'd', 'e', 'f', 'g']);
});
