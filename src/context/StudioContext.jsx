import React, { createContext, useContext, useState, useRef, useCallback } from 'react';
import { MockStudioAPI } from '../api/mockStudioApi';

const StudioContext = createContext(null);

export function StudioProvider({ children }) {
  const [bookings, setBookings] = useState(() => MockStudioAPI.getInitialBookings());
  const [schedule, setSchedule] = useState(() => MockStudioAPI.getInitialSchedule());
  const [bookingModal, setBookingModal] = useState({ open: false, preset: null, editing: null });
  const [myBookingsOpen, setMyBookingsOpen] = useState(false);
  const [selectedCoach, setSelectedCoach] = useState(null);
  const [toast, setToast] = useState(null);
  const [busy, setBusy] = useState(false);

  const toastTimerRef = useRef(null);

  const showToast = useCallback((message, options = {}) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ message, undoAction: options.undoAction || null });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, options.duration || 4200);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(null);
  }, []);

  const openBookingModal = useCallback((preset = null) => {
    setBookingModal({ open: true, preset, editing: null });
  }, []);

  const openEditBooking = useCallback((booking) => {
    setMyBookingsOpen(false);
    setBookingModal({ open: true, preset: null, editing: booking });
  }, []);

  const closeBookingModal = useCallback(() => {
    setBookingModal({ open: false, preset: null, editing: null });
  }, []);

  const submitBooking = useCallback(
    async (formValues) => {
      setBusy(true);
      try {
        if (bookingModal.editing) {
          const updated = await MockStudioAPI.updateBooking(bookingModal.editing.id, formValues);
          setBookings((prev) => {
            const next = prev.map((b) => (b.id === updated.id ? { ...b, ...updated } : b));
            MockStudioAPI.persistState(next, schedule);
            return next;
          });
          closeBookingModal();
          showToast(`예약(${updated.id}) 일정이 수정되었습니다.`);
          return updated;
        }

        // Check GX class availability
        let nextSchedule = schedule;
        if (formValues.classId) {
          const targetClass = schedule.find((c) => c.id === formValues.classId);
          if (targetClass && targetClass.spots <= 0) {
            showToast('선택하신 클래스는 정원이 마감되었습니다.');
            return null;
          }
          nextSchedule = schedule.map((c) =>
            c.id === formValues.classId ? { ...c, spots: Math.max(0, c.spots - 1) } : c
          );
          setSchedule(nextSchedule);
        }

        const created = await MockStudioAPI.createBooking(formValues);
        setBookings((prev) => {
          const next = [created, ...prev];
          MockStudioAPI.persistState(next, nextSchedule);
          return next;
        });

        closeBookingModal();
        showToast(`예약 완료 · 예약 번호 ${created.id}`);
        return created;
      } finally {
        setBusy(false);
      }
    },
    [bookingModal.editing, schedule, closeBookingModal, showToast]
  );

  const cancelBooking = useCallback(
    async (booking) => {
      setBusy(true);
      try {
        await MockStudioAPI.cancelBooking(booking.id);

        let nextSchedule = schedule;
        if (booking.classId) {
          nextSchedule = schedule.map((c) =>
            c.id === booking.classId ? { ...c, spots: Math.min(c.total, c.spots + 1) } : c
          );
          setSchedule(nextSchedule);
        }

        setBookings((prev) => {
          const next = prev.filter((b) => b.id !== booking.id);
          MockStudioAPI.persistState(next, nextSchedule);
          return next;
        });

        showToast(`예약(${booking.id})이 취소되었습니다.`, {
          duration: 6000,
          undoAction: () => {
            setBookings((currentBookings) => {
              const restored = [booking, ...currentBookings];
              setSchedule((currentSchedule) => {
                const updatedSchedule = booking.classId
                  ? currentSchedule.map((c) =>
                      c.id === booking.classId ? { ...c, spots: Math.max(0, c.spots - 1) } : c
                    )
                  : currentSchedule;
                MockStudioAPI.persistState(restored, updatedSchedule);
                return updatedSchedule;
              });
              return restored;
            });
            showToast(`예약(${booking.id})이 복구되었습니다.`);
          },
        });
      } finally {
        setBusy(false);
      }
    },
    [schedule, showToast]
  );

  return (
    <StudioContext.Provider
      value={{
        bookings,
        schedule,
        busy,
        bookingModal,
        openBookingModal,
        openEditBooking,
        closeBookingModal,
        submitBooking,
        cancelBooking,
        myBookingsOpen,
        setMyBookingsOpen,
        selectedCoach,
        setSelectedCoach,
        toast,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </StudioContext.Provider>
  );
}

export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) throw new Error('useStudio must be used inside StudioProvider');
  return ctx;
}
