"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Zap, Shield, AudioLines, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useAudioPlayer } from "@/contexts/audio-player-context";

export default function AboutPage() {
  const { isPlayerOpen } = useAudioPlayer();

  return (
    <div className={`min-h-screen pt-16 pb-20 ${isPlayerOpen ? 'lg:mr-[320px]' : ''}`}>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        {/* Hero */}
        <div className="mb-20 max-w-3xl">
          <h1 className="font-serif text-5xl sm:text-6xl font-normal leading-[1.05] tracking-tight mb-6">
            Information you can listen to, wherever you are
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Lysn was born from a simple idea: that information should be accessible everywhere.
            We turn your documents into high-quality audio, so you can learn while you move.
          </p>
        </div>

        {/* Why */}
        <div className="mb-24 grid grid-cols-1 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card xl:grid-cols-3 xl:divide-x xl:divide-y-0">
          <Feature
            icon={<Zap className="h-[18px] w-[18px]" strokeWidth={1.5} />}
            title="Fast processing"
            description="The text-to-speech engine converts PDFs to MP3s in seconds"
          />
          <Feature
            icon={<Shield className="h-[18px] w-[18px]" strokeWidth={1.5} />}
            title="Private by default"
            description="Your documents stay yours, with security and privacy built in"
          />
          <Feature
            icon={<AudioLines className="h-[18px] w-[18px]" strokeWidth={1.5} />}
            title="Natural voice"
            description="Natural-sounding audio that makes listening to long documents easy"
          />
        </div>

        {/* Creator */}
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-12 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-12 items-center">
            <div className="mx-auto w-full max-w-[320px] aspect-square overflow-hidden rounded-xl bg-secondary">
              <img src="/Saumili.jpg" alt="Saumili Haldar" className="h-full w-full object-cover" />
            </div>

            <div>
              <p className="text-sm text-muted-foreground mb-2">Software developer</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight mb-6">Meet the developer</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Hi, I&apos;m <span className="text-foreground">Saumili Haldar</span>. I built Lysn to bridge the gap between reading and listening.
                As a developer who values efficiency and accessibility, I wanted a way to &ldquo;read&rdquo; my favorite articles
                and documents during my daily commute without being glued to a screen.
              </p>
              <div className="grid grid-cols-3 gap-2 sm:flex">
                <SocialBtn href="https://github.com/SaumiliHaldar" icon={<Github className="h-4 w-4" strokeWidth={1.5} />} label="GitHub" />
                <SocialBtn href="https://www.linkedin.com/in/saumili-haldar-0804s2003/" icon={<Linkedin className="h-4 w-4" strokeWidth={1.5} />} label="LinkedIn" />
                <SocialBtn href="mailto:haldar.saumili843@gmail.com" icon={<Mail className="h-4 w-4" strokeWidth={1.5} />} label="Contact" />
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="flex justify-center py-8">
          <Link
            href="/auth"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-[background-color,transform] hover:bg-primary/90 active:scale-[0.98]"
          >
            Convert your first PDF
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

function Feature({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex gap-4 p-6 xl:p-8">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">{icon}</div>
      <div>
        <h3 className="text-base font-medium text-foreground">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

function SocialBtn({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-border bg-secondary px-2 sm:px-3 text-sm text-foreground transition-colors hover:bg-secondary/70"
    >
      <span className="text-muted-foreground">{icon}</span>
      {label}
    </Link>
  );
}
