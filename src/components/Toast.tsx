import React from 'react';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-5 bottom-5 z-[90] flex w-[calc(100vw-2.5rem)] max-w-sm flex-col gap-2.5"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-start justify-between gap-4 border border-[#C9AD91]/30 bg-[#241713] px-5 py-4 text-[#F8F4ED] shadow-[0_18px_40px_rgba(36,23,19,0.28)] transition-all duration-300"
        >
          <div className="min-w-0">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#E5D4C0]">
              {toast.title}
            </p>
            {toast.subtitle && (
              <p className="mt-1 text-xs leading-relaxed text-[#F8F4ED]/80">
                {toast.subtitle}
              </p>
            )}
            {toast.actionLabel && toast.onAction && (
              <button
                type="button"
                onClick={() => {
                  toast.onAction?.();
                  dismissToast(toast.id);
                }}
                className="mt-2.5 inline-block border-b border-[#C9AD91] pb-0.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[#C9AD91] transition-colors hover:text-[#F8F4ED]"
              >
                {toast.actionLabel}
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-[#C9AD91]/70 transition-colors hover:text-[#F8F4ED]"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>
      ))}
    </div>
  );
};
