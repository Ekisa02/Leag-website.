import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';
import { useNotificationStore } from '@/store/notification.store';
import type { Notification } from '@/types';

const icons: Record<Notification['type'], React.ReactNode> = {
  success: <CheckCircle size={18} />,
  error: <AlertCircle size={18} />,
  warning: <AlertTriangle size={18} />,
  info: <Info size={18} />,
};

const styles: Record<Notification['type'], string> = {
  success: 'border-l-[var(--color-success)] bg-green-50 text-[var(--color-success)]',
  error: 'border-l-[var(--color-danger)] bg-red-50 text-[var(--color-danger)]',
  warning: 'border-l-[var(--color-warning)] bg-amber-50 text-[var(--color-warning)]',
  info: 'border-l-[var(--color-sky)] bg-blue-50 text-[var(--color-sky)]',
};

export const ToastContainer: React.FC = () => {
  const { notifications, removeNotification } = useNotificationStore();

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {notifications.map((n) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 60, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className={`
              pointer-events-auto flex items-start gap-3 p-4 rounded-[var(--radius-md)]
              border-l-4 shadow-[var(--shadow-card)] bg-white
              ${styles[n.type]}
            `}
          >
            <span className="mt-0.5 shrink-0">{icons[n.type]}</span>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm text-[var(--color-text-primary)]">{n.title}</p>
              <p className="text-xs text-[var(--color-text-secondary)] mt-0.5 leading-relaxed">{n.message}</p>
            </div>
            <button
              onClick={() => removeNotification(n.id)}
              className="shrink-0 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
            >
              <X size={14} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
