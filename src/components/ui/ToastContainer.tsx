import type { ToastMessage } from '../../types/wallet';

interface ToastContainerProps {
  toasts: ToastMessage[];
}

export function ToastContainer({ toasts }: ToastContainerProps) {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none max-w-sm w-full px-4 sm:px-0">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl border shadow-2xl text-xs sm:text-sm font-medium transition-all duration-300 ${
            toast.type === 'success'
              ? 'bg-emeraldDeep border-limeAuria text-white'
              : 'bg-emeraldCard border-white/20 text-white'
          }`}
        >
          <span className="w-6 h-6 rounded-full bg-limeAuria text-emeraldDeep font-bold flex items-center justify-center shrink-0 text-xs">
            ✓
          </span>
          <span className="flex-1">{toast.message}</span>
        </div>
      ))}
    </div>
  );
}