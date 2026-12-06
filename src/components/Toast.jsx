import React from 'react';
import { useStudio } from '../context/StudioContext';

export default function Toast() {
  const { toast, dismissToast } = useStudio();
  if (!toast) return null;

  return (
    <div className="toast-bar" role="status" aria-live="polite">
      <span>{toast.message}</span>
      {toast.undoAction && (
        <button
          type="button"
          className="toast-undo-btn"
          onClick={() => {
            const fn = toast.undoAction;
            dismissToast();
            fn();
          }}
        >
          실행 취소
        </button>
      )}
    </div>
  );
}
