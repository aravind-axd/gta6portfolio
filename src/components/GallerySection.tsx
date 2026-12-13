import { useState } from 'react';
import duoDossierImg from '../assets/duo-dossier.jpg';
import heroViceImg from '../assets/hero-vice.jpg';
import leonidaKeysImg from '../assets/leonida-keys.jpg';
import viceNightImg from '../assets/vice-night.jpg';

interface GalleryCapture {
  id: string;
  src: string;
  title: string;
  location: string;
  camera: string;
  caption: string;
}

const CAPTURES: GalleryCapture[] = [
  {
    id: 'ocean-drive',
    src: heroViceImg,
    title: 'Ocean Beach Golden Hour',
    location: 'VICE CITY // OCEAN DRIVE',
    camera: '35MM ANAMORPHIC • RAGE 9 RT',
    caption: 'Art Deco neon hotels ignite as sunset hits rain-slicked palms along Ocean Beach.',
  },
  {
    id: 'outlaw-motel',
    src: duoDossierImg,
    title: 'The Outlaw Pact',
    location: 'PORT GELLHORN // ROUTE 27',
    camera: '50MM CINEMA • VOLUMETRIC DUSK',
    caption: 'Lucia and Jason staging their next score outside a sun-faded Leonida motel.',
  },
  {
    id: 'keys-bridge',
    src: leonidaKeysImg,
    title: 'Seven-Mile Overpass',
    location: 'LEONIDA KEYS // ARCHIPELAGO',
    camera: '24MM AERIAL • FLUID PHYSICS',
    caption: 'Turquoise reefs, offshore yachts, and low-flying seaplanes across the southern Keys.',
  },
  {
    id: 'midnight-sprint',
    src: viceNightImg,
    title: 'Midnight Neon Drift',
    location: 'DOWNTOWN VICE // FINANCIAL',
    camera: '28MM TRACKING • MULTI-BOUNCE GI',
    caption: 'Ray-traced puddle reflections mirror downtown storefronts during a tropical squall.',
  },
];

export function GallerySection() {
  const [selected, setSelected] = useState<GalleryCapture | null>(null);

  return (
    <section id="gallery" className="section container">
      <div className="section-header">
        <div>
          <span className="section-eyebrow">IN-ENGINE CAPTURES // 4K HDR</span>
          <h2 className="section-title">MEDIA &amp; VISUAL PORTFOLIO</h2>
        </div>
        <p className="section-lead">
          Click any frame to inspect full-resolution lighting, atmosphere, and location telemetry.
        </p>
      </div>

      <div className="gallery-grid">
        {CAPTURES.map((item) => (
          <button
            key={item.id}
            type="button"
            className="gallery-card"
            onClick={() => setSelected(item)}
          >
            <img src={item.src} alt={item.title} className="gallery-img" />
            <div className="gallery-overlay">
              <span className="mono-tag">{item.location}</span>
              <h3 className="gallery-title">{item.title}</h3>
              <span className="gallery-cta">Inspect Capture →</span>
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div className="modal-card lightbox-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close capture preview"
            >
              ✕
            </button>
            <img src={selected.src} alt={selected.title} className="lightbox-img" />
            <div className="lightbox-info">
              <div className="lightbox-meta">
                <span className="mono-tag">{selected.location}</span>
                <span className="mono-tag">{selected.camera}</span>
              </div>
              <h3 className="lightbox-title">{selected.title}</h3>
              <p className="lightbox-caption">{selected.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
