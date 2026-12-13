import { EDITIONS, type EditionTier } from '../data/gtaData';

interface EditionsSectionProps {
  onSelectEdition: (edition: EditionTier) => void;
}

export function EditionsSection({ onSelectEdition }: EditionsSectionProps) {
  return (
    <section id="editions" className="section container">
      <div className="section-header">
        <div>
          <span className="section-eyebrow">LAUNCH LINEUP // PS5 PRO • XBOX SERIES X|S • PC</span>
          <h2 className="section-title">CHOOSE YOUR EDITION</h2>
        </div>
        <p className="section-lead">
          Select an edition to configure your platform and receive instant launch-day dispatch alerts.
        </p>
      </div>

      <div className="editions-grid">
        {EDITIONS.map((tier) => (
          <article
            key={tier.id}
            className={`edition-card ${tier.featured ? 'featured' : ''}`}
          >
            {tier.badge && <span className="edition-badge">{tier.badge}</span>}
            <div className="edition-head">
              <h3 className="edition-name">{tier.name}</h3>
              <p className="edition-sub">{tier.subtitle}</p>
              <div className="edition-price">{tier.price}</div>
            </div>

            <ul className="edition-features">
              {tier.features.map((feat) => (
                <li key={feat}>{feat}</li>
              ))}
            </ul>

            <button
              type="button"
              className={tier.featured ? 'btn-primary full-btn' : 'btn-secondary full-btn'}
              onClick={() => onSelectEdition(tier)}
            >
              Select {tier.name}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
