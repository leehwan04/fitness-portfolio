import React, { useState } from 'react';
import { SPACES } from '../data/studioData';
import { useStudio } from '../context/StudioContext';

export default function SpacesPage() {
  const { openBookingModal } = useStudio();
  const [activeId, setActiveId] = useState(SPACES[0].id);
  const [photoIdx, setPhotoIdx] = useState(0);

  const activeSpace = SPACES.find((s) => s.id === activeId) || SPACES[0];

  const handleSelectSpace = (id) => {
    setActiveId(id);
    setPhotoIdx(0);
  };

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <p className="t-eyebrow">SPACES · B1 TO 3F</p>
          <h1 className="t-hero">4개 층, 하나의 흐름.</h1>
          <p className="t-body" style={{ color: 'var(--color-muted)', marginTop: 14, maxWidth: 640 }}>
            중량 훈련부터 심폐 컨디셔닝, 모빌리티 정렬, 콘트라스트 리커버리까지 목적별 공간 환경을
            독립적으로 제어합니다.
          </p>
        </div>
      </section>

      <section className="section-light" style={{ paddingTop: 24 }}>
        <div className="container">
          {/* 53px Verified Product Gallery Tabs */}
          <div className="gallery-tabs" role="tablist" aria-label="층별 공간 선택">
            {SPACES.map((space) => (
              <button
                key={space.id}
                type="button"
                role="tab"
                aria-selected={activeSpace.id === space.id}
                className={`gallery-tab ${activeSpace.id === space.id ? 'selected' : ''}`}
                onClick={() => handleSelectSpace(space.id)}
              >
                <span style={{ color: 'var(--color-muted)', fontSize: 13 }}>{space.floor}</span>
                <span>{space.name}</span>
              </button>
            ))}
          </div>

          <div className="space-showcase">
            <div>
              <div className="space-main-photo">
                <img
                  src={activeSpace.images[photoIdx]}
                  alt={`${activeSpace.floor} ${activeSpace.name}`}
                />
              </div>
              <div className="thumb-strip">
                {activeSpace.images.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    className={`thumb-btn ${photoIdx === idx ? 'selected' : ''}`}
                    aria-label={`${activeSpace.name} 사진 ${idx + 1}`}
                    onClick={() => setPhotoIdx(idx)}
                  >
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="t-eyebrow">{activeSpace.floor} · {activeSpace.name}</p>
              <h2 className="t-section" style={{ fontSize: 32, lineHeight: '38px' }}>
                {activeSpace.tagline}
              </h2>
              <p className="t-body" style={{ color: 'var(--color-secondary)', marginTop: 14 }}>
                {activeSpace.description}
              </p>

              <div className="spec-grid">
                <div className="spec-cell">
                  <p className="t-caption" style={{ color: 'var(--color-muted)' }}>전용 면적</p>
                  <p className="t-body" style={{ fontWeight: 600, marginTop: 2 }}>{activeSpace.area}</p>
                </div>
                <div className="spec-cell">
                  <p className="t-caption" style={{ color: 'var(--color-muted)' }}>층고</p>
                  <p className="t-body" style={{ fontWeight: 600, marginTop: 2 }}>{activeSpace.ceiling}</p>
                </div>
                <div className="spec-cell">
                  <p className="t-caption" style={{ color: 'var(--color-muted)' }}>동시 정원</p>
                  <p className="t-body" style={{ fontWeight: 600, marginTop: 2 }}>{activeSpace.capacity}</p>
                </div>
                <div className="spec-cell">
                  <p className="t-caption" style={{ color: 'var(--color-muted)' }}>실내 공조</p>
                  <p className="t-body" style={{ fontWeight: 600, marginTop: 2 }}>{activeSpace.temp}</p>
                </div>
              </div>

              <p className="t-small" style={{ fontWeight: 600 }}>주요 장비 및 설비</p>
              <ul className="equipment-list">
                {activeSpace.equipment.map((eq) => (
                  <li key={eq.name}>
                    <span>{eq.name}</span>
                    <span style={{ color: 'var(--color-muted)', fontSize: 14 }}>{eq.count}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="btn-primary"
                onClick={() =>
                  openBookingModal({
                    type: '프라이빗 공간 투어 & 체험',
                    note: `${activeSpace.floor} ${activeSpace.name} 중점 투어 희망`,
                  })
                }
              >
                {activeSpace.floor} 프라이빗 투어 예약
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
