import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useStudio } from '../context/StudioContext';

const NAV_ITEMS = [
  { to: '/spaces', label: '공간' },
  { to: '/programs', label: '프로그램' },
  { to: '/schedule', label: '시간표' },
  { to: '/coaches', label: '코치' },
  { to: '/membership', label: '멤버십' },
  { to: '/case-study', label: 'Case Study' },
];

export default function Header() {
  const { bookings, openBookingModal, setMyBookingsOpen } = useStudio();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isDarkRoute = location.pathname === '/';

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header className={`site-header ${isDarkRoute ? 'is-dark-route' : ''}`}>
        <div className="header-inner">
          <Link to="/" className="brand-mark" aria-label="SOLID 홈으로 이동">
            <span>SOLID</span>
            <span className="brand-sub">청담</span>
          </Link>

          <nav className="header-nav" aria-label="주요 메뉴">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="header-bookings-btn"
              onClick={() => setMyBookingsOpen(true)}
            >
              <span className="header-bookings-label">내 예약</span>
              <span className="booking-count-badge">{bookings.length}</span>
            </button>

            <button
              type="button"
              className="btn-compact"
              onClick={() => openBookingModal({ type: '프라이빗 공간 투어 & 체험' })}
            >
              체험 예약
            </button>

            <button
              type="button"
              className={`mobile-menu-toggle ${mobileOpen ? 'open' : ''}`}
              aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <span className="mobile-menu-bar" />
              <span className="mobile-menu-bar" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className={`mobile-drawer ${isDarkRoute ? 'is-dark' : ''}`}>
          <nav className="mobile-nav-list" aria-label="모바일 메뉴">
            <NavLink
              to="/"
              end
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
            >
              <span>홈</span>
              <span className="t-caption" style={{ color: 'var(--color-muted)' }}>00</span>
            </NavLink>
            {NAV_ITEMS.map((item, idx) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
              >
                <span>{item.label}</span>
                <span className="t-caption" style={{ color: 'var(--color-muted)' }}>
                  0{idx + 1}
                </span>
              </NavLink>
            ))}
          </nav>

          <div style={{ display: 'flex', gap: 10 }}>
            <button
              type="button"
              className="btn-primary"
              style={{ flex: 1 }}
              onClick={() => {
                setMobileOpen(false);
                openBookingModal({ type: '프라이빗 공간 투어 & 체험' });
              }}
            >
              체험 예약하기
            </button>
            <button
              type="button"
              className={`btn-outline ${isDarkRoute ? 'btn-outline-dark' : ''}`}
              onClick={() => {
                setMobileOpen(false);
                setMyBookingsOpen(true);
              }}
            >
              내 예약 ({bookings.length})
            </button>
          </div>
        </div>
      )}
    </>
  );
}
