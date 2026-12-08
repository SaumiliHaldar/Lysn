"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useAudioPlayer } from "@/contexts/audio-player-context";
import { displayName } from "@/lib/utils";
import { Play, Pause, Maximize2 } from "lucide-react";
import { PaperCover } from "@/components/paper-cover";
import { useEffect, useState } from "react";

export function MiniPlayer() {
  const { currentAudio, isPlayerOpen, setIsPlayerOpen, isPlaying, togglePlay } = useAudioPlayer();
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Detect mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!mounted) return null;

  // Only show if audio exists and main player is closed
  const showMiniPlayer = currentAudio && !isPlayerOpen;

  return (
    <AnimatePresence>
      {showMiniPlayer && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className={`fixed z-40 flex items-center gap-4 rounded-xl border border-border bg-card shadow-[0_16px_32px_-16px_rgba(80,24,84,0.24)] hover:bg-secondary transition-colors cursor-pointer ${
            isMobile 
              ? "bottom-0 left-0 right-0 mx-4 mb-4 p-3" 
              : "bottom-6 right-6 p-2 pr-3"
          }`}
          onClick={() => setIsPlayerOpen(true)}
        >
          <PaperCover title={currentAudio.title || "Untitled"} />

          {/* Info */}
          <div className={`flex flex-col ${isMobile ? 'flex-1 min-w-0' : 'min-w-[120px] max-w-[200px]'}`}>
            <span className={`${isMobile ? 'text-sm' : 'text-xs'} font-medium truncate text-foreground`}>
              {displayName(currentAudio.title) || "Untitled"}
            </span>
            <span className="text-xs text-muted-foreground truncate">
              {isPlaying ? "Playing" : "Paused"}
            </span>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause" : "Play"}
              className={`${isMobile ? 'h-11 w-11' : 'h-8 w-8'} flex items-center justify-center rounded-full bg-foreground text-background active:scale-[0.97] transition-transform`}
            >
              {isPlaying ? <Pause className={`${isMobile ? 'h-5 w-5' : 'h-4 w-4'}`} /> : <Play className={`${isMobile ? 'h-5 w-5 ml-0.5' : 'h-4 w-4 ml-0.5'}`} />}
            </button>
            
            <button
              onClick={() => setIsPlayerOpen(true)}
              aria-label="Open player"
              className={`${isMobile ? 'h-11 w-11' : 'h-8 w-8'} flex items-center justify-center rounded-lg text-muted-foreground hover:bg-background hover:text-foreground transition-colors ${isMobile ? '' : 'ml-1'}`}
            >
              <Maximize2 className={`${isMobile ? 'h-5 w-5' : 'h-4 w-4'}`} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
