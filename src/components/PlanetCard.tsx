import type { CSSProperties } from 'react';
import type { PlanetData } from '../data/planetData.ts';
import { Icon } from './Icon.tsx';

interface PlanetCardProps {
  planet: PlanetData;
  favorite: boolean;
  onSelect: () => void;
  onToggleFavorite: () => void;
}

export function PlanetCard({ planet, favorite, onSelect, onToggleFavorite }: PlanetCardProps) {
  return (
    <article className="planet-card" style={{ '--planet-color': planet.color } as CSSProperties}>
      <button className="planet-card-main" onClick={onSelect} aria-label={`Explore ${planet.name}`}>
        <span className="planet-orb" aria-hidden="true"><span /></span>
        <span className="planet-card-copy"><strong>{planet.name}</strong><small>{planet.orbitRadius < 12 ? 'Inner system' : planet.orbitRadius < 22 ? 'Gas giant' : 'Ice giant'}</small></span>
        <Icon name="chevron" className="planet-card-chevron" size={17} />
      </button>
      <button className={`planet-card-favorite${favorite ? ' is-favorite' : ''}`} onClick={onToggleFavorite} aria-label={favorite ? `Remove ${planet.name} from favorites` : `Add ${planet.name} to favorites`} aria-pressed={favorite}>
        <Icon name="heart" size={16} />
      </button>
    </article>
  );
}
