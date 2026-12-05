import type { PlanetData } from '../data/planetData.ts';
import { Comparison } from './Comparison.tsx';
import { PlanetCard } from './PlanetCard.tsx';
import { Icon } from './Icon.tsx';

interface PlanetsViewProps {
  planets: PlanetData[];
  favorites: string[];
  onSelect: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  firstId: string;
  secondId: string;
  onFirstChange: (id: string) => void;
  onSecondChange: (id: string) => void;
}

export function PlanetsView({ planets, favorites, onSelect, onToggleFavorite, firstId, secondId, onFirstChange, onSecondChange }: PlanetsViewProps) {
  return (
    <main className="planets-view page-width">
      <div className="page-heading">
        <div><p className="eyebrow"><span className="eyebrow-line" /> A FAMILY OF WORLDS</p><h1>Meet the planets</h1><p>Eight very different places, each circling the same star.</p></div>
        <span className="count-badge"><span>08</span> PLANETS</span>
      </div>
      <section className="planet-gallery" aria-label="Planet gallery">
        {planets.map((planet, index) => <PlanetCard key={planet.id} planet={planet} favorite={favorites.includes(planet.id)} onSelect={() => onSelect(planet.id)} onToggleFavorite={() => onToggleFavorite(planet.id)} />)}
      </section>
      <div className="gallery-note"><Icon name="info" size={15} /><p>Planet artwork and spacing are visual interpretations. Measurements below are scientific values; the screen model uses compressed display scales.</p></div>
      <Comparison planets={planets} firstId={firstId} secondId={secondId} onFirstChange={onFirstChange} onSecondChange={onSecondChange} />
      <div className="planet-bottom-note"><span className="planet-bottom-symbol">✦</span><p><strong>Every planet has a different story.</strong><br />Select a card to open its field notes in the 3D explorer.</p><Icon name="arrow" size={18} /></div>
    </main>
  );
}
