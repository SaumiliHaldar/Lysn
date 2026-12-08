"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { FileText, Upload, X, Loader2, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { api } from "@/lib/api";
import { toast } from "sonner";

interface UploadZoneProps {
  onSuccess: (audioId: string) => void;
}

export function UploadZone({ onSuccess }: UploadZoneProps) {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "uploading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
      setError("");
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    multiple: false,
  });

  const handleUpload = async () => {
    if (!file) return;
    setStatus("uploading");
    setError("");
    try {
      const res = await api.pdf.upload(file);
      setStatus("success");
      toast.success("Audio ready", {
        description: `"${file.name}" has been converted to audio successfully.`,
      });
      onSuccess(res.audio_id);
      setTimeout(() => {
        setFile(null);
        setStatus("idle");
      }, 2000);
    } catch (err: any) {
      setError(err.message || "Upload failed");
      setStatus("error");
      toast.error("Conversion failed", {
        description: err.message || "Failed to convert PDF to audio. Please try again.",
      });
      
      if (err.message && err.message.includes("already exists")) {
        setFile(null);
        setStatus("idle");
      }
    }
  };

  return (
    <div className="w-full">
      <div
        {...getRootProps()}
        className={`relative cursor-pointer overflow-hidden rounded-2xl border border-dashed p-8 sm:p-12 transition-colors min-h-[280px] flex items-center justify-center ${
          isDragActive
            ? "border-primary bg-primary/5"
            : "border-foreground/15 bg-card hover:border-foreground/30"
        }`}
      >
        <input {...getInputProps()} />
        
        <AnimatePresence mode="wait">
          {!file ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center"
            >
              <Upload className="mb-4 h-5 w-5 text-muted-foreground" strokeWidth={1.5} />
              <h3 className="text-base font-medium">Drop a PDF here</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                or click to browse
              </p>
              <p className="mt-4 font-mono text-xs text-muted-foreground">
                PDF · up to 10 MB
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="file"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <div className="relative mb-6">
                <div className="flex h-16 w-12 items-center justify-center rounded-md border border-border bg-secondary text-muted-foreground">
                  <FileText className="h-5 w-5" strokeWidth={1.5} />
                </div>
                {status !== "uploading" && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setFile(null);
                    }}
                    aria-label="Remove file"
                    className="absolute -right-3 -top-3 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                )}
              </div>
              <p className="mb-6 text-sm font-medium truncate max-w-xs">{file.name}</p>
              
              <button
                disabled={status === "uploading"}
                onClick={(e) => {
                  e.stopPropagation();
                  handleUpload();
                }}
                className="flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-[background-color,transform] hover:bg-primary/90 active:scale-[0.98] disabled:opacity-70"
              >
                {status === "uploading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Converting
                  </>
                ) : status === "success" ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} />
                    Done
                  </>
                ) : (
                  "Convert to audio"
                )}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
