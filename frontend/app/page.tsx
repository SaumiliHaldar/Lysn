"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Pause } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PaperCover } from "@/components/paper-cover";
import Link from "next/link";
import { useAudioPlayer } from "@/contexts/audio-player-context";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Home() {
  const { isPlayerOpen } = useAudioPlayer();

  return (
    <div className={`flex flex-col ${isPlayerOpen ? "lg:mr-[320px]" : ""}`}>
      {/* Hero */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:min-h-[calc(100vh-100px)] lg:flex lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease }}
          className="mx-auto w-full max-w-6xl grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center"
        >
          <div>
            <h1 className="font-serif text-[2.75rem] sm:text-6xl lg:text-7xl font-normal leading-[1.05] tracking-tight text-foreground">
              Listen to your documents
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Lysn turns your PDFs into natural-sounding audio, so you can go through them on a walk, a commute or with your eyes closed
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/auth"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-[background-color,transform] duration-150 ease-out hover:bg-primary/90 active:scale-[0.98]"
              >
                Start listening for free
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <Link
                href="#features"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-border bg-secondary px-5 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-secondary/70"
              >
                See how it works
              </Link>
            </div>
          </div>

          <div className="relative">
            {/* pages from the same document fanned out behind the player */}
            {/* desktop only: on narrow screens the fan collides with the buttons above */}
            <div aria-hidden className="hidden lg:block absolute top-6 bottom-10 left-10 -right-4 rotate-[3deg] rounded-xl bg-[#e7d6de] shadow-[0_16px_32px_-16px_rgba(80,24,84,0.28)]" />
            <div aria-hidden className="hidden lg:block absolute top-3 bottom-6 left-5 -right-2 rotate-[1.5deg] rounded-xl bg-[#efe2e7] shadow-[0_16px_32px_-16px_rgba(80,24,84,0.28)]" />
            <div className="relative">
              <ListeningPreview />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="w-full border-t border-border py-20 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-serif text-3xl md:text-4xl font-normal tracking-tight text-foreground">
            From PDF to something you can listen to
          </h2>
          <p className="mt-3 max-w-xl text-base text-muted-foreground">
            Everything you need to turn text into audio you can come back to
          </p>

          <ol className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            <Feature
              step={1}
              visual={<PaperCover title="Field notes, ch. 1" size="md" className="-rotate-2" />}
              title="PDF conversion"
              description="Upload a PDF and Lysn turns it into a clear, structured audio script in seconds"
            />
            <Feature
              step={2}
              visual={
                <div className="flex h-12 w-40 items-center gap-[3px]" aria-hidden>
                  {WAVE.slice(8, 32).map((h, i) => (
                    <span key={i} className={`w-[3px] flex-1 rounded-full ${i < 10 ? "bg-primary" : "bg-foreground/15"}`} style={{ height: h * 1.4 }} />
                  ))}
                </div>
              }
              title="Natural voices"
              description="Modern text-to-speech for a listening experience that sounds close to a person reading"
            />
            <Feature
              step={3}
              visual={
                <div className="flex items-end">
                  <PaperCover title="Thesis draft" className="h-16 w-12 -rotate-6" />
                  <PaperCover title="Reading list" className="-ml-3 h-16 w-12 rotate-2" />
                  <PaperCover title="Meeting notes" className="-ml-3 h-16 w-12 rotate-[8deg]" />
                </div>
              }
              title="Cloud library"
              description="Your audio is stored in the cloud, so you can pick it up again from any device"
            />
          </ol>
        </div>
      </section>

      {/* Logos */}
      <section className="w-full py-16 px-4">
        <div className="mx-auto max-w-6xl flex flex-wrap justify-center gap-x-12 gap-y-4 text-lg font-medium tracking-tight text-muted-foreground">
          <span>TECHLEASH</span>
          <span>PODFLOW</span>
          <span>LISTEN.IO</span>
          <span>AUDIOMIND</span>
        </div>
      </section>
    </div>
  );
}

function Feature({ step, visual, title, description }: { step: number; visual: React.ReactNode; title: string; description: string }) {
  return (
    <li className="flex flex-col rounded-2xl border border-border bg-card p-3">
      <div className="flex h-40 items-center justify-center rounded-xl bg-muted">{visual}</div>
      <div className="px-3 pb-3 pt-5">
        <p className="font-mono text-xs tabular-nums text-muted-foreground">Step {String(step).padStart(2, "0")}</p>
        <h3 className="mt-2 text-lg font-medium text-foreground">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </li>
  );
}

// Fixed bar heights so the waveform is stable between renders
const WAVE = [6, 10, 14, 9, 18, 24, 16, 12, 20, 28, 22, 14, 10, 16, 26, 30, 20, 12, 8, 14, 22, 18, 10, 6, 12, 20, 26, 16, 10, 14, 24, 18, 12, 8, 16, 22, 14, 10, 6, 10];

const PARAS = [
  ["Most of what we read is gone within a day.", "What stays is what we returned to, said aloud, or connected to something we already knew."],
  ["Listening gives the same text a second way in, one that works while your hands and eyes are busy.", "The effect is strongest for material you have already skimmed once."],
  ["In the studies that follow, readers who heard a summary before reading recalled more of the structure of the argument."],
];
const SENTENCES = PARAS.flat();
// shortcut: duration estimated at ~2.6 words/s, real voices vary; only drives the timer and waveform
const DUR = SENTENCES.map((t) => t.split(" ").length / 2.6);
const START = DUR.map((_, i) => DUR.slice(0, i).reduce((a, b) => a + b, 0));
const TOTAL = START[START.length - 1] + DUR[DUR.length - 1];
const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;

