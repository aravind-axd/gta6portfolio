import { useState } from 'react';

interface NavbarProps {
  onOpenReserve: () => void;
}

export function Navbar({ onOpenReserve }: NavbarProps) {
  const [wantedLevel, setWantedLevel] = useState(2);

  const cycleWantedLevel = () => {
    setWantedLevel((prev) => (prev >= 5 ? 1 : prev + 1));
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#top" className="brand" aria-label="Grand Theft Auto VI Home">
          <span className="brand-badge">VI</span>
          <span className="brand-text">
            <span className="brand-title">GRAND THEFT AUTO</span>
            <span className="brand-sub">LEONIDA // PORTFOLIO</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          <a href="#protagonists">Protagonists</a>
          <a href="#leonida">Leonida Map</a>
          <a href="#showcase">Arsenal &amp; Tech</a>
          <a href="#gallery">Media</a>
          <a href="#editions">Editions</a>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="wanted-pill"
            onClick={cycleWantedLevel}
            title="Click to cycle Leonida Wanted Level"
            aria-label={`Wanted level ${wantedLevel} of 5. Click to cycle.`}
          >
            <span className="wanted-label">HEAT</span>
            <span className="wanted-stars" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={`star ${star <= wantedLevel ? 'active' : ''}`}
                >
                  ★
                </span>
              ))}
            </span>
          </button>

          <button type="button" className="btn-primary btn-sm" onClick={onOpenReserve}>
            Pre-Order
          </button>
        </div>
      </div>
    </header>
  );
}
