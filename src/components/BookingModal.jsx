import React, { useState, useEffect } from 'react';
import { useStudio } from '../context/StudioContext';

const PROGRAM_OPTIONS = [
  '프라이빗 공간 투어 & 체험',
  '1:1 퍼스널 트레이닝 상담',
  '3D 체형·VBT 정밀 측정',
  'GX 클래스 체험',
  'Private Black 멤버십 상담',
];

const TIME_SLOTS = ['07:00', '09:30', '12:10', '15:00', '18:30', '20:00'];

export default function BookingModal() {
  const { bookingModal, closeBookingModal, submitBooking, busy } = useStudio();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [type, setType] = useState(PROGRAM_OPTIONS[0]);
  const [date, setDate] = useState('2026-12-10');
  const [time, setTime] = useState('18:30');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!bookingModal.open) return;
    if (bookingModal.editing) {
      const b = bookingModal.editing;
      setName(b.name || '');
      setPhone(b.phone || '');
      setType(b.type || PROGRAM_OPTIONS[0]);
      setDate(b.date || '2026-12-10');
      setTime(b.time || '18:30');
      setNote(b.note || '');
    } else if (bookingModal.preset) {
      const p = bookingModal.preset;
      setName('');
      setPhone('');
      setType(p.type || PROGRAM_OPTIONS[0]);
      setDate(p.date || '2026-12-10');
      setTime(p.time || '18:30');
      setNote(p.note || '');
    } else {
      setName('');
      setPhone('');
      setType(PROGRAM_OPTIONS[0]);
      setDate('2026-12-10');
      setTime('18:30');
      setNote('');
    }
  }, [bookingModal]);

  if (!bookingModal.open) return null;

  const isEditing = Boolean(bookingModal.editing);
  const presetClassId = bookingModal.preset?.classId || bookingModal.editing?.classId || null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    await submitBooking({
      name: name.trim(),
      phone: phone.trim(),
      type,
      date,
      time,
      note: note.trim(),
      classId: presetClassId,
    });
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={closeBookingModal}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <p className="t-eyebrow">{isEditing ? 'RESCHEDULE' : 'CONCIERGE BOOKING'}</p>
            <h2 className="t-tile-strong">
              {isEditing ? `예약 일정 수정 (${bookingModal.editing.id})` : 'SOLID 방문 · 클래스 예약'}
            </h2>
          </div>
          <button type="button" className="modal-close" aria-label="닫기" onClick={closeBookingModal}>
            ×
          </button>
        </div>

        <form className="form-stack" onSubmit={handleSubmit}>
          <div>
            <label className="field-label" htmlFor="bk-type">예약 항목</label>
            <select
              id="bk-type"
              className="field-input"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              {!PROGRAM_OPTIONS.includes(type) && <option value={type}>{type}</option>}
              {PROGRAM_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div className="form-row-2">
            <div>
              <label className="field-label" htmlFor="bk-date">희망 날짜</label>
              <input
                id="bk-date"
                type="date"
                className="field-input"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="field-label" htmlFor="bk-time">희망 시간</label>
              <select
                id="bk-time"
                className="field-input"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              >
                {!TIME_SLOTS.includes(time) && <option value={time}>{time}</option>}
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>{slot}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row-2">
            <div>
              <label className="field-label" htmlFor="bk-name">성함</label>
              <input
                id="bk-name"
                type="text"
                className="field-input"
                placeholder="홍길동"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="field-label" htmlFor="bk-phone">연락처</label>
              <input
                id="bk-phone"
                type="tel"
                className="field-input"
                placeholder="010-0000-0000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label className="field-label" htmlFor="bk-note">요청 사항 (선택)</label>
            <input
              id="bk-note"
              type="text"
              className="field-input"
              placeholder="관심 목표, 발렛 필요 여부 등을 남겨주세요"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 8 }}>
            <button type="button" className="btn-outline" onClick={closeBookingModal}>
              취소
            </button>
            <button type="submit" className="btn-primary" disabled={busy}>
              {busy ? '처리 중...' : isEditing ? '변경 내용 저장' : '예약 확정'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
