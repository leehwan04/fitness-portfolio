import React, { useState } from 'react';
import { useStudio } from '../context/StudioContext';

const DAYS = ['월', '화', '수', '목', '금', '토', '일'];
const CATEGORIES = ['전체', 'Strength', 'Conditioning', 'Mobility', 'Recovery'];

export default function SchedulePage() {
  const { schedule, openBookingModal } = useStudio();
  const [selectedDay, setSelectedDay] = useState('월');
  const [selectedCategory, setSelectedCategory] = useState('전체');

  const filtered = schedule.filter(
    (item) =>
      item.day === selectedDay &&
      (selectedCategory === '전체' || item.category === selectedCategory)
  );

  return (
    <div>
      <section className="page-header page-header-fog">
        <div className="container">
          <p className="t-eyebrow">WEEKLY GX SCHEDULE</p>
          <h1 className="t-hero">실시간 잔여석, 즉시 예약.</h1>
          <p className="t-body" style={{ color: 'var(--color-muted)', marginTop: 14, maxWidth: 640 }}>
            소수 정예(최대 12명) 클래스를 예약하면 잔여석이 즉시 차감되며, 예약 취소 시 실행 취소(Undo)로
            자리를 바로 복구할 수 있습니다.
          </p>
        </div>
      </section>

      <section className="section-fog" style={{ paddingTop: 32 }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 16,
            }}
          >
            <div className="day-strip" role="tablist" aria-label="요일 선택">
              {DAYS.map((day) => (
                <button
                  key={day}
                  type="button"
                  role="tab"
                  aria-selected={selectedDay === day}
                  className={`day-pill ${selectedDay === day ? 'active' : ''}`}
                  onClick={() => setSelectedDay(day)}
                >
                  {day}요일
                </button>
              ))}
            </div>

            <div className="segmented-control">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`segmented-option ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="schedule-list">
            {filtered.length === 0 ? (
              <div className="hig-card" style={{ textAlign: 'center', padding: 48 }}>
                <p className="t-body" style={{ color: 'var(--color-muted)' }}>
                  선택한 요일과 카테고리에 해당하는 클래스가 없습니다.
                </p>
              </div>
            ) : (
              filtered.map((cls) => {
                const isFull = cls.spots <= 0;
                const isLow = cls.spots > 0 && cls.spots <= 2;
                return (
                  <article key={cls.id} className="schedule-row">
                    <div>
                      <p className="t-tile-strong" style={{ fontSize: 22, lineHeight: '26px' }}>
                        {cls.time}
                      </p>
                      <p className="t-caption" style={{ color: 'var(--color-muted)', marginTop: 2 }}>
                        {cls.duration} · {cls.floor}
                      </p>
                    </div>

                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                        <span className="category-chip">{cls.category}</span>
                        <span className="t-caption" style={{ color: 'var(--color-muted)' }}>
                          {cls.coach} 코치
                        </span>
                      </div>
                      <h2 className="t-body" style={{ fontWeight: 600 }}>{cls.title}</h2>
                    </div>

                    <div>
                      <span className={`spots-pill ${isFull ? 'full' : isLow ? 'low' : ''}`}>
                        {isFull ? '정원 마감' : `잔여 ${cls.spots} / ${cls.total}석`}
                      </span>
                    </div>

                    <div style={{ justifySelf: 'end' }}>
                      {isFull ? (
                        <button
                          type="button"
                          className="btn-compact-outline"
                          onClick={() =>
                            openBookingModal({
                              type: `[대기 신청] ${cls.title}`,
                              time: cls.time,
                              note: `${cls.day}요일 ${cls.time} 클래스 대기 요청`,
                            })
                          }
                        >
                          대기 신청
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="btn-compact"
                          onClick={() =>
                            openBookingModal({
                              type: `[GX] ${cls.title} (${cls.day} ${cls.time})`,
                              time: cls.time,
                              classId: cls.id,
                              note: `${cls.coach} 코치 · ${cls.floor}`,
                            })
                          }
                        >
                          클래스 예약
                        </button>
                      )}
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
