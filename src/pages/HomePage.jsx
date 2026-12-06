import React from 'react';
import { Link } from 'react-router-dom';
import { TELEMETRY_SNAPSHOT } from '../data/studioData';
import { useStudio } from '../context/StudioContext';

export default function HomePage() {
  const { openBookingModal } = useStudio();

  return (
    <div>
      {/* Dark Canvas Hero */}
      <section className="hero-section">
        <div className="hero-copy">
          <p className="t-eyebrow t-eyebrow-dark">SOLID CHEONGDAM FLAGSHIP</p>
          <h1 className="t-hero">몸의 기준을 다시 세우다.</h1>
          <p className="hero-sub">
            감에 의존하는 훈련은 끝났습니다. B1 스트렝스 랩부터 3F 리커버리 라운지까지,
            측정과 회복이 하나로 연결된 퍼포먼스 스튜디오.
          </p>
          <div className="hero-cta-row">
            <button
              type="button"
              className="btn-primary"
              onClick={() => openBookingModal({ type: '프라이빗 공간 투어 & 체험' })}
            >
              체험 예약하기
            </button>
            <Link to="/spaces" className="btn-outline btn-outline-dark">
              공간 둘러보기
            </Link>
          </div>
        </div>

        <div className="hero-visual-wrap">
          <div className="hero-image-frame">
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1800&q=85"
              alt="SOLID 청담 플래그십 스트렝스 랩"
            />
            <div className="hero-image-overlay">
              <div>
                <p className="t-caption" style={{ color: 'rgba(255,255,255,0.72)' }}>
                  B1–3F · 1,380 ㎡ INTEGRATED PERFORMANCE CLUB
                </p>
                <p className="t-tile" style={{ color: '#ffffff', marginTop: 4 }}>
                  정밀한 자극, 완전한 회복.
                </p>
              </div>
              <Link to="/programs" className="link-action link-action-dark">
                맞춤 루틴 진단하기 ›
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Live Telemetry Bar */}
      <section className="telemetry-bar" aria-label="실시간 스튜디오 환경">
        <div className="telemetry-grid">
          {TELEMETRY_SNAPSHOT.map((item) => (
            <div key={item.label} className="telemetry-item">
              <span className="telemetry-label">
                {item.live && <span className="live-dot" />}
                {item.label}
              </span>
              <span className="telemetry-value">{item.value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 2x2 Apple Marketing Tile Grid */}
      <section className="promo-grid" aria-label="핵심 서비스 하이라이트">
        <article className="promo-tile promo-tile-light">
          <div className="promo-tile-head">
            <p className="t-eyebrow">4 FLOORS ARCHITECTURE</p>
            <h2 className="t-tile-strong">층마다 명확한 목적.</h2>
            <p className="t-body promo-tile-sub">
              스트렝스, 컨디셔닝, 모빌리티, 리커버리를 독립된 층으로 분리해 동선 간섭을 없앴습니다.
            </p>
            <div className="promo-tile-actions">
              <Link to="/spaces" className="btn-compact">공간 보기</Link>
              <Link to="/schedule" className="link-action" style={{ fontSize: 15 }}>시간표 확인 ›</Link>
            </div>
          </div>
          <div className="promo-tile-media">
            <img
              src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1200&q=85"
              alt="SOLID 1F Conditioning Arena"
            />
          </div>
        </article>

        <article className="promo-tile promo-tile-dark">
          <div className="promo-tile-head">
            <p className="t-eyebrow t-eyebrow-dark">PERSONALIZED INTAKE</p>
            <h2 className="t-tile-strong">30초 맞춤 루틴 설계.</h2>
            <p className="t-body promo-tile-sub">
              목표와 주간 빈도를 선택하면 스트렝스·컨디셔닝·회복 비율을 즉시 계산해 드립니다.
            </p>
            <div className="promo-tile-actions">
              <Link to="/programs" className="btn-compact">진단 시작</Link>
              <Link to="/coaches" className="link-action link-action-dark" style={{ fontSize: 15 }}>
                코치진 보기 ›
              </Link>
            </div>
          </div>
          <div className="promo-tile-media">
            <img
              src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=85"
              alt="맞춤 프로그램 트레이닝"
            />
          </div>
        </article>

        <article className="promo-tile promo-tile-dark">
          <div className="promo-tile-head">
            <p className="t-eyebrow t-eyebrow-dark">3F RECOVERY LOUNGE</p>
            <h2 className="t-tile-strong">훈련은 회복으로 완성된다.</h2>
            <p className="t-body promo-tile-sub">
              9°C 콜드 플런지와 핀란드식 건식 사우나, 공기압 리커버리로 다음 세션을 준비하세요.
            </p>
            <div className="promo-tile-actions">
              <Link to="/spaces" className="btn-compact">리커버리 보기</Link>
              <Link to="/membership" className="link-action link-action-dark" style={{ fontSize: 15 }}>
                멤버십 안내 ›
              </Link>
            </div>
          </div>
          <div className="promo-tile-media">
            <img
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85"
              alt="3F Recovery Lounge"
            />
          </div>
        </article>

        <article className="promo-tile promo-tile-light">
          <div className="promo-tile-head">
            <p className="t-eyebrow">SMALL GROUP GX</p>
            <h2 className="t-tile-strong">최대 12명, 실시간 잔여석.</h2>
            <p className="t-body promo-tile-sub">
              요일별 클래스를 즉시 예약하고, 일정 변경이나 취소 복구까지 한 번에 관리할 수 있습니다.
            </p>
            <div className="promo-tile-actions">
              <Link to="/schedule" className="btn-compact">클래스 예약</Link>
              <Link to="/membership" className="link-action" style={{ fontSize: 15 }}>플랜 비교 ›</Link>
            </div>
          </div>
          <div className="promo-tile-media">
            <img
              src="https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=85"
              alt="2F Mobility & Pilates Studio"
            />
          </div>
        </article>
      </section>

      {/* Neptus Lab Portfolio Showcase Strip */}
      <section className="section-fog">
        <div className="container">
          <div
            className="hig-card"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 24,
              padding: 36,
            }}
          >
            <div style={{ maxWidth: 640 }}>
              <p className="t-eyebrow">NEPTUS LAB PORTFOLIO SHOWCASE</p>
              <h2 className="t-section" style={{ marginBottom: 10 }}>
                Apple 웹 디자인 시스템으로 재설계한 피트니스 경험.
              </h2>
              <p className="t-body" style={{ color: 'var(--color-muted)' }}>
                검증된 컬러 토큰, 44px/36px 필 버튼, 53px 스토어 갤러리 탭, 7페이지 IA 아키텍처와
                복원 가능한 예약 UX 설계 과정을 Case Study 페이지에 정리했습니다.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/case-study" className="btn-primary">
                Case Study 보기
              </Link>
              <Link to="/membership" className="btn-outline">
                멤버십 보기
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
