import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useStudio } from '../context/StudioContext';

const GOALS = [
  { id: 'strength', label: '근력·체형 강화' },
  { id: 'conditioning', label: '체지방·심폐 엔진' },
  { id: 'mobility', label: '자세 교정·회복' },
];

const FREQUENCIES = [
  { id: 3, label: '주 3회' },
  { id: 4, label: '주 4회' },
  { id: 5, label: '주 5회' },
];

const LEVELS = [
  { id: 'starter', label: '입문 (6개월 미만)' },
  { id: 'intermediate', label: '중급 (1년 이상)' },
  { id: 'advanced', label: '숙련 (3년 이상)' },
];

function computePlan(goal, freq, level) {
  const presets = {
    strength: {
      title: 'SOLID Strength Blueprint',
      summary: '복합 다관절 리프팅과 VBT 속도 측정으로 근력과 근육 밀도를 체계적으로 끌어올립니다.',
      ratios: { strength: 62, conditioning: 20, recovery: 18 },
      zone: 'B1 Strength Lab 중심',
    },
    conditioning: {
      title: 'Hybrid Engine Protocol',
      summary: 'Zone 2 유산소 기반 위에 인터벌 대사 컨디셔닝과 근지구력을 균형 있게 배치합니다.',
      ratios: { strength: 30, conditioning: 52, recovery: 18 },
      zone: '1F Conditioning Arena 중심',
    },
    mobility: {
      title: 'Alignment & Longevity Plan',
      summary: '관절 가동성 확보와 코어 안정화, 자율신경 회복을 최우선으로 설계합니다.',
      ratios: { strength: 26, conditioning: 22, recovery: 52 },
      zone: '2F Mobility & 3F Recovery 중심',
    },
  };

  const base = presets[goal];
  const intensityBonus = level === 'advanced' ? 6 : level === 'starter' ? -6 : 0;
  const s = Math.min(78, Math.max(20, base.ratios.strength + (goal === 'strength' ? intensityBonus : 0)));
  const c = Math.min(72, Math.max(18, base.ratios.conditioning + (goal === 'conditioning' ? intensityBonus : 0)));
  const r = Math.max(14, 100 - s - c);

  const days = ['월', '화', '수', '목', '금', '토', '일'];
  const templates = {
    strength: ['하체 스트렝스', '상체 푸시/풀', '모빌리티·회복', '파워 리프팅', '존2 컨디셔닝'],
    conditioning: ['존2 엔진', '전신 스트렝스', '인터벌 에르그', '모빌리티·회복', '하이브리드 서킷'],
    mobility: ['리포머 코어', '기초 스트렝스', '척추·고관절', '콘트라스트 회복', '액티브 플로우'],
  };

  const activeIndices =
    freq === 3 ? [0, 2, 4] : freq === 4 ? [0, 1, 3, 5] : [0, 1, 2, 4, 5];

  let ptr = 0;
  const week = days.map((d, idx) => {
    if (activeIndices.includes(idx)) {
      const label = templates[goal][ptr % templates[goal].length];
      ptr += 1;
      return { day: d, label, rest: false };
    }
    return { day: d, label: '휴식 · 회복', rest: true };
  });

  return {
    ...base,
    ratios: { strength: s, conditioning: c, recovery: r },
    week,
  };
}

function ActivityRings({ strength, conditioning, recovery }) {
  const rings = [
    { r: 74, pct: strength, color: '#0071e3', track: 'rgba(0, 113, 227, 0.14)' },
    { r: 56, pct: conditioning, color: '#1d1d1f', track: 'rgba(29, 29, 31, 0.12)' },
    { r: 38, pct: recovery, color: '#34c759', track: 'rgba(52, 199, 89, 0.16)' },
  ];

  return (
    <svg width="176" height="176" viewBox="0 0 176 176" aria-label="트레이닝 밸런스 지표">
      {rings.map((ring) => {
        const circ = 2 * Math.PI * ring.r;
        const offset = circ * (1 - ring.pct / 100);
        return (
          <g key={ring.r} transform="rotate(-90 88 88)">
            <circle
              cx="88"
              cy="88"
              r={ring.r}
              fill="none"
              stroke={ring.track}
              strokeWidth="12"
            />
            <circle
              cx="88"
              cy="88"
              r={ring.r}
              fill="none"
              stroke={ring.color}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={offset}
              style={{ transition: 'stroke-dashoffset 480ms cubic-bezier(0.22, 1, 0.36, 1)' }}
            />
          </g>
        );
      })}
    </svg>
  );
}

