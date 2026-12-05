import { useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { celestialCatalog, planetData, type CatalogEntry, type PlanetData } from '../data/planetData.ts';
import { searchCatalog } from '../lib/catalog.ts';
import type { RenderQuality } from '../scene/quality.ts';
import type { SolarSystemController } from '../scene/createSolarSystem.ts';
import { getMotionToggleState } from '../scene/motion-policy.ts';
import { Icon } from './Icon.tsx';
import { PlanetDetail } from './PlanetDetail.tsx';
import { SolarSystemCanvas } from './SolarSystemCanvas.tsx';

interface ExploreViewProps {
  quality: RenderQuality;
  onQuality: (quality: RenderQuality) => void;
  paused: boolean;
  reducedMotion: boolean;
  onPaused: (paused: boolean) => void;
  speed: number;
  onSpeed: (speed: number) => void;
  selectedId: string;
  onSelect: (id: string) => void;
  favorites: string[];
  recent: string[];
  onToggleFavorite: (id: string) => void;
  onController: (controller: SolarSystemController | null) => void;
  controller: SolarSystemController | null;
}

function objectType(entry: CatalogEntry) {
  return entry.kind === 'dwarf-planet' ? 'Dwarf planet' : entry.kind === 'asteroid-belt' ? 'Small body region' : entry.kind === 'star' ? 'Star' : entry.kind === 'moon' ? 'Natural satellite' : 'Solar-system object';
}

function GenericDetail({ entry, favorite, onToggleFavorite, onFocus }: { entry: CatalogEntry; favorite: boolean; onToggleFavorite: () => void; onFocus: () => void }) {
  const host = entry.parentId ? celestialCatalog.find(({ id }) => id === entry.parentId)?.name : undefined;
  return (
    <article className="detail-card generic-detail" style={{ '--planet-color': entry.color } as CSSProperties}>
      <div className="detail-heading">
        <div className="detail-heading-copy"><p className="eyebrow">{objectType(entry)}</p><h2>{entry.name}</h2></div>
        <button className={`icon-button favorite-button${favorite ? ' is-favorite' : ''}`} onClick={onToggleFavorite} aria-label={favorite ? `Remove ${entry.name} from favorites` : `Add ${entry.name} to favorites`} aria-pressed={favorite}><Icon name="heart" size={19} /></button>
      </div>
      <p className="detail-description">{entry.description}</p>
      <div className="object-facts">
        <div><span>Object type</span><strong>{objectType(entry)}</strong></div>
        {host && <div><span>Orbits</span><strong>{host}</strong></div>}
        {entry.id === 'asteroid-belt' && <div><span>Location</span><strong>Between Mars and Jupiter</strong></div>}
        {entry.id === 'halley' && <div><span>Typical return</span><strong>About 76 years</strong></div>}
      </div>
      <button className="button button-primary detail-focus-button" onClick={onFocus}>Focus camera on {entry.name}<Icon name="arrow" size={16} /></button>
    </article>
  );
}

export function ExploreView(props: ExploreViewProps) {
  const { quality, onQuality, paused, reducedMotion, onPaused, speed, onSpeed, selectedId, onSelect, favorites, recent, onToggleFavorite, onController, controller } = props;
  const [query, setQuery] = useState('');
  const [resultsOpen, setResultsOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [message, setMessage] = useState('');
  const screenRef = useRef<HTMLDivElement>(null);
  const selectedPlanet = useMemo(() => planetData.find((planet) => planet.id === selectedId), [selectedId]);
  const selectedEntry = useMemo(() => celestialCatalog.find((entry) => entry.id === selectedId) ?? celestialCatalog[0]!, [selectedId]);
  const results = useMemo(() => searchCatalog(query, celestialCatalog).slice(0, 9), [query]);
  const motionToggle = getMotionToggleState(reducedMotion, paused);

  useEffect(() => {
    const sync = () => setFullscreen(document.fullscreenElement === screenRef.current);
    document.addEventListener('fullscreenchange', sync);
    return () => document.removeEventListener('fullscreenchange', sync);
  }, []);

  const selectEntry = (id: string) => {
    onSelect(id);
    setQuery('');
    setResultsOpen(false);
  };

  const toggleFullscreen = async () => {
    setMessage('');
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (screenRef.current?.requestFullscreen) await screenRef.current.requestFullscreen();
      else setMessage('Fullscreen is not available in this browser.');
    } catch {
      setMessage('Fullscreen could not be opened here. Your exploration controls still work.');
    }
  };

  return (
    <main className="explore-view page-width">
      <div className="page-heading page-heading-explore">
        <div><p className="eyebrow"><span className="eyebrow-line" /> INTERACTIVE FIELD GUIDE</p><h1>Explore the solar system</h1><p>Choose a world and make the view your own.</p></div>
        <div className="model-status"><span className="live-dot" /><span>ILLUSTRATIVE MODEL</span></div>
      </div>

      <section className="explorer-layout" aria-label="Solar system explorer">
        <div className="explorer-main-column">
          <div className="explorer-toolbar">
            <form className="object-search" role="search" onSubmit={(event) => { event.preventDefault(); if (results[0]) selectEntry(results[0].id); }} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setResultsOpen(false); }}>
              <Icon name="search" size={18} />
              <label className="sr-only" htmlFor="object-search-input">Search planets, moons, and objects</label>
              <input id="object-search-input" value={query} onFocus={() => setResultsOpen(true)} onChange={(event) => { setQuery(event.target.value); setResultsOpen(true); }} placeholder="Find a planet, moon, or object" autoComplete="off" aria-controls="object-search-results" aria-expanded={resultsOpen} />
              {query && <button className="clear-search" type="button" onClick={() => setQuery('')} aria-label="Clear object search"><Icon name="close" size={17} /></button>}
              <span className="search-shortcut">ENTER</span>
              {resultsOpen && (query.trim() || document.activeElement?.id === 'object-search-input') && (
                <div className="search-results" id="object-search-results" role="listbox" aria-label="Matching celestial objects">
                  {results.length ? results.map((entry) => (
                    <button className="search-result" type="button" key={entry.id} role="option" aria-selected={entry.id === selectedId} onMouseDown={(event) => event.preventDefault()} onClick={() => selectEntry(entry.id)}>
                      <span className="result-orb" style={{ '--planet-color': entry.color } as CSSProperties} />
                      <span><strong>{entry.name}</strong><small>{objectType(entry)}</small></span>
                      <Icon name="chevron" size={15} />
                    </button>
                  )) : <p className="search-empty">No objects found. Try a planet or moon name.</p>}
                </div>
              )}
            </form>
            <div className="toolbar-actions">
              <button className="toolbar-button" onClick={() => { const randomEntry = celestialCatalog[Math.floor(Math.random() * celestialCatalog.length)]; if (randomEntry) onSelect(randomEntry.id); }} title="Discover a random object"><Icon name="shuffle" size={16} /><span>Surprise me</span></button>
              <button className={`toolbar-button${quality === 'low' ? ' is-active' : ''}`} onClick={() => onQuality(quality === 'high' ? 'low' : 'high')} aria-pressed={quality === 'low'} title="Switch rendering detail"><span className="quality-dot" />{quality === 'high' ? 'High detail' : 'Low detail'}</button>
            </div>
          </div>

          <div className="explorer-scene-card" ref={screenRef}>
            <SolarSystemCanvas key={quality} quality={quality} paused={paused} reducedMotion={reducedMotion} speed={speed} selectedId={selectedId} onSelect={onSelect} onController={onController} />
            <div className="scene-toolbar scene-toolbar-left">
              <button className="scene-tool" onClick={() => onPaused(!paused)} aria-label={motionToggle.label} title={motionToggle.title} disabled={motionToggle.disabled}><Icon name={paused || reducedMotion ? 'play' : 'pause'} size={16} /></button>
              <div className="scene-speed"><Icon name="speed" size={15} /><label htmlFor="simulation-speed">SPEED</label><input id="simulation-speed" type="range" min="0.25" max="4" step="0.25" value={speed} onChange={(event) => onSpeed(Number(event.target.value))} /><output htmlFor="simulation-speed">{Number(speed.toFixed(2))}×</output></div>
            </div>
            <div className="scene-toolbar scene-toolbar-right">
              <button className="scene-tool" onClick={() => controller?.resetCamera()} aria-label="Reset camera to the full solar system" title="Reset camera"><Icon name="refresh" size={16} /></button>
              <button className="scene-tool" onClick={toggleFullscreen} aria-label={fullscreen ? 'Exit fullscreen exploration' : 'Enter fullscreen exploration'} title="Fullscreen"><Icon name="expand" size={16} /></button>
            </div>
            {message && <p className="fullscreen-message" role="status">{message}</p>}
            <div className="scene-legend"><span><i className="legend-sun" /> Sun</span><span><i className="legend-planet" /> Planet</span><span><i className="legend-orbit" /> Orbit guide</span></div>
          </div>
          <div className="scene-disclaimer"><Icon name="info" size={15} /><p>Planet sizes and orbital distances are compressed for viewing. The smooth orbital motion is illustrative and does not show live positions.</p></div>

          <section className="object-directory" aria-label="Object shortcuts">
            <div className="directory-heading"><span>QUICK SELECT</span><span>PLANETS &amp; DESTINATIONS</span></div>
            <div className="directory-pills">{planetData.map((planet) => <button key={planet.id} className={`directory-pill${planet.id === selectedId ? ' selected' : ''}`} onClick={() => selectEntry(planet.id)}><span className="directory-orb" style={{ '--planet-color': planet.color } as CSSProperties} />{planet.name}</button>)}<button className={`directory-pill${selectedId === 'pluto' ? ' selected' : ''}`} onClick={() => selectEntry('pluto')}><span className="directory-orb" style={{ '--planet-color': '#c5a18b' } as CSSProperties} />Pluto</button></div>
          </section>
        </div>

        <aside className="explorer-side-column">
          {selectedPlanet ? <PlanetDetail planet={selectedPlanet} favorite={favorites.includes(selectedPlanet.id)} onToggleFavorite={() => onToggleFavorite(selectedPlanet.id)} onExplore={() => controller?.focusObject(selectedPlanet.id)} /> : <GenericDetail entry={selectedEntry} favorite={favorites.includes(selectedEntry.id)} onToggleFavorite={() => onToggleFavorite(selectedEntry.id)} onFocus={() => controller?.focusObject(selectedEntry.id)} />}
          <div className="activity-card">
            <div className="activity-tabs"><span><Icon name="heart" size={14} /> SAVED</span><span className="activity-divider" /><span><Icon name="refresh" size={14} /> RECENT</span></div>
            <div className="activity-list">
              <div className="activity-group"><span className="activity-label">FAVORITES <b>{favorites.length}</b></span>{favorites.length ? favorites.slice(0, 5).map((id) => { const entry = celestialCatalog.find((item) => item.id === id); return entry ? <button key={id} onClick={() => selectEntry(id)}><span className="activity-orb" style={{ '--planet-color': entry.color } as CSSProperties} />{entry.name}<Icon name="chevron" size={13} /></button> : null; }) : <p className="activity-empty">Save an object to keep it close.</p>}</div>
              <div className="activity-group"><span className="activity-label">RECENTLY EXPLORED <b>{recent.length}</b></span>{recent.length ? recent.slice(0, 5).map((id) => { const entry = celestialCatalog.find((item) => item.id === id); return entry ? <button key={id} onClick={() => selectEntry(id)}><span className="activity-orb" style={{ '--planet-color': entry.color } as CSSProperties} />{entry.name}<Icon name="chevron" size={13} /></button> : null; }) : <p className="activity-empty">Your next discovery will appear here.</p>}</div>
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
