"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";

interface AnnouncementBannerProps {
  isVisible: boolean;
  onClose: () => void;
}

export function AnnouncementBanner({ isVisible, onClose }: AnnouncementBannerProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-0 left-0 right-0 z-50 h-9 bg-foreground text-background"
        >
          <div className="flex h-full items-center justify-center gap-3 px-12 text-sm">
            <p className="truncate text-background/70">
              <span className="font-medium text-background">Lysn v2 is live</span>
              <span className="hidden md:inline"> with handwritten document processing, chapter summaries and comprehension quizzes</span>
            </p>
            <Link
              href="https://lysn-v2.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 font-medium text-background underline decoration-background/40 underline-offset-4 transition-colors hover:decoration-background"
            >
              See what&apos;s new
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>

          <button
            onClick={onClose}
            className="absolute right-2 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-md text-background/70 transition-colors hover:bg-background/10 hover:text-background"
            aria-label="Dismiss banner"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
