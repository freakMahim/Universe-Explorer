import test from 'node:test';
import assert from 'node:assert/strict';
import { planetData } from '../src/data/planetData.ts';
import { comparePlanetValues, formatComparisonValue, searchCatalog } from '../src/lib/catalog.ts';

test('planet data includes all eight worlds and checked NASA measurements', () => {
  assert.equal(planetData.length, 8);
  assert.deepEqual(planetData.map(({ id }) => id), [
    'mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune',
  ]);
  assert.equal(planetData.find(({ id }) => id === 'earth').diameterKm, 12756);
  assert.equal(planetData.find(({ id }) => id === 'neptune').meanDistanceMillionKm, 4515);
  assert.equal(planetData.find(({ id }) => id === 'venus').rotationPeriodHours, -5832.5);
  assert.equal(planetData.find(({ id }) => id === 'saturn').meanTemperatureC, -140);
  assert.equal(planetData.find(({ id }) => id === 'mars').gravityMps2, 3.7);
  assert.equal(planetData.find(({ id }) => id === 'jupiter').knownMoons, 115);
});

test('all eight planet measurement records match the dated metric data fixture', () => {
  const expected = [
    ['mercury', 4879, 57.9, 88, 1407.6, 167, 3.7, 0],
    ['venus', 12104, 108.2, 224.7, -5832.5, 464, 8.9, 0],
    ['earth', 12756, 149.6, 365.2, 23.9, 15, 9.8, 1],
    ['mars', 6792, 228, 687, 24.6, -65, 3.7, 2],
    ['jupiter', 142984, 778.5, 4331, 9.9, -110, 23.1, 115],
    ['saturn', 120536, 1432, 10747, 10.7, -140, 9, 293],
    ['uranus', 51118, 2867, 30589, -17.2, -195, 8.7, 29],
    ['neptune', 49528, 4515, 59800, 16.1, -200, 11, 16],
  ];

  assert.deepEqual(planetData.map(({ id, diameterKm, meanDistanceMillionKm, orbitalPeriodDays, rotationPeriodHours, meanTemperatureC, gravityMps2, knownMoons }) => [
    id, diameterKm, meanDistanceMillionKm, orbitalPeriodDays, rotationPeriodHours, meanTemperatureC, gravityMps2, knownMoons,
  ]), expected);
});

test('searchCatalog returns all entries for blank search and ignores case', () => {
  const entries = [{ id: 'mars', name: 'Mars', description: 'The red planet', tags: [] }, { id: 'earth', name: 'Earth', description: 'Home world', tags: [] }];
  assert.equal(searchCatalog('   ', entries).length, 2);
  assert.deepEqual(searchCatalog('MARS', entries).map(({ id }) => id), ['mars']);
});

test('searchCatalog treats unusual input as literal text', () => {
  const entries = [{ id: 'tag', name: '<img src=x onerror=alert(1)>', description: '', tags: [] }, { id: 'safe', name: 'Safe world', description: '', tags: [] }];
  assert.deepEqual(searchCatalog('<IMG SRC=X ONERROR=ALERT(1)>', entries).map(({ id }) => id), ['tag']);
  assert.deepEqual(searchCatalog('[', entries), []);
});

test('comparePlanetValues marks identical measurements as equal', () => {
  const earth = planetData.find(({ id }) => id === 'earth');
  const rows = comparePlanetValues(earth, earth);
  assert.ok(rows.length >= 5);
  assert.ok(rows.every(({ larger }) => larger === 'equal'));
});

test('formatComparisonValue preserves negative temperatures and labels rotation units', () => {
  assert.equal(formatComparisonValue(-65, 'meanTemperatureC', '°C'), '-65 °C');
  assert.equal(formatComparisonValue(-5832.5, 'rotationPeriodHours', 'hours'), '5,832.5 h · retrograde');
  assert.equal(formatComparisonValue(23.9, 'rotationPeriodHours', 'hours'), '23.9 h');
});