export default function ProgramsPage() {
  const { openBookingModal } = useStudio();
  const [goal, setGoal] = useState('strength');
  const [freq, setFreq] = useState(4);
  const [level, setLevel] = useState('intermediate');

  const plan = useMemo(() => computePlan(goal, freq, level), [goal, freq, level]);

  return (
    <div>
      <section className="page-header page-header-fog">
        <div className="container">
          <p className="t-eyebrow">PROGRAM DIAGNOSTIC</p>
          <h1 className="t-hero">데이터로 설계하는 주간 루틴.</h1>
          <p className="t-body" style={{ color: 'var(--color-muted)', marginTop: 14, maxWidth: 640 }}>
            목표, 주간 빈도, 운동 경력을 선택하면 SOLID 코치진의 기준에 맞춘 스트렝스·컨디셔닝·회복
            비율과 7일 분할표를 즉시 제안합니다.
          </p>
        </div>
      </section>

      <section className="section-fog" style={{ paddingTop: 32 }}>
        <div className="container">
          <div className="program-grid">
            {/* Step Controls */}
            <div className="hig-card">
              <p className="t-eyebrow">STEP 1–3 · INTAKE</p>
              <h2 className="t-tile-strong" style={{ marginBottom: 24 }}>트레이닝 조건 선택</h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                <div>
                  <p className="field-label">1. 핵심 목표</p>
                  <div className="segmented-control">
                    {GOALS.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        className={`segmented-option ${goal === g.id ? 'active' : ''}`}
                        onClick={() => setGoal(g.id)}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="field-label">2. 주간 운동 빈도</p>
                  <div className="segmented-control">
                    {FREQUENCIES.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        className={`segmented-option ${freq === f.id ? 'active' : ''}`}
                        onClick={() => setFreq(f.id)}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="field-label">3. 현재 운동 경력</p>
                  <div className="segmented-control">
                    {LEVELS.map((l) => (
                      <button
                        key={l.id}
                        type="button"
                        className={`segmented-option ${level === l.id ? 'active' : ''}`}
                        onClick={() => setLevel(l.id)}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Result Card */}
            <div className="hig-card">
              <p className="t-eyebrow" style={{ color: 'var(--color-primary)' }}>RECOMMENDED BLUEPRINT</p>
              <h2 className="t-tile-strong">{plan.title}</h2>
              <p className="t-small" style={{ color: 'var(--color-muted)', marginTop: 8, marginBottom: 24 }}>
                {plan.summary}
              </p>

              <div className="rings-layout">
                <ActivityRings
                  strength={plan.ratios.strength}
                  conditioning={plan.ratios.conditioning}
                  recovery={plan.ratios.recovery}
                />

                <div className="ring-legend">
                  <div className="ring-row">
                    <span className="t-small">
                      <span className="ring-dot" style={{ backgroundColor: '#0071e3' }} />
                      Strength
                    </span>
                    <strong className="t-body">{plan.ratios.strength}%</strong>
                  </div>
                  <div className="ring-row">
                    <span className="t-small">
                      <span className="ring-dot" style={{ backgroundColor: '#1d1d1f' }} />
                      Conditioning
                    </span>
                    <strong className="t-body">{plan.ratios.conditioning}%</strong>
                  </div>
                  <div className="ring-row">
                    <span className="t-small">
                      <span className="ring-dot" style={{ backgroundColor: '#34c759' }} />
                      Mobility & Recovery
                    </span>
                    <strong className="t-body">{plan.ratios.recovery}%</strong>
                  </div>
                  <p className="t-caption" style={{ color: 'var(--color-muted)', marginTop: 4 }}>
                    권장 메인 존 · {plan.zone}
                  </p>
                </div>
              </div>

              <div className="routine-matrix">
                {plan.week.map((w) => (
                  <div key={w.day} className={`routine-day ${w.rest ? 'is-rest' : ''}`}>
                    <p className="t-caption" style={{ fontWeight: 600, marginBottom: 6 }}>{w.day}</p>
                    <p className="t-caption" style={{ color: 'var(--color-secondary)' }}>{w.label}</p>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 28 }}>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() =>
                    openBookingModal({
                      type: '3D 체형·VBT 정밀 측정',
                      note: `${plan.title} (주 ${freq}회) 맞춤 진단 결과 상담`,
                    })
                  }
                >
                  이 루틴으로 측정 예약
                </button>
                <Link to="/schedule" className="btn-outline">
                  관련 GX 시간표 보기
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
