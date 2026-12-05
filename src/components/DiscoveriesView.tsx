import { discoveryNotes } from '../data/planetData.ts';
import { Glossary } from './Glossary.tsx';
import { Icon } from './Icon.tsx';

const noteSymbols = ['◌', '☼', '◈', '✧'];

export function DiscoveriesView() {
  return (
    <main className="discoveries-view page-width">
      <div className="page-heading">
        <div><p className="eyebrow"><span className="eyebrow-line" /> CURIOSITY, IN ORBIT</p><h1>Small things, vast stories</h1><p>A few well-grounded ideas to carry with you as you explore.</p></div>
        <span className="count-badge"><Icon name="spark" size={17} /> FIELD NOTES</span>
      </div>
      <section className="discovery-grid" aria-label="Featured discoveries">
        {discoveryNotes.map((note, index) => (
          <article className={`discovery-card discovery-card-${index + 1}`} key={note.id}>
            <div className="discovery-top"><span className="discovery-symbol" aria-hidden="true">{noteSymbols[index] ?? '✦'}</span><span className="discovery-category">{note.category}</span></div>
            <h2>{note.title}</h2>
            <p>{note.description}</p>
            <a href={note.url} target="_blank" rel="noreferrer">{note.source}<span aria-hidden="true">↗</span></a>
          </article>
        ))}
      </section>
      <Glossary />
      <aside className="discovery-footer"><span className="footer-star">✦</span><p>Facts are paraphrased from NASA educational material. Planet measurements and moon counts include their source and date context in the explorer.</p><Icon name="telescope" size={19} /></aside>
    </main>
  );
}
