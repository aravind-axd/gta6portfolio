import { useState } from 'react';
import leonidaKeysImg from '../assets/leonida-keys.jpg';
import { LEONIDA_DISTRICTS } from '../data/gtaData';

const RADAR_COORDS: Record<string, { x: number; y: number }> = {
  'mount-kalaga': { x: 48, y: 16 },
  ambrosia: { x: 42, y: 38 },
  'port-gellhorn': { x: 22, y: 46 },
  grassrivers: { x: 46, y: 60 },
  'vice-city': { x: 74, y: 58 },
  'leonida-keys': { x: 64, y: 84 },
};

export function LeonidaMapSection() {
  const [selectedId, setSelectedId] = useState(LEONIDA_DISTRICTS[0].id);
  const selected =
    LEONIDA_DISTRICTS.find((d) => d.id === selectedId) ?? LEONIDA_DISTRICTS[0];

  return (
    <section id="leonida" className="section container">
      <div className="section-header">
        <div>
          <span className="section-eyebrow">OPEN WORLD ATLAS // 6 REGIONS</span>
          <h2 className="section-title">EXPLORE THE STATE OF LEONIDA</h2>
        </div>
        <p className="section-lead">
          Select a territory on the tactical radar to inspect regional threat levels,
          climate conditions, and key landmarks.
        </p>
      </div>

      <div className="map-layout">
        <div className="radar-panel" aria-label="Interactive Leonida Territory Radar">
          <div className="radar-header">
            <span className="mono-tag">SAT-LINK // LEONIDA GRID</span>
            <span className="mono-tag">{selected.coordinates}</span>
          </div>

          <div className="radar-canvas">
            <svg viewBox="0 0 100 100" className="radar-svg" role="img" aria-label="Leonida regional nodes">
              <defs>
                <radialGradient id="radarGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(0, 229, 255, 0.16)" />
                  <stop offset="100%" stopColor="rgba(7, 6, 11, 0)" />
                </radialGradient>
              </defs>
              <circle cx="50" cy="50" r="46" fill="url(#radarGlow)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.4" />
              <circle cx="50" cy="50" r="32" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.35" strokeDasharray="1.5 1.5" />
              <circle cx="50" cy="50" r="18" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.35" />
              <line x1="4" y1="50" x2="96" y2="50" stroke="rgba(255,255,255,0.06)" strokeWidth="0.3" />
              <line x1="50" y1="4" x2="50" y2="96" stroke="rgba(255,255,255,0.06)" strokeWidth="0.3" />

              {/* Stylized Leonida peninsula coastline */}
              <path
                d="M 35 10 L 58 10 L 66 28 L 78 48 L 80 65 L 70 76 L 60 88 L 54 84 L 62 72 L 42 66 L 20 54 L 18 40 L 30 28 Z"
                fill="rgba(255, 46, 126, 0.08)"
                stroke="rgba(255, 46, 126, 0.45)"
                strokeWidth="0.6"
              />
            </svg>

            {LEONIDA_DISTRICTS.map((district) => {
              const pos = RADAR_COORDS[district.id];
              const isSelected = district.id === selectedId;
              return (
                <button
                  key={district.id}
                  type="button"
                  className={`radar-node ${isSelected ? 'active' : ''}`}
                  style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  onClick={() => setSelectedId(district.id)}
                >
                  <span className="node-dot" />
                  <span className="node-label">{district.name}</span>
                </button>
              );
            })}
          </div>

          <div className="district-pills">
            {LEONIDA_DISTRICTS.map((district) => (
              <button
                key={district.id}
                type="button"
                className={`district-pill ${district.id === selectedId ? 'active' : ''}`}
                onClick={() => setSelectedId(district.id)}
              >
                {district.name}
              </button>
            ))}
          </div>
        </div>

        <div className="district-briefing">
          <div className="briefing-media">
            <img
              src={leonidaKeysImg}
              alt="Aerial view of Leonida coastal islands and ocean highway bridge"
              className="briefing-img"
            />
            <div className="briefing-img-overlay">
              <span className="mono-tag">{selected.regionTag}</span>
              <span className={`threat-badge threat-${selected.threatLevel.toLowerCase()}`}>
                THREAT: {selected.threatLevel}
              </span>
            </div>
          </div>

          <div className="briefing-body">
            <div className="briefing-top">
              <div>
                <h3 className="briefing-title">{selected.name}</h3>
                <p className="briefing-climate">{selected.climate}</p>
              </div>
              <div className="activity-meter">
                <span className="activity-num">{selected.activityScore}</span>
                <span className="activity-lbl">HEAT INDEX</span>
              </div>
            </div>

            <p className="briefing-summary">{selected.summary}</p>

            <div className="landmarks-block">
              <span className="landmarks-label">KEY LANDMARKS &amp; POINTS OF INTEREST</span>
              <div className="landmarks-grid">
                {selected.landmarks.map((landmark) => (
                  <div key={landmark} className="landmark-chip">
                    <span className="chip-dot" />
                    <span>{landmark}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
