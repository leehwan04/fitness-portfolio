import React from 'react';
import { COACHES } from '../data/studioData';
import { useStudio } from '../context/StudioContext';

export default function CoachesPage() {
  const { setSelectedCoach, openBookingModal } = useStudio();

  return (
    <div>
      <section className="page-header page-header-fog">
        <div className="container">
          <p className="t-eyebrow">PERFORMANCE SPECIALISTS</p>
          <h1 className="t-hero">분야별 디렉터 코치진.</h1>
          <p className="t-body" style={{ color: 'var(--color-muted)', marginTop: 14, maxWidth: 640 }}>
            스트렝스, 물리치료 기반 모빌리티, 심폐 컨디셔닝, 자율신경 회복까지 각 분야의 검증된
            전문가가 하나의 팀으로 회원의 기록을 관리합니다.
          </p>
        </div>
      </section>

      <section className="section-fog" style={{ paddingTop: 32 }}>
        <div className="container">
          <div className="coaches-grid">
            {COACHES.map((coach) => (
              <article key={coach.id} className="coach-card">
                <div className="coach-photo">
                  <img src={coach.photo} alt={`${coach.name} 코치`} />
                </div>
                <div className="coach-body">
                  <div>
                    <p className="t-caption" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                      {coach.role}
                    </p>
                    <h2 className="t-tile-strong" style={{ fontSize: 24, marginTop: 4 }}>
                      {coach.name}
                    </h2>
                    <p className="t-small" style={{ color: 'var(--color-muted)', marginTop: 4 }}>
                      {coach.specialty} · {coach.experience}
                    </p>
                    <p className="t-small" style={{ color: 'var(--color-secondary)', marginTop: 14 }}>
                      “{coach.quote}”
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn-compact"
                      onClick={() => setSelectedCoach(coach)}
                    >
                      프로필 보기
                    </button>
                    <button
                      type="button"
                      className="btn-compact-outline"
                      onClick={() =>
                        openBookingModal({
                          type: '1:1 퍼스널 트레이닝 상담',
                          note: `${coach.name} 코치 지정 상담 요청`,
                        })
                      }
                    >
                      1:1 상담
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
