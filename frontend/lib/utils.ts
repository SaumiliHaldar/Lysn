import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Backend sends "YYYY-MM-DD HH:MM:SS"; the "T" keeps Safari from rejecting it
export function formatDate(value?: string) {
  const d = value ? new Date(value.replace(" ", "T")) : null
  if (!d || isNaN(d.getTime())) return "—"
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
}

export const displayName = (filename = "") => filename.replace(/\.mp3$/i, "")
