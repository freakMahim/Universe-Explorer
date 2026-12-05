import type { CatalogEntry, PlanetData } from '../data/planetData.ts';

export function searchCatalog<T extends Pick<CatalogEntry, 'name' | 'description' | 'tags'>>(query: string, entries: T[]): T[] {
  const normalized = query.trim().toLocaleLowerCase();
  if (!normalized) return entries;
  return entries.filter((entry) => [entry.name, entry.description, ...entry.tags]
    .some((text) => text.toLocaleLowerCase().includes(normalized)));
}

const comparisonMetrics = [
  { key: 'diameterKm', label: 'Diameter', unit: 'km' },
  { key: 'meanDistanceMillionKm', label: 'Mean distance from the Sun', unit: 'million km' },
  { key: 'orbitalPeriodDays', label: 'Orbital period', unit: 'days' },
  { key: 'rotationPeriodHours', label: 'Rotation period', unit: 'hours', compareAbsolute: true },
  { key: 'meanTemperatureC', label: 'Mean temperature', unit: '°C' },
  { key: 'gravityMps2', label: 'Gravity', unit: 'm/s²' },
  { key: 'knownMoons', label: 'Known moons', unit: '' },
] as const;

export interface ComparisonRow {
  key: string;
  label: string;
  unit: string;
  valueA: number;
  valueB: number;
  larger: 'a' | 'b' | 'equal';
}

export function formatComparisonValue(value: number, key: string, unit: string): string {
  const digits = key === 'knownMoons' || key === 'diameterKm' ? 0 : 1;
  const displayedValue = key === 'rotationPeriodHours' ? Math.abs(value) : value;
  const result = new Intl.NumberFormat('en', { maximumFractionDigits: digits }).format(displayedValue);
  if (key === 'rotationPeriodHours') return `${result} h${value < 0 ? ' · retrograde' : ''}`;
  return unit ? `${result} ${unit}` : result;
}

export function comparePlanetValues(a: PlanetData, b: PlanetData): ComparisonRow[] {
  return comparisonMetrics.map((metric) => {
    const valueA = a[metric.key];
    const valueB = b[metric.key];
    const orderedA = 'compareAbsolute' in metric ? Math.abs(valueA) : valueA;
    const orderedB = 'compareAbsolute' in metric ? Math.abs(valueB) : valueB;
    return {
      key: metric.key,
      label: metric.label,
      unit: metric.unit,
      valueA,
      valueB,
      larger: orderedA === orderedB ? 'equal' : orderedA > orderedB ? 'a' : 'b',
    };
  });
}
