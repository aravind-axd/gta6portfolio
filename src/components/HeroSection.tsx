import heroViceImg from '../assets/hero-vice.jpg';

interface HeroSectionProps {
  onOpenReserve: () => void;
}

export function HeroSection({ onOpenReserve }: HeroSectionProps) {
  return (
    <section id="top" className="hero-section">
      <div className="hero-media">
        <img
          src={heroViceImg}
          alt="Vice City oceanfront boulevard at sunset with palm silhouettes and sports car"
          className="hero-image"
        />
        <div className="hero-overlay" />
      </div>

      <div className="hero-content container">
        <div className="hero-eyebrow">
          <span className="pulse-dot" />
          <span>STATE OF LEONIDA // OFFICIAL CONCEPT SHOWCASE</span>
        </div>

        <h1 className="hero-title">
          GRAND THEFT AUTO <span className="hero-vi">VI</span>
        </h1>

        <p className="hero-subtitle">
          Welcome to Leonida—home to the neon-soaked streets of Vice City and beyond.
          Experience the biggest, most immersive evolution of the Grand Theft Auto series,
          powered by next-generation RAGE 9 architecture.
        </p>

        <div className="hero-cta-group">
          <a href="#leonida" className="btn-primary">
            Explore Leonida
          </a>
          <button type="button" className="btn-secondary" onClick={onOpenReserve}>
            Reserve Edition
          </button>
        </div>

        <div className="hero-metrics">
          <div className="metric-card">
            <span className="metric-value">2.5×</span>
            <span className="metric-label">WORLD SCALE VS. LOS SANTOS</span>
          </div>
          <div className="metric-card">
            <span className="metric-value">06</span>
            <span className="metric-label">DISTINCT LEONIDA REGIONS</span>
          </div>
          <div className="metric-card">
            <span className="metric-value">RAGE 9</span>
            <span className="metric-label">RAY-TRACED GLOBAL ILLUMINATION</span>
          </div>
          <div className="metric-card">
            <span className="metric-value">DUO</span>
            <span className="metric-label">LUCIA &amp; JASON CO-OP HEISTS</span>
          </div>
        </div>
      </div>
    </section>
  );
}