function ListeningPreview() {
  const [current, setCurrent] = useState(2);
  const [playing, setPlaying] = useState(false);
  const [now, setNow] = useState(0);
  const [startedAt, setStartedAt] = useState(0); // when the current sentence began speaking

  // Re-render a few times a second while playing so the bars and timer move smoothly
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setNow(Date.now()), 200);
    return () => clearInterval(id);
  }, [playing]);
  const run = useRef(0); // bumping this cancels any running read-through

  const stop = () => {
    run.current++;
    window.speechSynthesis?.cancel();
    setPlaying(false);
  };

  const playFrom = (start: number) => {
    const id = ++run.current;
    window.speechSynthesis?.cancel();
    setPlaying(true);
    const step = (k: number) => {
      if (run.current !== id) return;
      if (k >= SENTENCES.length) {
        setPlaying(false);
        setCurrent(0);
        return;
      }
      setCurrent(k);
      const t = Date.now();
      setStartedAt(t);
      setNow(t);
      const next = () => step(k + 1);
      if ("speechSynthesis" in window) {
        const u = new SpeechSynthesisUtterance(SENTENCES[k]);
        u.lang = "en-US";
        u.onend = next;
        u.onerror = next;
        window.speechSynthesis.speak(u);
      } else {
        setTimeout(next, DUR[k] * 1000);
      }
    };
    step(start);
  };

  useEffect(() => () => {
    run.current++;
    window.speechSynthesis?.cancel();
  }, []);

  const seek = (k: number) => (playing ? playFrom(k) : setCurrent(k));
  // Idle: progress sits at the start of the selected sentence, so 0:00 shows no fill
  const elapsed = START[current] + (playing ? Math.min(DUR[current], Math.max(0, now - startedAt) / 1000) : 0);
  const played = Math.floor((elapsed / TOTAL) * WAVE.length);

  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-[0_24px_48px_-24px_rgba(80,24,84,0.2)]">
      {/* The page being read: click a sentence to jump there */}
      <div className="rounded-lg bg-[#f6ede9] px-8 py-8 text-[#2e1a2b]">
        <p className="font-serif text-xl">Chapter 3 · Memory and attention</p>
        <div className="mt-5 space-y-2 font-serif text-[15px] leading-relaxed text-[#6e5867]">
          {PARAS.map((para, p) => (
            <p key={p}>
              {para.map((t) => {
                const k = SENTENCES.indexOf(t);
                const active = k === current;
                return (
                  // span, not <button>: buttons are atomic boxes and would break the text flow
                  <span
                    key={k}
                    role="button"
                    tabIndex={0}
                    onClick={() => seek(k)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        seek(k);
                      }
                    }}
                    aria-current={active ? "true" : undefined}
                    // underline is a background strip: it sweeps in left-to-right across wrapped lines and the old one drains out to the right
                    style={{
                      backgroundImage: "linear-gradient(var(--primary), var(--primary))",
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: active ? "left bottom" : "right bottom",
                      backgroundSize: active ? "100% 2px" : "0% 2px",
                      transition: active && playing
                        ? `background-size ${DUR[k]}s linear, color 300ms ease-out`
                        : "background-size 450ms cubic-bezier(0.22, 1, 0.36, 1), color 300ms ease-out",
                    }}
                    className={`cursor-pointer rounded-sm pb-0.5 focus-visible:outline-offset-1 ${
                      active ? "text-[#2e1a2b]" : "hover:text-[#2e1a2b]"
                    }`}
                  >
                    {t}
                  </span>
                );
              }).reduce<React.ReactNode[]>((acc, el, i) => (i ? [...acc, " ", el] : [el]), [])}
            </p>
          ))}
        </div>
      </div>

      {/* Player */}
      <div className="mt-4 flex items-center gap-4 px-2 py-2">
        <button
          type="button"
          onClick={() => (playing ? stop() : playFrom(current))}
          aria-label={playing ? "Pause preview" : "Play preview"}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-transform duration-150 active:scale-[0.97]"
        >
          {playing ? (
            <Pause className="h-4 w-4" strokeWidth={1.5} fill="currentColor" />
          ) : (
            <Play className="h-4 w-4 ml-0.5" strokeWidth={1.5} fill="currentColor" />
          )}
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-4">
            <p className="truncate text-sm font-medium text-foreground">Cognitive psychology, ch. 3.pdf</p>
            <p className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
              {fmt(elapsed)} / {fmt(TOTAL)}
            </p>
          </div>
          <div
            className="mt-2 flex h-8 cursor-pointer items-center gap-[3px]"
            aria-hidden
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              const t = ((e.clientX - r.left) / r.width) * TOTAL;
              seek(Math.max(0, START.findLastIndex((s) => s <= t)));
            }}
          >
            {WAVE.map((h, i) => (
              <span
                key={i}
                className={`w-[3px] flex-1 rounded-full transition-colors duration-300 ${i < played ? "bg-primary" : "bg-foreground/15"}`}
                style={{ height: h }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
