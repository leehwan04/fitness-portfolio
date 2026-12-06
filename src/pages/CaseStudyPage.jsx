import React from 'react';
import { Link } from 'react-router-dom';
import { CASE_STUDY_SWATCHES } from '../data/studioData';
import { useStudio } from '../context/StudioContext';

export default function CaseStudyPage() {
  const { showToast, openBookingModal } = useStudio();

  const copyHex = async (swatch) => {
    try {
      await navigator.clipboard.writeText(swatch.hex);
    } catch {
      // ignore
    }
    showToast(`${swatch.name} (${swatch.hex}) 복사됨`);
  };

  return (
    <div>
      <section className="page-header page-header-fog">
        <div className="container">
          <p className="t-eyebrow">NEPTUS LAB · DESIGN & ENGINEERING CASE STUDY</p>
          <h1 className="t-hero">SOLID Cheongdam</h1>
          <p className="t-body" style={{ color: 'var(--color-muted)', marginTop: 14, maxWidth: 720 }}>
            Apple 웹 디자인 시스템(apple.com 마케팅 · Store 커머스 · HIG 문서 크롬)의 검증된 토큰과
            절제된 정보 구조를 피트니스 도메인에 이식한 Neptus Lab 포트폴리오 프로젝트입니다.
          </p>
        </div>
      </section>

      <section className="section-fog" style={{ paddingTop: 28 }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {/* Brief & IA */}
          <div className="cs-two-col">
            <article className="hig-card">
              <p className="t-eyebrow">01 · PROJECT BRIEF</p>
              <h2 className="t-tile-strong" style={{ marginBottom: 12 }}>문제 정의 및 목표</h2>
              <p className="t-small" style={{ color: 'var(--color-secondary)', lineHeight: '22px' }}>
                기존 국내 피트니스 웹사이트는 단일 랜딩 페이지에 과도한 프로모션 배너와 비일관적 버튼을
                나열해 탐색 피로도가 높습니다. SOLID 프로젝트는 공간·프로그램·시간표·코치·멤버십을
                독립된 7개 라우트로 분리해 탐색 맥락을 유지하고, 예약 실수를 즉시 되돌릴 수 있는
                회복 가능한 UX를 구현했습니다.
              </p>
            </article>

            <article className="hig-card">
              <p className="t-eyebrow">02 · INFORMATION ARCHITECTURE</p>
              <h2 className="t-tile-strong" style={{ marginBottom: 12 }}>멀티 페이지 라우팅 구조</h2>
              <p className="t-small" style={{ color: 'var(--color-secondary)', lineHeight: '22px' }}>
                React Router 기반 실제 URL(`/spaces`, `/programs`, `/schedule`, `/coaches`,
                `/membership`, `/case-study`)과 Cloudflare Workers Static Assets SPA 폴백을 결합해
                새로고침·딥링크 공유·브라우저 히스토리가 네이티브 웹 앱처럼 동작합니다.
              </p>
            </article>
          </div>

          {/* Click-to-copy Color Swatches */}
          <article className="hig-card">
            <p className="t-eyebrow">03 · VERIFIED COLOR TOKENS (클릭하여 HEX 복사)</p>
            <h2 className="t-tile-strong" style={{ marginBottom: 18 }}>Apple Web Color System</h2>
            <div className="swatch-grid">
              {CASE_STUDY_SWATCHES.map((sw) => (
                <button
                  key={sw.token}
                  type="button"
                  className="swatch-card"
                  onClick={() => copyHex(sw)}
                >
                  <div
                    className="swatch-color"
                    style={{
                      backgroundColor: sw.hex,
                      borderBottom: sw.hex === '#ffffff' ? '1px solid #e8e8ed' : 'none',
                    }}
                  />
                  <div className="swatch-meta">
                    <p className="t-caption" style={{ fontWeight: 600, color: 'var(--color-foreground)' }}>
                      {sw.name}
                    </p>
                    <p className="t-caption" style={{ color: 'var(--color-muted)', marginTop: 2 }}>
                      {sw.hex}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </article>

          {/* Live Component & Typography Specimens */}
          <div className="cs-two-col">
            <article className="hig-card">
              <p className="t-eyebrow">04 · COMPONENT SPECIMEN</p>
              <h2 className="t-tile-strong" style={{ marginBottom: 16 }}>검증된 버튼 규격 (44px / 36px)</h2>
              <p className="t-small" style={{ color: 'var(--color-muted)', marginBottom: 20 }}>
                44px 대형 마케팅 필과 36px 컴팩트 타일 필을 임의로 통일하지 않고 용도별로 구분했습니다.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => openBookingModal({ type: '프라이빗 공간 투어 & 체험' })}
                >
                  44px Primary CTA
                </button>
                <Link to="/spaces" className="btn-outline">
                  44px Outline CTA
                </Link>
                <Link to="/schedule" className="btn-compact">
                  36px Compact CTA
                </Link>
              </div>
            </article>

            <article className="hig-card">
              <p className="t-eyebrow">05 · FRONTEND ARCHITECTURE</p>
              <h2 className="t-tile-strong" style={{ marginBottom: 16 }}>기술 스택 및 UX 엔지니어링</h2>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: 18,
                  fontSize: 14,
                  lineHeight: '24px',
                  color: 'var(--color-secondary)',
                }}
              >
                <li>Vite 6 + React 18 + React Router 6 모듈형 컴포넌트 구조</li>
                <li>Liquid Glass 3단 CSS Grid (`1fr auto 1fr`) 정중앙 헤더 정렬</li>
                <li>비동기 `MockStudioAPI` 및 `localStorage` + 메모리 폴백 상태 영속화</li>
                <li>실시간 GX 잔여석 차감 및 6초 실행 취소(Undo) 복원 트랜잭션</li>
                <li>Cloudflare Workers Static Assets (`wrangler.jsonc`) 원클릭 배포 대응</li>
              </ul>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
