import type { PlanetData } from '../data/planetData.ts';
import type { RenderQuality } from '../scene/quality.ts';
import type { SolarSystemController } from '../scene/createSolarSystem.ts';
import { Icon } from './Icon.tsx';
import { SolarSystemCanvas } from './SolarSystemCanvas.tsx';

interface HomeViewProps {
  quality: RenderQuality;
  paused: boolean;
  reducedMotion: boolean;
  selectedId: string;
  onSelect: (id: string) => void;
  onController: (controller: SolarSystemController | null) => void;
  onExplore: () => void;
  onDiscover: (id: string) => void;
  planets: PlanetData[];
}

const featured = [
  { id: 'saturn', label: 'A world of rings', note: 'An ocean of ice and rock around a gas giant', icon: '✳' },
  { id: 'europa', label: 'An ocean moon', note: 'A hidden sea beneath a frozen crust', icon: '◉' },
  { id: 'neptune', label: 'The distant blue', note: 'An ice giant at the edge of the planetary system', icon: '✦' },
];

export function HomeView({ quality, paused, reducedMotion, selectedId, onSelect, onController, onExplore, onDiscover, planets }: HomeViewProps) {
  const earth = planets.find(({ id }) => id === 'earth')!;
  return (
    <main className="home-view page-width">
      <section className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> A POCKET-SIZED COSMOS</p>
          <h1>Space is closer<br />than it feels<span>.</span></h1>
          <p className="hero-lede">Meet the worlds in our solar system. Drift through their orbits, look a little closer, and take home a new fact.</p>
          <div className="hero-actions">
            <button className="button button-primary button-large" onClick={onExplore}>Start exploring <Icon name="arrow" size={17} /></button>
            <span className="hero-footnote"><span className="live-dot" /> 8 planets · 1 star · your own pace</span>
          </div>
          <div className="hero-index"><span>01</span><span className="hero-index-line" /><span>OUR NEIGHBORHOOD</span></div>
        </div>
        <div className="hero-scene-card">
          <div className="hero-scene-topline"><span><Icon name="planet" size={15} /> THE SOLAR SYSTEM</span><span>MODEL VIEW</span></div>
          <div className="home-scene">
            <SolarSystemCanvas quality={quality} paused={paused} reducedMotion={reducedMotion} speed={0.4} selectedId={selectedId} onSelect={onSelect} onController={onController} />
            <div className="home-scene-caption"><span className="caption-sun" /><span>ONE STAR. EIGHT PLANETS. COUNTLESS STORIES.</span></div>
          </div>
          <div className="scene-scale-label"><span className="scale-dot" /><span>Orbital layout and planet sizes are compressed for display.</span></div>
        </div>
      </section>

      <section className="home-highlights" aria-labelledby="highlight-title">
        <div className="home-section-heading">
          <div><p className="eyebrow">A FEW PLACES TO BEGIN</p><h2 id="highlight-title">The neighborhood, at a glance</h2></div>
          <button className="text-link" onClick={onExplore}>Open the explorer <Icon name="arrow" size={15} /></button>
        </div>
        <div className="highlight-grid">
          <button className="highlight-card earth-highlight" onClick={() => onDiscover('earth')}>
            <span className="highlight-icon earth-icon"><Icon name="globe" size={20} /></span>
            <span className="highlight-copy"><small>OUR HOME</small><strong>Earth, in the middle</strong><span>{earth.meanDistanceMillionKm} million km from the Sun</span></span>
            <Icon name="chevron" size={17} />
          </button>
          {featured.map((item) => (
            <button className="highlight-card" key={item.id} onClick={() => onDiscover(item.id)}>
              <span className="highlight-icon">{item.icon}</span>
              <span className="highlight-copy"><small>{item.label.toUpperCase()}</small><strong>{item.id === 'saturn' ? 'Saturn’s rings' : item.id === 'europa' ? 'A possible ocean' : 'Neptune’s winds'}</strong><span>{item.note}</span></span>
              <Icon name="chevron" size={17} />
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
