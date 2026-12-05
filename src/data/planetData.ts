export type PlanetId = 'mercury' | 'venus' | 'earth' | 'mars' | 'jupiter' | 'saturn' | 'uranus' | 'neptune';
export type ObjectKind = 'star' | 'planet' | 'moon' | 'dwarf-planet' | 'asteroid-belt' | 'comet';

export interface CatalogEntry {
  id: string;
  name: string;
  kind: ObjectKind;
  description: string;
  color: string;
  tags: string[];
  parentId?: string;
  visualRadius: number;
}

export interface PlanetData extends CatalogEntry {
  kind: 'planet';
  diameterKm: number;
  meanDistanceMillionKm: number;
  orbitalPeriodDays: number;
  /** Negative values are retrograde rotation, matching the NASA fact sheet convention. */
  rotationPeriodHours: number;
  meanTemperatureC: number;
  gravityMps2: number;
  knownMoons: number;
  moonCountContext: string;
  facts: string[];
  orbitRadius: number;
  orbitSpeed: number;
  secondaryColor: string;
  hasRings?: boolean;
}

export const sourceContext = {
  measurements: {
    name: 'NASA NSSDCA Planetary Fact Sheet — Metric',
    url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/',
    updated: '13 November 2026',
    notes: 'Distance is mean distance from the Sun. Temperature is the fact sheet mean. Negative rotation periods mark retrograde rotation.',
  },
  moons: {
    name: 'NASA Space Place — How Many Moons Does Each Planet Have?',
    url: 'https://spaceplace.nasa.gov/how-many-moons/en/',
    updated: '31 July 2026',
    notes: 'Known moon totals can change as discoveries are confirmed. Jupiter and Saturn counts carry the dates stated by NASA.',
  },
  solarSystem: {
    name: 'NASA Solar System Facts',
    url: 'https://science.nasa.gov/solar-system/solar-system-facts/',
  },
} as const;

