import React, { useState } from 'react';
import { MEMBERSHIPS, COMPARISON_ROWS, FAQS } from '../data/studioData';
import { useStudio } from '../context/StudioContext';

function formatKRW(amount) {
  return `${amount.toLocaleString('ko-KR')}원`;
}

export default function MembershipPage() {
  const { openBookingModal } = useStudio();
  const [billing, setBilling] = useState('annual');
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div>
      <section className="page-header page-header-fog">
        <div className="container">
          <p className="t-eyebrow">MEMBERSHIP</p>
          <h1 className="t-hero">투명한 기준, 세 가지 플랜.</h1>
          <p className="t-body" style={{ color: 'var(--color-muted)', marginTop: 14, maxWidth: 640 }}>
            숨겨진 등록비나 복잡한 옵션 없이 필요한 공간과 코칭 수준에 맞춰 선택할 수 있습니다.
            연간 약정 시 15% 우대와 연 60일 무료 홀딩이 제공됩니다.
          </p>

          <div style={{ marginTop: 28 }}>
            <div className="segmented-control">
              <button
                type="button"
                className={`segmented-option ${billing === 'monthly' ? 'active' : ''}`}
                onClick={() => setBilling('monthly')}
              >
                월간 결제
              </button>
              <button
                type="button"
                className={`segmented-option ${billing === 'annual' ? 'active' : ''}`}
                onClick={() => setBilling('annual')}
              >
                연간 약정 (-15%)
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-fog" style={{ paddingTop: 16 }}>
        <div className="container">
          <div className="pricing-grid" style={{ marginTop: 0 }}>
            {MEMBERSHIPS.map((tier) => {
              const price = billing === 'annual' ? Math.round(tier.monthly * 0.85) : tier.monthly;
              return (
                <article key={tier.id} className={`pricing-card ${tier.featured ? 'featured' : ''}`}>
                  <div>
                    <p
                      className="t-eyebrow"
                      style={{ color: tier.featured ? 'var(--color-link-dark)' : 'var(--color-muted)' }}
                    >
                      {tier.featured ? 'MOST POPULAR' : 'MEMBERSHIP TIER'}
                    </p>
                    <h2 className="t-tile-strong">{tier.name}</h2>
                    <p
                      className="t-small"
                      style={{
                        color: tier.featured ? '#a1a1a6' : 'var(--color-muted)',
                        marginTop: 8,
                        minHeight: 36,
                      }}
                    >
                      {tier.subtitle}
                    </p>

                    <p className="price-figure">
                      {formatKRW(price)}
                      <span
                        className="t-small"
                        style={{
                          fontWeight: 400,
                          color: tier.featured ? '#a1a1a6' : 'var(--color-muted)',
                          marginLeft: 4,
                        }}
                      >
                        / 월
                      </span>
                    </p>
                    <p
                      className="t-caption"
                      style={{ color: tier.featured ? '#86868b' : 'var(--color-muted)' }}
                    >
                      {billing === 'annual'
                        ? `월간 대비 월 ${formatKRW(tier.monthly - price)} 절감 · VAT 포함`
                        : '약정 없음 · 언제든 해지 가능 · VAT 포함'}
                    </p>

                    <ul className="benefit-list">
                      {tier.benefits.map((b) => (
                        <li key={b}>✓ {b}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    className={tier.featured ? 'btn-primary' : 'btn-outline'}
                    style={{ width: '100%' }}
                    onClick={() =>
                      openBookingModal({
                        type: `${tier.name} 멤버십 상담`,
                        note: `${billing === 'annual' ? '연간(-15%)' : '월간'} 플랜 문의`,
                      })
                    }
                  >
                    {tier.cta}
                  </button>
                </article>
              );
            })}
          </div>

          {/* Comparison Table */}
          <div style={{ marginTop: 72 }}>
            <h2 className="t-section" style={{ marginBottom: 24 }}>플랜별 혜택 비교</h2>
            <div className="compare-table-wrap">
              <table className="compare-table">
                <thead>
                  <tr>
                    <th>항목</th>
                    <th>Core</th>
                    <th>All-Access</th>
                    <th>Private Black</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature}>
                      <td style={{ fontWeight: 500 }}>{row.feature}</td>
                      <td>{row.core}</td>
                      <td style={{ fontWeight: 600, color: 'var(--color-link)' }}>{row.allAccess}</td>
                      <td>{row.black}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* FAQ */}
          <div style={{ marginTop: 72 }}>
            <h2 className="t-section" style={{ marginBottom: 24 }}>자주 묻는 질문</h2>
            <div className="faq-list">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="faq-item">
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <span style={{ color: 'var(--color-muted)', fontSize: 20 }}>
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && <div className="faq-answer">{item.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
