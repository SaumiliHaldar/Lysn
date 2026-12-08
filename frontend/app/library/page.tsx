"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Play, Pause, Trash2, FileAudio, Search, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { useAudioPlayer } from "@/contexts/audio-player-context";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatDate, displayName } from "@/lib/utils";
import { PaperCover } from "@/components/paper-cover";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function LibraryPage() {
  const [audios, setAudios] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteDialog, setDeleteDialog] = useState<{ open: boolean; audioId: string; filename: string }>({
    open: false,
    audioId: "",
    filename: "",
  });
  const [searchQuery, setSearchQuery] = useState("");
  const { playAudio: playAudioGlobal, currentAudio, isPlaying, togglePlay, isPlayerOpen } = useAudioPlayer();
  const router = useRouter();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const audioData = await api.audio.list();
      setAudios(audioData.audios || []);
    } catch (err: any) {
      if (err.status === 401) {
        router.push("/auth");
        return;
      } else {
        toast.error("Failed to load library", {
          description: err.message || "Could not fetch your audio files.",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const playAudio = (audio: any, index: number) => {
    if (currentAudio?.audio_id === audio.audio_id) {
        togglePlay();
        return;
    }

    const audioWithUrl = {
      ...audio,
      url: api.audio.getUrl(audio.audio_id)
    };
    playAudioGlobal(audioWithUrl, index, filteredAudios.map(a => ({ ...a, url: api.audio.getUrl(a.audio_id) })));
  };

  const handleDelete = (audioId: string, filename: string) => {
    setDeleteDialog({ open: true, audioId, filename });
  };

  const confirmDelete = async () => {
    const { audioId, filename } = deleteDialog;
    setDeleteDialog({ open: false, audioId: "", filename: "" });
    setDeletingId(audioId);
    
    try {
      await api.audio.delete(audioId);
      await fetchData();
      toast.success("Audio deleted", {
        description: `"${displayName(filename)}" has been removed from your library.`,
      });
    } catch (err: any) {
      toast.error("Delete failed", {
        description: err.message || "Failed to delete audio. Please try again.",
      });
    } finally {
      setDeletingId(null);
    }
  };

  const filteredAudios = audios.filter(audio =>
    audio.filename.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={`min-h-screen pt-12 pb-20 ${isPlayerOpen ? 'lg:mr-[320px]' : ''}`}>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-8">
            <div>
              <h1 className="font-serif text-3xl font-normal tracking-tight">Your library</h1>
              <p className="mt-1 font-mono text-sm tabular-nums text-muted-foreground">
                {audios.length} {audios.length === 1 ? 'audio file' : 'audio files'}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Search Bar */}
            <div className="relative w-full sm:max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" strokeWidth={1.5} />
              <input
                type="text"
                placeholder="Search"
                aria-label="Search your library"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 h-10 rounded-lg border border-input bg-card text-base sm:text-sm placeholder:text-muted-foreground transition-colors focus:outline-none focus:border-primary/60"
              />
            </div>

            {/* Guidelines Note */}
            <Link 
              href="/dashboard"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border bg-secondary px-4 text-sm text-foreground transition-colors hover:bg-secondary/70 sm:ml-auto"
            >
              <Plus className="h-4 w-4" strokeWidth={1.5} />
              Convert a PDF
            </Link>
          </div>
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-foreground/20 border-t-foreground" />
            <p className="mt-4 text-sm text-muted-foreground">Loading your library</p>
          </div>
        ) : filteredAudios.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <FileAudio className="h-5 w-5 text-muted-foreground" strokeWidth={1.5} />
            <h3 className="mt-4 text-base font-medium">
              {searchQuery ? "No results found" : "Your library is empty"}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground text-center max-w-sm">
              {searchQuery 
                ? `No audio files match "${searchQuery}"`
                : "Upload your first PDF to start building your audio library"
              }
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="grid grid-cols-[40px_1fr_36px] sm:grid-cols-[40px_1fr_140px_36px] items-center gap-4 border-b border-border px-4 h-10 text-xs text-muted-foreground">
              <span className="text-right">#</span>
              <span>Title</span>
              <span className="hidden sm:block">Added</span>
              <span />
            </div>
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredAudios.map((audio, index) => {
                const isCurrent = currentAudio?.audio_id === audio.audio_id;
                const isActive = isCurrent && isPlaying;
                return (
                  <motion.div
                    key={audio.audio_id}
                    layout="position"
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className={`group grid grid-cols-[40px_1fr_36px] sm:grid-cols-[40px_1fr_140px_36px] items-center gap-4 px-4 h-[72px] border-b border-border last:border-b-0 transition-colors ${isCurrent ? "bg-secondary" : "hover:bg-secondary/60"}`}
                  >
                    {/* Index swaps to a play button on hover, focus or when current */}
                    <div className="relative flex h-9 items-center justify-end">
                      <span className={`font-mono text-sm tabular-nums text-muted-foreground group-hover:opacity-0 group-focus-within:opacity-0 ${isCurrent ? "opacity-0" : ""}`}>
                        {index + 1}
                      </span>
                      <button
                        onClick={() => playAudio(audio, index)}
                        aria-label={isActive ? `Pause ${displayName(audio.filename)}` : `Play ${displayName(audio.filename)}`}
                        className={`absolute right-0 flex h-9 w-9 items-center justify-center rounded-full text-foreground transition-[opacity,background-color] hover:bg-foreground/10 focus-visible:opacity-100 group-hover:opacity-100 ${isCurrent ? "opacity-100" : "opacity-0"}`}
                      >
                        {isActive ? (
                          <Pause className="h-4 w-4" strokeWidth={1.5} fill="currentColor" />
                        ) : (
                          <Play className="h-4 w-4 ml-0.5" strokeWidth={1.5} fill="currentColor" />
                        )}
                      </button>
                    </div>

                    <button
                      onClick={() => playAudio(audio, index)}
                      className="flex min-w-0 items-center gap-4 text-left"
                      tabIndex={-1}
                    >
                      <PaperCover title={displayName(audio.filename)} />
                      <span className="min-w-0">
                      <span className={`block truncate text-sm ${isCurrent ? "text-foreground" : "text-foreground/90"}`}>
                        <span className={isCurrent ? "shadow-[inset_0_-2px_0_var(--color-primary)]" : ""}>
                          {displayName(audio.filename)}
                        </span>
                      </span>
                      <span className="block sm:hidden font-mono text-xs tabular-nums text-muted-foreground">
                        {formatDate(audio.uploaded)}
                      </span>
                      </span>
                    </button>

                    <span className="hidden sm:block font-mono text-xs tabular-nums text-muted-foreground">
                      {formatDate(audio.uploaded)}
                    </span>

                    <button
                      onClick={() => handleDelete(audio.audio_id, audio.filename)}
                      disabled={deletingId === audio.audio_id}
                      aria-label={`Delete ${displayName(audio.filename)}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground opacity-0 transition-[opacity,color,background-color] hover:bg-destructive/10 hover:text-destructive focus-visible:opacity-100 group-hover:opacity-100 disabled:opacity-50 max-sm:opacity-100"
                    >
                      {deletingId === audio.audio_id ? (
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-destructive/20 border-t-destructive" />
                      ) : (
                        <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                      )}
                    </button>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialog.open} onOpenChange={(open) => setDeleteDialog({ ...deleteDialog, open })}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this audio?</AlertDialogTitle>
            <AlertDialogDescription>
              &ldquo;{displayName(deleteDialog.filename)}&rdquo; will be removed from your library. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setDeleteDialog({ open: false, audioId: "", filename: "" })}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
