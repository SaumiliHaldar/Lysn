import { cn } from "@/lib/utils";

// Muted cloth-binding colors; each track gets one from its title so it stays the same everywhere
const BINDINGS = ["#7a3b2e", "#8c4a5f", "#2f4560", "#6b5a4e", "#5b4a6b", "#4d5b5e"];
const PAPER = ["#f6ede9", "#f3e8e6", "#f8f1ee"];

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

interface PaperCoverProps {
  title: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

/** A small paper document with a colored binding, standing in for a track's artwork */
export function PaperCover({ title, size = "sm", className }: PaperCoverProps) {
  const h = hash(title);
  const binding = BINDINGS[h % BINDINGS.length];
  const paper = PAPER[(h >>> 3) % PAPER.length];

  if (size === "sm") {
    return (
      <div
        aria-hidden
        className={cn("relative h-12 w-9 shrink-0 overflow-hidden rounded-[3px] shadow-[0_2px_6px_rgba(0,0,0,0.35)]", className)}
        style={{ background: paper }}
      >
        <div className="absolute inset-y-0 left-0 w-[3px]" style={{ background: binding }} />
        <span className="absolute left-2 top-1 font-serif text-base leading-none text-[#2e1a2b]">
          {title.trim().charAt(0).toUpperCase()}
        </span>
        <div className="absolute bottom-2 left-2 right-1.5 space-y-[3px]">
          <div className="h-px bg-[#2e1a2b]/20" />
          <div className="h-px w-4/5 bg-[#2e1a2b]/20" />
          <div className="h-px w-3/5 bg-[#2e1a2b]/20" />
        </div>
      </div>
    );
  }

  const lg = size === "lg";
  return (
    <div
      aria-hidden
      className={cn(
        "relative shrink-0 overflow-hidden rounded-md shadow-[0_24px_40px_-16px_rgba(80,24,84,0.28),0_2px_6px_rgba(0,0,0,0.3)]",
        lg ? "h-60 w-44" : "h-32 w-24",
        className,
      )}
      style={{ background: paper }}
    >
      <div className={cn("absolute inset-y-0 left-0", lg ? "w-2" : "w-1")} style={{ background: binding }} />
      {/* soft fold where the binding meets the page */}
      <div className={cn("absolute inset-y-0 bg-gradient-to-r from-black/10 to-transparent", lg ? "left-2 w-3" : "left-1 w-2")} />
      <div className={cn("flex h-full flex-col", lg ? "p-5 pl-7" : "p-3 pl-4")}>
        <p className={cn("font-serif leading-tight text-[#2e1a2b] line-clamp-4", lg ? "text-lg" : "text-[11px]")}>{title}</p>
        <div className={cn("mt-auto", lg ? "space-y-2" : "space-y-1")}>
          {[100, 88, 96, 72, 90, 56].slice(0, lg ? 6 : 4).map((w, i) => (
            <div
              key={i}
              className={cn("rounded-full", lg ? "h-1" : "h-[2px]", i === 3 ? "bg-[var(--primary)]" : "bg-[#2e1a2b]/15")}
              style={{ width: `${w}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
