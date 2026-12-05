import { sourceContext } from '../data/planetData.ts';
import { Icon } from './Icon.tsx';

const sources = [
  { title: sourceContext.measurements.name, context: `Measurements table · updated ${sourceContext.measurements.updated}`, url: sourceContext.measurements.url },
  { title: sourceContext.moons.name, context: `Known-moon totals · updated ${sourceContext.moons.updated}`, url: sourceContext.moons.url },
  { title: sourceContext.solarSystem.name, context: 'Background facts and solar-system structure', url: sourceContext.solarSystem.url },
  { title: 'NASA Solar System Moons', context: 'Moon descriptions and system context', url: 'https://science.nasa.gov/solar-system/moons/' },
];

export function AboutView() {
  return (
    <main className="about-view page-width">
      <div className="page-heading">
        <div><p className="eyebrow"><span className="eyebrow-line" /> HOW THIS ATLAS WORKS</p><h1>A model, with its limits in view</h1><p>Made for curiosity first, and clear about what the pictures can and cannot tell you.</p></div>
        <span className="about-mark"><Icon name="compass" size={24} /></span>
      </div>
      <section className="about-story-grid">
        <article className="about-story-card about-model-card">
          <span className="about-icon"><Icon name="planet" size={20} /></span>
          <p className="eyebrow">THE MODEL</p>
          <h2>Space, made viewable</h2>
          <p>Planets and their orbits are drawn at compressed display scales so the whole system can fit on a screen. The paths animate smoothly for orientation, but they do not represent exact distances, dates, or current positions.</p>
          <div className="about-tag-row"><span>Illustrative orbits</span><span>Not to scale</span><span>No live ephemeris</span></div>
        </article>
        <article className="about-story-card about-visual-card">
          <span className="about-icon"><Icon name="sun" size={20} /></span>
          <p className="eyebrow">THE VISUALS</p>
          <h2>Drawn locally, kept light</h2>
          <p>The scene uses small Three.js meshes, generated star points, and procedural surface textures. Colors and patterns are educational illustrations, not detailed satellite imagery.</p>
          <div className="about-tag-row"><span>Local textures</span><span>Low-detail mode</span><span>No external assets</span></div>
        </article>
        <article className="about-story-card about-privacy-card">
          <span className="about-icon"><Icon name="info" size={20} /></span>
          <p className="eyebrow">YOUR DEVICE</p>
          <h2>Private by design</h2>
          <p>Favorites, recent objects, and display preferences stay in this browser’s local storage. Universe Explorer has no sign-in, analytics, tracking, or runtime data requests.</p>
          <div className="about-tag-row"><span>Offline-ready</span><span>Local preferences</span><span>No account</span></div>
        </article>
      </section>
      <section className="sources-panel" aria-labelledby="sources-title">
        <div className="section-heading-row"><div><p className="eyebrow">READ THE SOURCES</p><h2 id="sources-title">A short source list</h2></div><span className="comparison-mark"><Icon name="book" size={19} /></span></div>
        <div className="source-list">
          {sources.map((source) => <a href={source.url} target="_blank" rel="noreferrer" className="source-row" key={source.url}><span className="source-icon"><Icon name="globe" size={16} /></span><span><strong>{source.title}</strong><small>{source.context}</small></span><span className="source-arrow" aria-hidden="true">↗</span></a>)}
        </div>
      </section>
      <section className="technology-strip"><div><p className="eyebrow">BUILT WITH</p><h2>Tools for a thoughtful little cosmos</h2></div><div className="technology-tags"><span>React</span><span>TypeScript</span><span>Vite</span><span>Three.js</span><span>CSS</span></div></section>
      <p className="about-footnote">Measurements are seed data from NASA and remain available offline. Known moon totals can change as new discoveries are confirmed; each planet card identifies the NASA count context used here.</p>
    </main>
  );
}
