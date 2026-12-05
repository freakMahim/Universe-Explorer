import { useCallback, useEffect, useState } from 'react';
import { celestialCatalog, planetData } from './data/planetData.ts';
import { AboutView } from './components/AboutView.tsx';
import { DiscoveriesView } from './components/DiscoveriesView.tsx';
import { ExploreView } from './components/ExploreView.tsx';
import { HomeView } from './components/HomeView.tsx';
import { Icon, type IconName } from './components/Icon.tsx';
import { PlanetsView } from './components/PlanetsView.tsx';
import { loadPreferences, recordRecent, savePreferences, toggleFavorite, type Preferences } from './lib/preferences.ts';
import type { SolarSystemController } from './scene/createSolarSystem.ts';
import type { RenderQuality } from './scene/quality.ts';

type ViewName = 'home' | 'explore' | 'planets' | 'discoveries' | 'about';

const viewLinks: Array<{ id: ViewName; label: string; icon: IconName }> = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'explore', label: 'Explore', icon: 'compass' },
  { id: 'planets', label: 'Planets', icon: 'planet' },
  { id: 'discoveries', label: 'Discoveries', icon: 'spark' },
  { id: 'about', label: 'About', icon: 'info' },
];

const knownIds = celestialCatalog.map(({ id }) => id);

function Header({ activeView, onNavigate }: { activeView: ViewName; onNavigate: (view: ViewName) => void }) {
  return (
    <header className="site-header">
      <div className="header-inner page-width">
        <button className="brand-lockup" onClick={() => onNavigate('home')} aria-label="Universe Explorer home">
          <span className="brand-mark"><Icon name="planet" size={22} /></span>
          <span className="brand-name">universe<span>explorer</span></span>
        </button>
        <nav className="main-nav" aria-label="Main navigation">
          {viewLinks.map((link) => <button key={link.id} className={`nav-link${activeView === link.id ? ' active' : ''}`} onClick={() => onNavigate(link.id)} aria-current={activeView === link.id ? 'page' : undefined}><Icon name={link.icon} size={15} /><span>{link.label}</span></button>)}
        </nav>
        <button className="header-cta" onClick={() => onNavigate('explore')}>Open explorer<Icon name="arrow" size={15} /></button>
      </div>
    </header>
  );
}

function Footer({ onAbout }: { onAbout: () => void }) {
  return (
    <footer className="site-footer page-width">
      <div className="footer-brand"><span className="footer-brand-mark"><Icon name="planet" size={17} /></span><span>UNIVERSE EXPLORER</span></div>
      <p>Made for curiosity. Grounded in NASA data.</p>
      <button className="footer-about-link" onClick={onAbout}>Sources &amp; model <Icon name="arrow" size={14} /></button>
    </footer>
  );
}

export default function App() {
  const [view, setView] = useState<ViewName>('home');
  const [selectedId, setSelectedId] = useState('earth');
  const [preferences, setPreferences] = useState<Preferences>(() => loadPreferences(undefined, knownIds));
  const [paused, setPaused] = useState(false);
  const [controller, setController] = useState<SolarSystemController | null>(null);
  const [firstCompareId, setFirstCompareId] = useState('earth');
  const [secondCompareId, setSecondCompareId] = useState('mars');
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    savePreferences(undefined, preferences);
  }, [preferences]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener?.('change', sync);
    return () => media.removeEventListener?.('change', sync);
  }, []);

  const setSceneController = useCallback((value: SolarSystemController | null) => setController(value), []);
  const selectObject = useCallback((id: string) => {
    if (!knownIds.includes(id)) return;
    setSelectedId(id);
    setPreferences((current) => ({ ...current, recent: recordRecent(current.recent, id) }));
  }, []);
  const openInExplorer = useCallback((id: string) => {
    selectObject(id);
    setView('explore');
  }, [selectObject]);
  const onToggleFavorite = useCallback((id: string) => {
    setPreferences((current) => ({ ...current, favorites: toggleFavorite(current.favorites, id) }));
  }, []);
  const setQuality = useCallback((quality: RenderQuality) => {
    setPreferences((current) => ({ ...current, quality }));
  }, []);
  const setSpeed = useCallback((speed: number) => {
    setPreferences((current) => ({ ...current, speed }));
  }, []);

  return (
    <div className="app-root" data-view={view}>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Header activeView={view} onNavigate={setView} />
      <div id="main-content" className="view-shell" key={view}>
        {view === 'home' && <HomeView quality={preferences.quality} paused={reducedMotion} reducedMotion={reducedMotion} selectedId={selectedId} onSelect={selectObject} onController={setSceneController} onExplore={() => setView('explore')} onDiscover={openInExplorer} planets={planetData} />}
        {view === 'explore' && <ExploreView quality={preferences.quality} onQuality={setQuality} paused={paused} reducedMotion={reducedMotion} onPaused={setPaused} speed={preferences.speed} onSpeed={setSpeed} selectedId={selectedId} onSelect={selectObject} favorites={preferences.favorites} recent={preferences.recent} onToggleFavorite={onToggleFavorite} onController={setSceneController} controller={controller} />}
        {view === 'planets' && <PlanetsView planets={planetData} favorites={preferences.favorites} onSelect={openInExplorer} onToggleFavorite={onToggleFavorite} firstId={firstCompareId} secondId={secondCompareId} onFirstChange={setFirstCompareId} onSecondChange={setSecondCompareId} />}
        {view === 'discoveries' && <DiscoveriesView />}
        {view === 'about' && <AboutView />}
      </div>
      <Footer onAbout={() => setView('about')} />
    </div>
  );
}
