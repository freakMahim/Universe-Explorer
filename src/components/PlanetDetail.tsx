import type { CSSProperties } from 'react';
import type { PlanetData } from '../data/planetData.ts';
import { Icon } from './Icon.tsx';

interface PlanetDetailProps {
  planet: PlanetData;
  favorite: boolean;
  onToggleFavorite: () => void;
  onExplore: () => void;
  compact?: boolean;
}

function number(value: number, maximumFractionDigits = 1) {
  return new Intl.NumberFormat('en', { maximumFractionDigits }).format(value);
}

export function PlanetDetail({ planet, favorite, onToggleFavorite, onExplore, compact = false }: PlanetDetailProps) {
  const rotation = `${number(Math.abs(planet.rotationPeriodHours))} h${planet.rotationPeriodHours < 0 ? ' · retrograde' : ''}`;
  const moonContext = planet.moonCountContext.replace('NASA Space Place, ', '');
  const stats = [
    { label: 'Diameter', value: `${number(planet.diameterKm, 0)} km` },
    { label: 'Mean solar distance', value: `${number(planet.meanDistanceMillionKm)} million km` },
    { label: 'Year length', value: `${number(planet.orbitalPeriodDays, 0)} days` },
    { label: 'Rotation', value: rotation },
    { label: 'Mean temperature', value: `${number(planet.meanTemperatureC, 0)} °C` },
    { label: 'Gravity', value: `${number(planet.gravityMps2)} m/s²` },
    { label: 'Known moons', value: `${planet.knownMoons} · ${moonContext}` },
  ];

  return (
    <article className={`detail-card${compact ? ' detail-card-compact' : ''}`} style={{ '--planet-color': planet.color } as CSSProperties}>
      <div className="detail-heading">
        <div className="detail-heading-copy">
          <p className="eyebrow">{planet.orbitRadius < 12 ? 'Terrestrial world' : planet.orbitRadius < 22 ? 'Gas giant' : 'Ice giant'}</p>
          <h2>{planet.name}</h2>
        </div>
        <button className={`icon-button favorite-button${favorite ? ' is-favorite' : ''}`} onClick={onToggleFavorite} aria-label={favorite ? `Remove ${planet.name} from favorites` : `Add ${planet.name} to favorites`} aria-pressed={favorite}>
          <Icon name="heart" size={19} />
        </button>
      </div>
      <p className="detail-description">{planet.description}</p>
      <div className="planet-stat-grid">
        {stats.map((stat) => <div className="planet-stat" key={stat.label}><span>{stat.label}</span><strong>{stat.value}</strong></div>)}
      </div>
      {!compact && (
        <div className="fact-list">
          <p className="eyebrow">FIELD NOTES</p>
          {planet.facts.map((fact) => <p key={fact}><span className="fact-mark">✳</span>{fact}</p>)}
        </div>
      )}
      <div className="detail-actions">
        <button className="button button-primary" onClick={onExplore}>Explore {planet.name}<Icon name="arrow" size={16} /></button>
        <a className="text-link" href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/" target="_blank" rel="noreferrer">NASA data <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  );
}
