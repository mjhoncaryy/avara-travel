"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { atmosphericEase } from "@/lib/motion";

export function Toast({ message }: { message: string | null }) {
  return (
    <AnimatePresence>
      {message ? (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 22, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: 16, filter: "blur(8px)" }}
          transition={{ duration: 0.28, ease: atmosphericEase }}
          className="fixed bottom-5 left-1/2 z-[90] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 items-center gap-3 rounded-2xl border border-white/20 bg-navy/92 px-4 py-3 text-sm font-medium text-white shadow-2xl backdrop-blur-xl md:bottom-6 md:left-auto md:right-6 md:w-auto md:translate-x-0"
        >
          <CheckCircle2 className="h-5 w-5 text-sunset" aria-hidden="true" />
          {message}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
