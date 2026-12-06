import React from 'react';
import { useStudio } from '../context/StudioContext';

export default function MyBookingsModal() {
  const {
    bookings,
    myBookingsOpen,
    setMyBookingsOpen,
    openBookingModal,
    openEditBooking,
    cancelBooking,
    busy,
  } = useStudio();

  if (!myBookingsOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={() => setMyBookingsOpen(false)}
    >
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <p className="t-eyebrow">MY RESERVATIONS</p>
            <h2 className="t-tile-strong">내 예약 관리 ({bookings.length})</h2>
          </div>
          <button
            type="button"
            className="modal-close"
            aria-label="닫기"
            onClick={() => setMyBookingsOpen(false)}
          >
            ×
          </button>
        </div>

        {bookings.length === 0 ? (
          <div className="hig-card-fog" style={{ textAlign: 'center', padding: '36px 20px' }}>
            <p className="t-body" style={{ color: 'var(--color-muted)', marginBottom: 20 }}>
              아직 확정된 방문 또는 클래스 예약이 없습니다.
            </p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                setMyBookingsOpen(false);
                openBookingModal({ type: '프라이빗 공간 투어 & 체험' });
              }}
            >
              첫 체험 예약하기
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {bookings.map((b) => (
              <div key={b.id} className="hig-card-fog" style={{ padding: 20 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    marginBottom: 8,
                  }}
                >
                  <span className="t-caption" style={{ fontWeight: 600, color: 'var(--color-link)' }}>
                    {b.id}
                  </span>
                  <span className="t-caption" style={{ color: 'var(--color-muted)' }}>
                    {b.date} · {b.time}
                  </span>
                </div>

                <p className="t-body" style={{ fontWeight: 600, marginBottom: 4 }}>
                  {b.type}
                </p>
                <p className="t-small" style={{ color: 'var(--color-muted)', marginBottom: 14 }}>
                  {b.name} ({b.phone}){b.note ? ` · ${b.note}` : ''}
                </p>

                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    className="btn-compact-outline"
                    disabled={busy}
                    onClick={() => openEditBooking(b)}
                  >
                    일정 수정
                  </button>
                  <button
                    type="button"
                    className="btn-compact-outline"
                    style={{ borderColor: '#d70015', color: '#d70015' }}
                    disabled={busy}
                    onClick={() => cancelBooking(b)}
                  >
                    예약 취소
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
