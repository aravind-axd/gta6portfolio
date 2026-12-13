import { useState } from 'react';
import duoDossierImg from '../assets/duo-dossier.jpg';
import { PROTAGONISTS } from '../data/gtaData';

export function ProtagonistsSection() {
  const [activeId, setActiveId] = useState<'lucia' | 'jason'>('lucia');
  const active =
    PROTAGONISTS.find((person) => person.id === activeId) ?? PROTAGONISTS[0];

  return (
    <section id="protagonists" className="section container">
      <div className="section-header">
        <div>
          <span className="section-eyebrow">CHARACTER DOSSIERS // DUAL LEAD</span>
          <h2 className="section-title">BONNIE &amp; CLYDE OF VICE CITY</h2>
        </div>

        <div className="segmented-control" role="tablist" aria-label="Select Protagonist">
          {PROTAGONISTS.map((person) => (
            <button
              key={person.id}
              type="button"
              role="tab"
              aria-selected={person.id === activeId}
              className={`segment-btn ${person.id === activeId ? 'active' : ''}`}
              onClick={() => setActiveId(person.id)}
            >
              {person.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="dossier-grid">
        <div className="dossier-visual">
          <img
            src={duoDossierImg}
            alt="Lucia and Jason standing beside a classic muscle car at dusk"
            className="dossier-image"
          />
          <div className="dossier-visual-overlay">
            <span className="mono-tag">{active.codeName}</span>
            <span
              className="status-pill"
              style={{ borderColor: active.accentColor, color: active.accentColor }}
            >
              {active.status}
            </span>
          </div>
        </div>

        <div className="dossier-panel">
          <div className="dossier-meta">
            <span className="mono-tag" style={{ color: active.accentColor }}>
              {active.origin}
            </span>
            <h3 className="dossier-name">{active.name}</h3>
            <p className="dossier-alias">{active.alias}</p>
          </div>

          <blockquote className="dossier-quote">{active.quote}</blockquote>

          <p className="dossier-bio">{active.bio}</p>

          <div className="dossier-specialty">
            <span className="specialty-label">PRIMARY SPECIALTY</span>
            <span className="specialty-value">{active.specialty}</span>
          </div>

          <div className="stats-list">
            {active.stats.map((stat) => (
              <div key={stat.label} className="stat-row">
                <div className="stat-header">
                  <span>{stat.label}</span>
                  <span className="mono-val">{stat.value}/100</span>
                </div>
                <div className="stat-track">
                  <div
                    className="stat-fill"
                    style={{
                      width: `${stat.value}%`,
                      background: active.accentColor,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <ul className="dossier-highlights">
            {active.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