export const planetData: PlanetData[] = [
  {
    id: 'mercury', name: 'Mercury', kind: 'planet', color: '#a89a8d', secondaryColor: '#5c4d43', visualRadius: 0.34, orbitRadius: 4.4, orbitSpeed: 0.72,
    description: 'A small, rocky world with a surface shaped by impact craters and a year that lasts just 88 Earth days.',
    tags: ['inner planet', 'rocky', 'cratered', 'smallest'],
    diameterKm: 4879, meanDistanceMillionKm: 57.9, orbitalPeriodDays: 88, rotationPeriodHours: 1407.6, meanTemperatureC: 167, gravityMps2: 3.7, knownMoons: 0, moonCountContext: 'NASA Space Place, updated 31 July 2026',
    facts: ['Mercury is the smallest planet in the solar system.', 'It has no natural moons.', 'Its long solar day is different from its rotation period.'],
  },
  {
    id: 'venus', name: 'Venus', kind: 'planet', color: '#e4b77d', secondaryColor: '#99613f', visualRadius: 0.58, orbitRadius: 6.1, orbitSpeed: 0.54,
    description: 'A rocky planet wrapped in a thick atmosphere. Its dense clouds trap heat, making it the hottest planet on average.',
    tags: ['inner planet', 'rocky', 'hottest', 'retrograde'],
    diameterKm: 12104, meanDistanceMillionKm: 108.2, orbitalPeriodDays: 224.7, rotationPeriodHours: -5832.5, meanTemperatureC: 464, gravityMps2: 8.9, knownMoons: 0, moonCountContext: 'NASA Space Place, updated 31 July 2026',
    facts: ['Venus has the highest mean temperature of the planets in the NASA fact sheet.', 'Its rotation is retrograde, opposite the direction used for most planet rotation conventions.', 'Its thick atmosphere is mostly carbon dioxide.'],
  },
  {
    id: 'earth', name: 'Earth', kind: 'planet', color: '#67a9c8', secondaryColor: '#2c6684', visualRadius: 0.62, orbitRadius: 8.2, orbitSpeed: 0.43,
    description: 'Our home world has liquid-water oceans on its surface and is the only place where life is currently known to exist.',
    tags: ['home', 'rocky', 'ocean', 'life', 'moon'],
    diameterKm: 12756, meanDistanceMillionKm: 149.6, orbitalPeriodDays: 365.2, rotationPeriodHours: 23.9, meanTemperatureC: 15, gravityMps2: 9.8, knownMoons: 1, moonCountContext: 'NASA Space Place, updated 31 July 2026',
    facts: ['Earth is the only world currently known to support life.', 'Its natural satellite is the Moon.', 'Liquid water covers most of its surface.'],
  },
  {
    id: 'mars', name: 'Mars', kind: 'planet', color: '#ca7757', secondaryColor: '#743c2b', visualRadius: 0.47, orbitRadius: 10.5, orbitSpeed: 0.35,
    description: 'A cold, rocky desert world with two small moons and evidence that liquid water once flowed across its surface.',
    tags: ['inner planet', 'rocky', 'red planet', 'Phobos', 'Deimos'],
    diameterKm: 6792, meanDistanceMillionKm: 228, orbitalPeriodDays: 687, rotationPeriodHours: 24.6, meanTemperatureC: -65, gravityMps2: 3.7, knownMoons: 2, moonCountContext: 'NASA Space Place, updated 31 July 2026',
    facts: ['Mars has two small moons: Phobos and Deimos.', 'A Martian day is close in length to an Earth day.', 'Mars is home to Olympus Mons, the largest known volcano in the solar system.'],
  },
  {
    id: 'jupiter', name: 'Jupiter', kind: 'planet', color: '#d6a77d', secondaryColor: '#9c654a', visualRadius: 1.4, orbitRadius: 14.5, orbitSpeed: 0.24,
    description: 'The largest planet is a gas giant with broad cloud bands, a powerful magnetic field, and a system of many moons.',
    tags: ['outer planet', 'gas giant', 'Galilean moons', 'Io', 'Europa', 'Ganymede', 'Callisto'],
    diameterKm: 142984, meanDistanceMillionKm: 778.5, orbitalPeriodDays: 4331, rotationPeriodHours: 9.9, meanTemperatureC: -110, gravityMps2: 23.1, knownMoons: 115, moonCountContext: 'NASA Space Place, as of April 2026',
    facts: ['Jupiter is the largest planet.', 'Its four large Galilean moons are Io, Europa, Ganymede, and Callisto.', 'The Great Red Spot is a long-lived storm in Jupiter’s atmosphere.'],
  },
  {
    id: 'saturn', name: 'Saturn', kind: 'planet', color: '#dfc28e', secondaryColor: '#a98356', visualRadius: 1.2, orbitRadius: 18.8, orbitSpeed: 0.19, hasRings: true,
    description: 'A gas giant best known for its extensive rings, which are made mostly of countless pieces of ice and rock.',
    tags: ['outer planet', 'gas giant', 'rings', 'Titan', 'Enceladus'],
    diameterKm: 120536, meanDistanceMillionKm: 1432, orbitalPeriodDays: 10747, rotationPeriodHours: 10.7, meanTemperatureC: -140, gravityMps2: 9, knownMoons: 293, moonCountContext: 'NASA Space Place, as of June 2026',
    facts: ['Saturn’s rings are wide but very thin compared with their diameter.', 'Titan is larger than the planet Mercury.', 'Enceladus has a global ocean beneath its icy shell.'],
  },
  {
    id: 'uranus', name: 'Uranus', kind: 'planet', color: '#7cc9ce', secondaryColor: '#458d9e', visualRadius: 0.88, orbitRadius: 23.5, orbitSpeed: 0.15,
    description: 'An ice giant with a pale blue-green atmosphere and an extreme axial tilt that makes it appear to rotate on its side.',
    tags: ['outer planet', 'ice giant', 'tilted', 'rings'],
    diameterKm: 51118, meanDistanceMillionKm: 2867, orbitalPeriodDays: 30589, rotationPeriodHours: -17.2, meanTemperatureC: -195, gravityMps2: 8.7, knownMoons: 29, moonCountContext: 'NASA Space Place, updated 31 July 2026',
    facts: ['Uranus is tilted about 98 degrees relative to its orbit.', 'It is classified as an ice giant.', 'Its atmosphere gives the planet a blue-green appearance.'],
  },
  {
    id: 'neptune', name: 'Neptune', kind: 'planet', color: '#587fd1', secondaryColor: '#263e8e', visualRadius: 0.86, orbitRadius: 27.2, orbitSpeed: 0.12,
    description: 'A distant ice giant with a deep blue appearance and fast winds in its dynamic atmosphere.',
    tags: ['outer planet', 'ice giant', 'blue', 'Triton'],
    diameterKm: 49528, meanDistanceMillionKm: 4515, orbitalPeriodDays: 59800, rotationPeriodHours: 16.1, meanTemperatureC: -200, gravityMps2: 11, knownMoons: 16, moonCountContext: 'NASA Space Place, updated 31 July 2026',
    facts: ['Neptune takes about 165 Earth years to orbit the Sun.', 'Its moon Triton travels around Neptune in the opposite direction to the planet’s rotation.', 'Neptune is an ice giant.'],
  },
];

