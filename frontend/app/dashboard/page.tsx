"use client";

import { useEffect, useState } from "react";
import { UploadZone } from "@/components/upload-zone";
import { api } from "@/lib/api";
import { Library, LogOut, User, Play, Pause, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { formatDate, displayName } from "@/lib/utils";
import { PaperCover } from "@/components/paper-cover";
import Link from "next/link";

const WAVE = [6, 10, 14, 9, 18, 24, 16, 12, 20, 28, 22, 14, 10, 16, 26, 30, 20, 12, 8, 14, 22, 18, 10, 6, 12, 20, 26, 16, 10, 14, 24, 18, 12, 8, 16, 22, 14, 10, 6, 10, 14, 20, 12, 8, 16, 24, 18, 10];
import { toast } from "sonner";
import { useAudioPlayer } from "@/contexts/audio-player-context";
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

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [audios, setAudios] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteDialog, setDeleteDialog] = useState<{ open: boolean; audioId: string; filename: string }>({
    open: false,
    audioId: "",
    filename: "",
  });
  const router = useRouter();
  const { playAudio: playAudioGlobal, currentAudio, isPlaying, togglePlay, isPlayerOpen } = useAudioPlayer();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const userData = await api.auth.getMe() as { user: any };
      setUser(userData.user);
      const audioData = await api.audio.list();
      setAudios(audioData.audios);
    } catch (err) {
      router.push("/auth");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    await api.auth.logout();
    window.location.href = "/";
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
    playAudioGlobal(audioWithUrl, index, audios.map(a => ({ ...a, url: api.audio.getUrl(a.audio_id) })));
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
      // Refresh the audio list
      await fetchData();
      toast.success("Audio deleted", {
        description: `"${filename}" has been removed from your library.`,
      });
    } catch (err: any) {
      toast.error("Delete failed", {
        description: err.message || "Failed to delete audio. Please try again.",
      });
    } finally {
      setDeletingId(null);
    }
  };

  // Backend returns oldest first; "uploaded" is "YYYY-MM-DD HH:MM:SS" so it sorts as a string
  const latest = audios.reduce<any>((a, b) => (!a || (b.uploaded ?? "") > (a.uploaded ?? "") ? b : a), null);

  if (isLoading) {
    return (
      <div className="flex h-[calc(100vh-64px)] items-center justify-center">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-foreground/20 border-t-foreground" />
      </div>
    );
  }

  return (
    <div className={`min-h-screen pt-12 pb-20 ${isPlayerOpen ? 'lg:mr-[320px]' : ''}`}>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4 min-w-0">
          <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-secondary ring-1 ring-border">
             {user?.profile_pic ? (
               <img src={user.profile_pic} alt={user.name} className="h-full w-full object-cover" />
             ) : (
               <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                 <User className="h-5 w-5" strokeWidth={1.5} />
               </div>
             )}
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="font-serif text-3xl font-normal tracking-tight truncate">Dashboard</h1>
            <p className="mt-1 text-sm text-muted-foreground truncate">{user?.name}{user?.email ? ` · ${user.email}` : ""}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex h-9 items-center justify-center gap-2 w-full sm:w-auto shrink-0 rounded-lg border border-border bg-secondary px-4 text-sm text-foreground transition-colors hover:bg-secondary/70"
          aria-label="Logout"
        >
          <LogOut className="h-4 w-4" strokeWidth={1.5} />
          <span>Log out</span>
        </button>
      </div>

      {/* Continue listening: the most recent conversion, shown as a real page */}
      {latest && (
        <section className="relative mb-16 overflow-hidden rounded-2xl border border-border bg-card">
          <div className="grid grid-cols-1 items-center gap-10 p-6 sm:p-10 md:grid-cols-[auto_minmax(0,1fr)]">
            <div className="relative mx-auto h-60 w-44 md:mx-0">
              {/* two sheets behind the cover, like a small stack on a desk */}
              <div className="absolute inset-0 translate-x-3 translate-y-2 rotate-[5deg] rounded-md bg-[#e7d6de] shadow-[0_8px_16px_-8px_rgba(80,24,84,0.24)]" />
              <div className="absolute inset-0 translate-x-1.5 translate-y-1 rotate-[2deg] rounded-md bg-[#efe2e7] shadow-[0_8px_16px_-8px_rgba(80,24,84,0.24)]" />
              <PaperCover title={displayName(latest.filename)} size="lg" className="relative -rotate-1" />
            </div>

            <div className="min-w-0">
              <p className="text-sm text-muted-foreground">Most recent · {formatDate(latest.uploaded)}</p>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-normal leading-[1.05] tracking-tight text-foreground line-clamp-2 break-words">
                {displayName(latest.filename)}
              </h2>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => playAudio(latest, audios.indexOf(latest))}
                  className="inline-flex h-12 w-36 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-[background-color,transform] duration-150 hover:bg-primary/90 active:scale-[0.98]"
                >
                  {currentAudio?.audio_id === latest.audio_id && isPlaying ? (
                    <><Pause className="h-4 w-4" strokeWidth={1.5} fill="currentColor" /> Pause</>
                  ) : (
                    <><Play className="h-4 w-4" strokeWidth={1.5} fill="currentColor" /> {currentAudio?.audio_id === latest.audio_id ? "Resume" : "Listen now"}</>
                  )}
                </button>
                <Link
                  href="/library"
                  className="inline-flex h-12 items-center rounded-lg border border-border bg-secondary px-5 text-sm text-foreground transition-colors hover:bg-secondary/70"
                >
                  Open library
                </Link>
              </div>
              <div className="mt-8 flex h-8 items-center gap-[3px]" aria-hidden>
                {WAVE.map((h, i) => (
                  <span
                    key={i}
                    className={`w-[3px] flex-1 rounded-full ${currentAudio?.audio_id === latest.audio_id ? "bg-primary" : "bg-foreground/15"}`}
                    style={{ height: h }}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Upload */}
        <div className="space-y-4">
          <h2 className="text-base font-medium h-7 flex items-center">New conversion</h2>
          <UploadZone onSuccess={() => fetchData()} />
          <div className="rounded-lg border border-border px-4 py-3">
            <p className="text-sm text-muted-foreground leading-relaxed">
              <span className="text-foreground">Tip</span> · PDFs with clear headings convert best, since Lysn uses them to structure the audio
            </p>
          </div>
        </div>

        {/* Right: Library */}
        <div className="space-y-4">
          <div className="flex h-7 items-center justify-between gap-4">
            <h2 className="text-base font-medium">Your library</h2>
            <span className="font-mono text-xs tabular-nums text-muted-foreground">
              {audios.length} {audios.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          <div className="space-y-2 overflow-y-auto overflow-x-hidden max-h-[400px] sm:max-h-[500px] lg:max-h-[600px]">
            {audios.length === 0 ? (
              <div className="flex flex-col items-center justify-center min-h-[280px] p-8 text-center rounded-2xl border border-border">
                <Library className="h-5 w-5 text-muted-foreground mb-4" strokeWidth={1.5} />
                <p className="text-sm text-foreground">Your library is empty</p>
                <p className="text-sm text-muted-foreground mt-1">Convert your first PDF to see it here</p>
              </div>
            ) : (
              <AnimatePresence mode="popLayout">
                {audios.map((audio, i) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1], delay: Math.min(i, 6) * 0.04 }}
                    key={audio.audio_id}
                    className={`group flex items-center gap-4 rounded-xl border pl-3 pr-2 h-16 transition-colors ${currentAudio?.audio_id === audio.audio_id ? "border-primary/40 bg-secondary" : "border-border bg-card hover:bg-secondary"}`}
                  >
                    <PaperCover title={displayName(audio.filename)} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm truncate">{displayName(audio.filename)}</p>
                      <div className="mt-1">
                        <span className="font-mono text-xs tabular-nums text-muted-foreground">{formatDate(audio.uploaded)}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => playAudio(audio, i)}
                        aria-label={currentAudio?.audio_id === audio.audio_id && isPlaying ? "Pause audio" : "Play audio"}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-foreground/10"
                        title={currentAudio?.audio_id === audio.audio_id && isPlaying ? "Pause audio" : "Play audio"}
                      >
                        {currentAudio?.audio_id === audio.audio_id && isPlaying ? (
                          <Pause className="h-4 w-4" strokeWidth={1.5} />
                        ) : (
                          <Play className="h-4 w-4" strokeWidth={1.5} />
                        )}
                      </button>
                      <button
                        onClick={() => handleDelete(audio.audio_id, audio.filename)}
                        disabled={deletingId === audio.audio_id}
                        aria-label="Delete audio"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Delete audio"
                      >
                        {deletingId === audio.audio_id ? (
                          <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                        ) : (
                          <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                        )}
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialog.open} onOpenChange={(open) => setDeleteDialog({ ...deleteDialog, open })}>
        <AlertDialogContent className="w-[90%] sm:w-full">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this audio?</AlertDialogTitle>
            <AlertDialogDescription>
              &ldquo;{displayName(deleteDialog.filename)}&rdquo; will be removed from your library. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-col sm:flex-row gap-2">
            <AlertDialogCancel onClick={() => setDeleteDialog({ open: false, audioId: "", filename: "" })} className="mt-0">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      </div>
    </div>
  );
}
