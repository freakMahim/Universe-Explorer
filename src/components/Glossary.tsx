import { useMemo, useState } from 'react';
import { glossaryTerms } from '../data/planetData.ts';
import { Icon } from './Icon.tsx';

export function Glossary() {
  const [query, setQuery] = useState('');
  const results = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    if (!normalized) return glossaryTerms;
    return glossaryTerms.filter((entry) => [entry.term, entry.category, entry.definition, ...entry.tags]
      .some((value) => value.toLocaleLowerCase().includes(normalized)));
  }, [query]);

  return (
    <section className="glossary-panel" aria-labelledby="glossary-title">
      <div className="section-heading-row">
        <div><p className="eyebrow">QUICK REFERENCE</p><h2 id="glossary-title">A small space glossary</h2></div>
        <span className="comparison-mark"><Icon name="book" size={20} /></span>
      </div>
      <label className="glossary-search">
        <Icon name="search" size={17} />
        <span className="sr-only">Search glossary</span>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a term, topic, or definition" />
        {query && <button type="button" className="clear-search" onClick={() => setQuery('')} aria-label="Clear glossary search"><Icon name="close" size={16} /></button>}
      </label>
      <p className="results-count" aria-live="polite">{results.length} {results.length === 1 ? 'term' : 'terms'}</p>
      <div className="glossary-list">
        {results.map((entry) => (
          <details className="glossary-entry" key={entry.term}>
            <summary><span><small>{entry.category}</small><strong>{entry.term}</strong></span><span className="glossary-plus" aria-hidden="true">+</span></summary>
            <p>{entry.definition}</p>
          </details>
        ))}
        {results.length === 0 && <p className="empty-state">No glossary terms match “{query}”. Try a shorter search.</p>}
      </div>
    </section>
  );
}