const otherObjects: CatalogEntry[] = [
  { id: 'sun', name: 'Sun', kind: 'star', color: '#ffc979', visualRadius: 2.2, description: 'The star at the center of our solar system. Its gravity holds the planets and many smaller bodies in orbit.', tags: ['star', 'solar system', 'sunlight'] },
  { id: 'moon', name: 'Moon', kind: 'moon', parentId: 'earth', color: '#c6cbd0', visualRadius: 0.16, description: 'Earth’s natural satellite, a rocky world with a heavily cratered surface.', tags: ['earth', 'lunar', 'craters', 'natural satellite'] },
  { id: 'phobos', name: 'Phobos', kind: 'moon', parentId: 'mars', color: '#8e8077', visualRadius: 0.09, description: 'The larger and closer of Mars’s two small moons.', tags: ['mars', 'natural satellite'] },
  { id: 'deimos', name: 'Deimos', kind: 'moon', parentId: 'mars', color: '#a79b91', visualRadius: 0.07, description: 'The smaller and more distant of Mars’s two moons.', tags: ['mars', 'natural satellite'] },
  { id: 'io', name: 'Io', kind: 'moon', parentId: 'jupiter', color: '#e4c35e', visualRadius: 0.13, description: 'A Galilean moon of Jupiter and the most volcanically active world known.', tags: ['jupiter', 'galilean moon', 'volcano'] },
  { id: 'europa', name: 'Europa', kind: 'moon', parentId: 'jupiter', color: '#b79d80', visualRadius: 0.12, description: 'An icy Galilean moon with strong evidence for a global ocean beneath its crust.', tags: ['jupiter', 'galilean moon', 'ocean', 'ice'] },
  { id: 'ganymede', name: 'Ganymede', kind: 'moon', parentId: 'jupiter', color: '#a9977f', visualRadius: 0.17, description: 'The largest moon in the solar system and one of Jupiter’s four Galilean moons.', tags: ['jupiter', 'galilean moon'] },
  { id: 'callisto', name: 'Callisto', kind: 'moon', parentId: 'jupiter', color: '#776d63', visualRadius: 0.14, description: 'A heavily cratered Galilean moon orbiting Jupiter.', tags: ['jupiter', 'galilean moon', 'craters'] },
  { id: 'titan', name: 'Titan', kind: 'moon', parentId: 'saturn', color: '#c78c4d', visualRadius: 0.16, description: 'Saturn’s largest moon, with a dense atmosphere and lakes of liquid hydrocarbons on its surface.', tags: ['saturn', 'atmosphere', 'lake'] },
  { id: 'enceladus', name: 'Enceladus', kind: 'moon', parentId: 'saturn', color: '#e3e7e7', visualRadius: 0.1, description: 'A small icy moon that ejects water-rich plumes from its south polar region.', tags: ['saturn', 'ice', 'ocean'] },
  { id: 'titania', name: 'Titania', kind: 'moon', parentId: 'uranus', color: '#aaa19b', visualRadius: 0.1, description: 'The largest moon of Uranus.', tags: ['uranus', 'natural satellite'] },
  { id: 'triton', name: 'Triton', kind: 'moon', parentId: 'neptune', color: '#b9c9d2', visualRadius: 0.12, description: 'Neptune’s largest moon, which follows a retrograde orbit.', tags: ['neptune', 'natural satellite', 'retrograde'] },
  { id: 'pluto', name: 'Pluto', kind: 'dwarf-planet', color: '#c5a18b', visualRadius: 0.28, description: 'An icy dwarf planet in the Kuiper Belt, beyond Neptune’s orbit.', tags: ['dwarf planet', 'kuiper belt', 'ice'] },
  { id: 'asteroid-belt', name: 'Asteroid Belt', kind: 'asteroid-belt', color: '#a08a7a', visualRadius: 0.18, description: 'A region between Mars and Jupiter containing many rocky bodies, including dwarf planet Ceres.', tags: ['asteroids', 'Ceres', 'rocky', 'belt'] },
  { id: 'halley', name: 'Halley’s Comet', kind: 'comet', color: '#9bd7e2', visualRadius: 0.15, description: 'A well-known periodic comet that returns to the inner solar system roughly every 76 years.', tags: ['comet', 'icy', 'periodic'] },
];

