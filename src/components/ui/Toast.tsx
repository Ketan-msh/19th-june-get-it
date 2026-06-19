'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import { useToastStore } from '@/stores/toastStore';

const icons = {
  success: <CheckCircle size={18} className="text-[#4CAF50]" />,
  error: <XCircle size={18} className="text-[#E53935]" />,
  info: <Info size={18} className="text-[#BF6FFF]" />,
};

export function ToastContainer() {
  const { toasts, removeToast } = useToastStore();

  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 100, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.95 }}
            className="pointer-events-auto bg-[#1A0B2E] border border-[#5C1F8A] rounded-xl px-4 py-3 flex items-center gap-3 min-w-[280px] shadow-xl"
          >
            {icons[toast.type]}
            <span className="text-sm text-[#F5F0FF] flex-1">{toast.message}</span>
            <button onClick={() => removeToast(toast.id)} className="text-[#A89BBE] hover:text-white transition-colors">
              <X size={14} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}