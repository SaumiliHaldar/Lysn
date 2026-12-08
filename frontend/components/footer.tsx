"use client";

import Link from "next/link";
import { Headphones, Github, Linkedin, Mail } from "lucide-react";
import { useAudioPlayer } from "@/contexts/audio-player-context";
import { useState } from "react";
import { CookieModal } from "./cookie-modal";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { isPlayerOpen } = useAudioPlayer();
  const [isCookieModalOpen, setIsCookieModalOpen] = useState(false);

  return (
    <footer className={`border-t border-border bg-card ${isPlayerOpen ? "lg:mr-[320px]" : ""}`}>
      
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <Headphones className="h-5 w-5 text-primary" strokeWidth={1.5} />
              <span className="text-lg font-medium tracking-tight text-foreground">
                Lysn
              </span>
            </Link>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground max-w-sm">
              PDFs turned into natural-sounding audio, for listening wherever you are
            </p>
            <div className="flex items-center gap-2">
              <SocialLink href="https://github.com/SaumiliHaldar" icon={<Github className="h-4 w-4" strokeWidth={1.5} />} label="GitHub" />
              <SocialLink href="https://www.linkedin.com/in/saumili-haldar-0804s2003/" icon={<Linkedin className="h-4 w-4" strokeWidth={1.5} />} label="LinkedIn" />
              <SocialLink href="mailto:haldar.saumili843@gmail.com" icon={<Mail className="h-4 w-4" strokeWidth={1.5} />} label="Email" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3">Product</h3>
              <ul className="space-y-2">
                <FooterLink href="/#features">Features</FooterLink>
                <FooterLink href="/about">About</FooterLink>
                <FooterLink href="/library">Library</FooterLink>
                <FooterLink href="/dashboard">Dashboard</FooterLink>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-medium text-foreground mb-3">Legal</h3>
              <ul className="space-y-2">
                <FooterLink href="/privacy">Privacy</FooterLink>
                <FooterLink href="/terms">Terms</FooterLink>
                <FooterLink href="/support">Support</FooterLink>
                <li>
                  <button
                    onClick={() => setIsCookieModalOpen(true)}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Cookies
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-border">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="text-xs text-muted-foreground">
              &copy; {currentYear} Lysn. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground">Made by Saumili Haldar</p>
          </div>
        </div>
      </div>
      
      <CookieModal isOpen={isCookieModalOpen} onOpenChange={setIsCookieModalOpen} />
    </footer>
  );
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
      aria-label={label}
    >
      {icon}
    </Link>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        {children}
      </Link>
    </li>
  );
}