export const celestialCatalog: CatalogEntry[] = [...otherObjects.slice(0, 1), ...planetData, ...otherObjects.slice(1)];

export interface DiscoveryNote {
  id: string;
  category: string;
  title: string;
  description: string;
  source: string;
  url: string;
}

export const discoveryNotes: DiscoveryNote[] = [
  {
    id: 'formation', category: 'ORIGINS', title: 'A system born from a cloud',
    description: 'Our solar system formed about 4.6 billion years ago as a cloud of gas and dust collapsed and began to gather into the Sun and orbiting worlds.',
    source: 'NASA Solar System Facts', url: sourceContext.solarSystem.url,
  },
  {
    id: 'the-sun', category: 'OUR STAR', title: 'Most of the mass is in the middle',
    description: 'The Sun holds more than 99% of the material in the solar system, shaping the orbits of the planets and many smaller objects.',
    source: 'NASA Solar System Facts', url: sourceContext.solarSystem.url,
  },
  {
    id: 'world-types', category: 'PLANET FAMILIES', title: 'Two kinds of giant worlds',
    description: 'The four inner planets are rocky. Farther out, Jupiter and Saturn are gas giants, while Uranus and Neptune are ice giants.',
    source: 'NASA Solar System Facts', url: sourceContext.solarSystem.url,
  },
  {
    id: 'moon-worlds', category: 'SATELLITES', title: 'Moons come in many forms',
    description: 'Some moons are worlds with atmospheres, ice shells, volcanoes, or possible subsurface oceans. The counts of known moons also change over time.',
    source: 'NASA Solar System Moons', url: 'https://science.nasa.gov/solar-system/moons/',
  },
];

export interface GlossaryTerm {
  term: string;
  category: string;
  definition: string;
  tags: string[];
}

export const glossaryTerms: GlossaryTerm[] = [
  { term: 'Astronomical unit (AU)', category: 'DISTANCE', definition: 'A unit of distance based on the average distance between Earth and the Sun, about 150 million kilometers.', tags: ['distance', 'sun', 'earth'] },
  { term: 'Aphelion', category: 'ORBIT', definition: 'The point in an object’s orbit where it is farthest from the Sun.', tags: ['orbit', 'far', 'sun'] },
  { term: 'Dwarf planet', category: 'OBJECT', definition: 'A world that orbits the Sun and is round from its own gravity but has not cleared other objects from its orbital neighborhood.', tags: ['pluto', 'ceres', 'kuiper belt'] },
  { term: 'Ephemeris', category: 'ORBIT', definition: 'A table or model that gives the predicted positions of celestial objects at specific times.', tags: ['position', 'time', 'orbit'] },
  { term: 'Gas giant', category: 'PLANET', definition: 'A very large planet made mostly of hydrogen and helium. Jupiter and Saturn are gas giants.', tags: ['jupiter', 'saturn', 'outer planet'] },
  { term: 'Ice giant', category: 'PLANET', definition: 'A giant planet with a larger share of water, ammonia, and methane compounds than the gas giants. Uranus and Neptune are ice giants.', tags: ['uranus', 'neptune', 'outer planet'] },
  { term: 'Light-year', category: 'DISTANCE', definition: 'The distance light travels in one year. It is a measure of distance, not time.', tags: ['distance', 'light', 'star'] },
  { term: 'Natural satellite', category: 'OBJECT', definition: 'A body, such as a moon, that orbits a planet, dwarf planet, or smaller solar-system object.', tags: ['moon', 'orbit'] },
  { term: 'Orbit', category: 'MOTION', definition: 'The curved path one object follows around another under gravity.', tags: ['gravity', 'motion', 'path'] },
  { term: 'Perihelion', category: 'ORBIT', definition: 'The point in an object’s orbit where it is closest to the Sun.', tags: ['orbit', 'near', 'sun'] },
  { term: 'Retrograde rotation', category: 'MOTION', definition: 'Rotation in the direction opposite the reference direction used for most planets. Venus and Uranus have negative rotation values in the NASA fact sheet.', tags: ['rotation', 'venus', 'uranus'] },
  { term: 'Scale model', category: 'MODEL', definition: 'A representation that changes the size or spacing of objects to fit a view. This explorer compresses both sizes and distances for readability.', tags: ['visualization', 'distance', 'size'] },
];
