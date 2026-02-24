"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";

interface ToastProps {
  message: string;
  visible: boolean;
  onDismiss: () => void;
  duration?: number;
  icon?: React.ReactNode;
}

export function Toast({ message, visible, onDismiss, duration = 3000, icon }: ToastProps) {
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(onDismiss, duration);
      return () => clearTimeout(timer);
    }
  }, [visible, duration, onDismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed bottom-24 left-4 right-4 z-50 flex items-center gap-3 rounded-2xl bg-text-primary px-5 py-4 shadow-lg"
        >
          {icon && <span className="text-lg">{icon}</span>}
          <div className="flex-1">
            <p className="text-sm font-semibold text-white">{message}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
