import type { CSSProperties } from 'react';
import type { PlanetData } from '../data/planetData.ts';
import { comparePlanetValues, formatComparisonValue } from '../lib/catalog.ts';
import { Icon } from './Icon.tsx';

interface ComparisonProps {
  planets: PlanetData[];
  firstId: string;
  secondId: string;
  onFirstChange: (id: string) => void;
  onSecondChange: (id: string) => void;
}

export function Comparison({ planets, firstId, secondId, onFirstChange, onSecondChange }: ComparisonProps) {
  const first = planets.find(({ id }) => id === firstId) ?? planets[2]!;
  const second = planets.find(({ id }) => id === secondId) ?? planets[3]!;
  const rows = comparePlanetValues(first, second);

  return (
    <section className="comparison-panel" aria-labelledby="comparison-title">
      <div className="section-heading-row">
        <div>
          <p className="eyebrow">SIDE BY SIDE</p>
          <h2 id="comparison-title">Worlds in context</h2>
        </div>
        <span className="comparison-mark"><Icon name="planet" size={20} /></span>
      </div>
      <div className="comparison-selectors">
        <label className="comparison-world" style={{ '--planet-color': first.color } as CSSProperties}>
          <span className="planet-orb small-orb" aria-hidden="true"><span /></span>
          <span><small>WORLD A</small><select value={first.id} onChange={(event) => onFirstChange(event.target.value)} aria-label="First planet to compare">{planets.map((planet) => <option key={planet.id} value={planet.id}>{planet.name}</option>)}</select></span>
        </label>
        <span className="versus">VS</span>
        <label className="comparison-world" style={{ '--planet-color': second.color } as CSSProperties}>
          <span className="planet-orb small-orb" aria-hidden="true"><span /></span>
          <span><small>WORLD B</small><select value={second.id} onChange={(event) => onSecondChange(event.target.value)} aria-label="Second planet to compare">{planets.map((planet) => <option key={planet.id} value={planet.id}>{planet.name}</option>)}</select></span>
        </label>
      </div>
      <div className="comparison-table-wrap">
        <table className="comparison-table">
          <thead><tr><th scope="col">MEASURE</th><th scope="col">{first.name.toUpperCase()}</th><th scope="col">{second.name.toUpperCase()}</th></tr></thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.key}>
                <th scope="row">{row.label}</th>
                <td className={row.larger === 'a' ? 'metric-leading' : ''}>{formatComparisonValue(row.valueA, row.key, row.unit)}</td>
                <td className={row.larger === 'b' ? 'metric-leading' : ''}>{formatComparisonValue(row.valueB, row.key, row.unit)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="comparison-note">Mean values from NASA’s metric fact sheet. Moon totals are dated and can change as discoveries are confirmed.</p>
    </section>
  );
}
