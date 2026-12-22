import { CheckCircle2, Info, AlertTriangle, XCircle, X } from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useWorkspace();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((toast) => {
        const styles = {
          success: 'border-[#6bd5c3]/40 bg-[#10262a]/95 text-[#d8f4e8]',
          info: 'border-[#d8ad68]/40 bg-[#182235]/95 text-[#f0d39b]',
          warning: 'border-amber-400/40 bg-[#272116]/95 text-amber-200',
          error: 'border-rose-400/40 bg-[#2b151e]/95 text-rose-200',
        }[toast.type];

        const Icon = {
          success: CheckCircle2,
          info: Info,
          warning: AlertTriangle,
          error: XCircle,
        }[toast.type];

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-3 rounded-xl border px-4 py-3 text-xs shadow-2xl backdrop-blur-md animate-fade-up ${styles}`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span className="flex-1 leading-relaxed">{toast.message}</span>
            <button
              onClick={() => dismissToast(toast.id)}
              className="opacity-65 hover:opacity-100 transition-opacity"
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
