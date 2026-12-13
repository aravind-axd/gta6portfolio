import { useState } from 'react';
import { SHOWCASE_ITEMS, type ShowcaseCategory } from '../data/gtaData';

const FILTERS: { id: ShowcaseCategory; label: string }[] = [
  { id: 'all', label: 'All Systems' },
  { id: 'vehicles', label: 'Street Vehicles' },
  { id: 'marine-air', label: 'Marine & Air' },
  { id: 'engine', label: 'RAGE 9 Engine' },
];

export function ShowcaseSection() {
  const [filter, setFilter] = useState<ShowcaseCategory>('all');

  const visibleItems =
    filter === 'all'
      ? SHOWCASE_ITEMS
      : SHOWCASE_ITEMS.filter((item) => item.category === filter);

  return (
    <section id="showcase" className="section container">
      <div className="section-header">
        <div>
          <span className="section-eyebrow">ARSENAL &amp; ARCHITECTURE</span>
          <h2 className="section-title">VEHICLES, CRAFT &amp; RAGE 9 TECH</h2>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter Showcase">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              className={`filter-btn ${filter === f.id ? 'active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="showcase-grid">
        {visibleItems.map((item) => (
          <article key={item.id} className="showcase-card">
            <div className="showcase-top">
              <span className="mono-tag">{item.tag}</span>
              <h3 className="showcase-title">{item.title}</h3>
              <p className="showcase-sub">{item.subtitle}</p>
            </div>

            <p className="showcase-desc">{item.description}</p>

            <div className="specs-row">
              {item.specs.map((spec) => (
                <div key={spec.label} className="spec-cell">
                  <span className="spec-val">{spec.value}</span>
                  <span className="spec-lbl">{spec.label}</span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
