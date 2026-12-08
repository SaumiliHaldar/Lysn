"use client";

import Link from "next/link";
import { Headphones, Menu, X, User, ArrowUpRight, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { api } from "@/lib/api";
import { useAudioPlayer } from "@/contexts/audio-player-context";

const MOBILE_LINKS = [["/", "Home"], ["/about", "About"], ["/library", "Library"]] as const;

interface NavbarProps {
  isBannerVisible?: boolean;
}

export function Navbar({ isBannerVisible = false }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const { isPlayerOpen } = useAudioPlayer();
  const pathname = usePathname();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await api.auth.getMe();
        setUser(data.user);
      } catch (err) {
        setUser(null);
      }
    };
    fetchUser();

    // Listen for auth changes to update UI immediately
    window.addEventListener("auth-change", fetchUser);
    return () => window.removeEventListener("auth-change", fetchUser);
  }, []);

  // Lock page scroll and close on Escape while the mobile menu is open
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed left-0 z-50 transition-[background-color,border-color] duration-200 ${
        isBannerVisible ? "top-9" : "top-0"
      } ${
        isScrolled 
          ? "bg-background border-b border-border" 
          : "bg-background border-b border-transparent"
      } ${isPlayerOpen ? 'lg:right-[320px]' : 'right-0'}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Headphones className="h-5 w-5 text-primary" strokeWidth={1.5} />
            <span className="text-lg font-medium tracking-tight text-foreground">
              Lysn
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center">
            <div className="flex items-center gap-1">
              <NavLink href="/" isActive={pathname === "/"}>Home</NavLink>
              <NavLink href="/about" isActive={pathname === "/about"}>About</NavLink>
              <NavLink href="/library" isActive={pathname === "/library"}>Library</NavLink>
              
              {user ? (
                <Link href="/dashboard" className="flex items-center ml-4 group">
                  <div className={`h-8 w-8 overflow-hidden rounded-full bg-secondary ring-1 transition-shadow ${
                    pathname === "/dashboard" ? "ring-2 ring-primary" : "ring-border group-hover:ring-foreground/30"
                  }`}>
                    {user.profile_pic ? (
                      <img src={user.profile_pic} alt={user.name} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                        <User className="h-5 w-5" />
                      </div>
                    )}
                  </div>
                </Link>
              ) : (
                <Link
                  href="/auth"
                  className="ml-4 inline-flex h-9 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Log in
                </Link>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              {isOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu: full-height sheet under the bar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={`md:hidden fixed inset-x-0 bottom-0 flex flex-col border-t border-border bg-background ${isBannerVisible ? "top-25" : "top-16"}`}
          >
            <nav className="flex-1 overflow-y-auto px-6 pt-8" aria-label="Mobile">
              {MOBILE_LINKS.map(([href, label], i) => {
                const active = pathname === href;
                return (
                  <motion.div
                    key={href}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1], delay: 0.04 * i }}
                  >
                    <Link
                      href={href}
                      onClick={() => setIsOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className="group flex items-baseline gap-4 border-b border-border py-5"
                    >
                      <span className="w-6 font-mono text-xs tabular-nums text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                      <span
                        className={`font-serif text-4xl tracking-tight transition-colors ${
                          active
                            ? "text-foreground shadow-[inset_0_-3px_0_var(--color-primary)]"
                            : "text-muted-foreground group-hover:text-foreground"
                        }`}
                      >
                        {label}
                      </span>
                      <ArrowUpRight className="ml-auto h-5 w-5 self-center text-muted-foreground transition-colors group-hover:text-foreground" strokeWidth={1.5} />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="border-t border-border p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              {user ? (
                <>
                  <div className="mb-4 flex items-center gap-3">
                    <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-secondary ring-1 ring-border text-muted-foreground">
                      {user.profile_pic ? (
                        <img src={user.profile_pic} alt="" className="h-full w-full object-cover" />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <User className="h-5 w-5" strokeWidth={1.5} />
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm text-foreground">{user.name}</p>
                      <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Link
                      href="/dashboard"
                      onClick={() => setIsOpen(false)}
                      className="flex h-11 items-center justify-center rounded-lg bg-primary text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                      Dashboard
                    </Link>
                    <button
                      onClick={async () => {
                        await api.auth.logout();
                        window.location.href = "/";
                      }}
                      className="flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-secondary text-sm text-foreground transition-colors hover:bg-secondary/70"
                    >
                      <LogOut className="h-4 w-4" strokeWidth={1.5} />
                      Log out
                    </button>
                  </div>
                </>
              ) : (
                <Link
                  href="/auth"
                  onClick={() => setIsOpen(false)}
                  className="flex h-12 w-full items-center justify-center rounded-lg bg-primary text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Log in
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function NavLink({ href, children, isActive }: { href: string; children: React.ReactNode; isActive?: boolean }) {
  return (
    <Link
      href={href}
      className={`px-3 py-2 text-sm transition-colors ${
        isActive 
          ? "text-foreground underline decoration-primary decoration-2 underline-offset-[6px]" 
          : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {children}
    </Link>
  );
}
