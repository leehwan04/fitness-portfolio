import React from 'react';
import { useStudio } from '../context/StudioContext';

export default function CoachModal() {
  const { selectedCoach, setSelectedCoach, openBookingModal } = useStudio();
  if (!selectedCoach) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={() => setSelectedCoach(null)}
    >
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <p className="t-eyebrow">{selectedCoach.role}</p>
            <h2 className="t-tile-strong">
              {selectedCoach.name} 코치 · {selectedCoach.experience}
            </h2>
          </div>
          <button
            type="button"
            className="modal-close"
            aria-label="닫기"
            onClick={() => setSelectedCoach(null)}
          >
            ×
          </button>
        </div>

        <div
          style={{
            borderRadius: 14,
            overflow: 'hidden',
            aspectRatio: '16 / 9',
            marginBottom: 20,
            backgroundColor: '#161617',
          }}
        >
          <img
            src={selectedCoach.photo}
            alt={selectedCoach.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        <p className="t-body" style={{ fontWeight: 500, marginBottom: 10 }}>
          “{selectedCoach.quote}”
        </p>
        <p className="t-small" style={{ color: 'var(--color-secondary)', lineHeight: '22px', marginBottom: 20 }}>
          {selectedCoach.bio}
        </p>

        <div className="hig-card-fog" style={{ padding: 18, marginBottom: 24 }}>
          <p className="t-caption" style={{ fontWeight: 600, marginBottom: 8 }}>주요 자격 및 이력</p>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14, color: 'var(--color-secondary)' }}>
            {selectedCoach.credentials.map((cred) => (
              <li key={cred} style={{ marginBottom: 4 }}>{cred}</li>
            ))}
          </ul>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button type="button" className="btn-outline" onClick={() => setSelectedCoach(null)}>
            닫기
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              const name = selectedCoach.name;
              setSelectedCoach(null);
              openBookingModal({
                type: '1:1 퍼스널 트레이닝 상담',
                note: `${name} 코치 지정 상담 요청`,
              });
            }}
          >
            1:1 상담 예약
          </button>
        </div>
      </div>
    </div>
  );
}
