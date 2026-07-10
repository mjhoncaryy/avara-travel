"use client";

import { FormEvent } from "react";
import { ArrowRight, Instagram, Twitter, Youtube } from "lucide-react";
import type { AuthMode } from "@/components/ui/AuthModal";

export function Footer({
  onNewsletter,
  onAuth,
}: {
  onNewsletter: () => void;
  onAuth: (mode: AuthMode) => void;
}) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onNewsletter();
  };

  return (
    <footer className="bg-navy py-12 text-white">
      <div className="container-shell">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_1fr] md:items-start">
          <div>
            <a href="#hero" className="font-heading text-4xl tracking-[-0.06em]">
              Avara
            </a>
            <p className="mt-4 max-w-sm leading-7 text-white/64">
              Curated escapes for people who travel with intention, pace, and attention to place.
            </p>
          </div>
          <nav className="grid grid-cols-2 gap-3 text-sm font-semibold text-white/72" aria-label="Footer navigation">
            <a href="#destinations" className="hover:text-sunset">Destinations</a>
            <a href="#experiences" className="hover:text-sunset">Experiences</a>
            <a href="#packages" className="hover:text-sunset">Packages</a>
            <a href="#stories" className="hover:text-sunset">Stories</a>
            <a href="#faq" className="hover:text-sunset">FAQ</a>
            <button suppressHydrationWarning type="button" onClick={() => onAuth("login")} className="text-left hover:text-sunset">Login</button>
          </nav>
          <form onSubmit={handleSubmit} className="rounded-3xl border border-white/12 bg-white/[0.04] p-4 backdrop-blur-md">
            <label htmlFor="newsletter-email" className="text-xs font-bold uppercase tracking-[0.18em] text-white/56">
              Newsletter preview
            </label>
            <div className="mt-3 flex gap-2 rounded-full bg-white p-1.5">
              <input
                suppressHydrationWarning
                id="newsletter-email"
                type="email"
                required
                placeholder="Email address"
                className="min-w-0 flex-1 bg-transparent px-4 text-sm text-navy outline-none placeholder:text-muted"
              />
              <button
                suppressHydrationWarning
                type="submit"
                aria-label="Submit newsletter preview"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sunset text-white transition hover:bg-ocean"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
        <div className="mt-10 flex flex-col gap-5 border-t border-white/10 pt-6 text-sm text-white/54 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Avara Travel. Frontend preview only.</p>
          <div className="flex gap-4" aria-label="Social links">
            <a href="#hero" aria-label="Instagram" className="hover:text-sunset"><Instagram className="h-5 w-5" /></a>
            <a href="#hero" aria-label="Twitter" className="hover:text-sunset"><Twitter className="h-5 w-5" /></a>
            <a href="#hero" aria-label="YouTube" className="hover:text-sunset"><Youtube className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
