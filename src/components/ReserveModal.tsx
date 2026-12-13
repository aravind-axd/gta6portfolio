import { useState, type FormEvent } from 'react';
import { EDITIONS, type EditionTier } from '../data/gtaData';

interface ReserveModalProps {
  edition: EditionTier | null;
  onClose: () => void;
}

const PLATFORMS = ['PlayStation 5 Pro', 'Xbox Series X|S', 'PC (RAGE 9 Ultra)'];

export function ReserveModal({ edition, onClose }: ReserveModalProps) {
  const [selectedEditionId, setSelectedEditionId] = useState(
    edition?.id ?? EDITIONS[1].id,
  );
  const [platform, setPlatform] = useState(PLATFORMS[0]);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const activeEdition =
    EDITIONS.find((e) => e.id === selectedEditionId) ?? EDITIONS[1];

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Reserve Grand Theft Auto VI"
      onClick={onClose}
    >
      <div className="modal-card reserve-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close reservation modal"
        >
          ✕
        </button>

        {submitted ? (
          <div className="reserve-success">
            <span className="mono-tag">DISPATCH CONFIRMED // LEONIDA</span>
            <h3>You’re on the Vice City Priority List</h3>
            <p>
              Reservation logged for <strong>{activeEdition.name}</strong> on{' '}
              <strong>{platform}</strong>. Confirmation dispatch sent to{' '}
              <code>{email}</code>.
            </p>
            <button type="button" className="btn-primary" onClick={onClose}>
              Return to Portfolio
            </button>
          </div>
        ) : (
          <form className="reserve-form" onSubmit={handleSubmit}>
            <span className="mono-tag">PRIORITY RESERVATION // VI</span>
            <h3 className="reserve-title">Reserve Your Copy</h3>
            <p className="reserve-sub">
              Lock in your preferred edition and platform for launch notifications.
            </p>

            <label className="field-label">
              <span>EDITION</span>
              <select
                value={selectedEditionId}
                onChange={(e) => setSelectedEditionId(e.target.value)}
                className="field-input"
              >
                {EDITIONS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} — {item.price}
                  </option>
                ))}
              </select>
            </label>

            <label className="field-label">
              <span>PLATFORM</span>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="field-input"
              >
                {PLATFORMS.map((plat) => (
                  <option key={plat} value={plat}>
                    {plat}
                  </option>
                ))}
              </select>
            </label>

            <label className="field-label">
              <span>DISPATCH EMAIL</span>
              <input
                type="email"
                required
                placeholder="outlaw@vicecity.io"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="field-input"
              />
            </label>

            <button type="submit" className="btn-primary full-btn">
              Confirm Priority Alert — {activeEdition.price}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
