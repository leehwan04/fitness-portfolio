import React from 'react';
import { Link } from 'react-router-dom';
import { STUDIO_INFO } from '../data/studioData';
import { useStudio } from '../context/StudioContext';

export default function Footer() {
  const { showToast, openBookingModal } = useStudio();

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_INFO.address);
    } catch {
      // Clipboard fallback ignored cleanly
    }
    showToast('청담 플래그십 주소가 복사되었습니다.');
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 18,
                fontWeight: 600,
                color: 'var(--color-foreground)',
                margin: '0 0 10px',
              }}
            >
              {STUDIO_INFO.brand} · {STUDIO_INFO.branch}
            </p>
            <p className="t-caption" style={{ marginBottom: 8 }}>
              {STUDIO_INFO.address}
            </p>
            <p className="t-caption" style={{ marginBottom: 12 }}>
              {STUDIO_INFO.hours}
            </p>
            <button
              type="button"
              className="link-action"
              style={{ fontSize: 13 }}
              onClick={handleCopyAddress}
            >
              주소 복사하기
            </button>
          </div>

          <div>
            <h3 className="footer-title">탐색</h3>
            <ul className="footer-links">
              <li><Link to="/spaces">공간 안내 (B1–3F)</Link></li>
              <li><Link to="/programs">맞춤 프로그램 진단</Link></li>
              <li><Link to="/schedule">주간 GX 시간표</Link></li>
              <li><Link to="/coaches">코치진 소개</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-title">멤버십 & 예약</h3>
            <ul className="footer-links">
              <li><Link to="/membership">멤버십 플랜 비교</Link></li>
              <li>
                <button
                  type="button"
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', cursor: 'pointer', fontSize: 12 }}
                  onClick={() => openBookingModal({ type: '프라이빗 공간 투어 & 체험' })}
                >
                  1:1 체험 및 투어 예약
                </button>
              </li>
              <li><Link to="/case-study">Neptus Lab Case Study</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-title">컨시어지</h3>
            <ul className="footer-links">
              <li>{STUDIO_INFO.phone}</li>
              <li>{STUDIO_INFO.email}</li>
              <li>Instagram {STUDIO_INFO.instagram}</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>Copyright © 2026 SOLID Cheongdam. All rights reserved.</span>
          <span>{STUDIO_INFO.credit}</span>
        </div>
      </div>
    </footer>
  );
}
