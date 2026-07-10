"use client";

import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import type { AuthMode } from "@/components/ui/AuthModal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { MobileMenu, type NavItem } from "./MobileMenu";

const navItems: NavItem[] = [
  { label: "Destinations", href: "#destinations" },
  { label: "Experiences", href: "#experiences" },
  { label: "Packages", href: "#packages" },
  { label: "Stories", href: "#stories" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar({ onAuth }: { onAuth: (mode: AuthMode) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 80);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-5 pb-3 pt-5 md:px-6 md:pt-6">
        <div
          className={cn(
            "mx-auto flex h-[4.5rem] max-w-[1240px] items-center justify-between rounded-full px-5 transition duration-500 md:px-6",
            scrolled
              ? "border border-white/60 bg-cloud/78 text-navy shadow-[0_18px_60px_rgba(7,26,45,0.12)] backdrop-blur-2xl"
              : "border border-white/12 bg-white/[0.03] text-white backdrop-blur-[2px]",
          )}
        >
          <a href="#hero" className="font-heading text-3xl tracking-[-0.06em]" aria-label="Avara home">
            Avara
          </a>

          <nav className="hidden items-center gap-7 text-sm font-semibold lg:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-2 transition hover:text-sunset"
              >
                {item.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <button
              suppressHydrationWarning
              type="button"
              onClick={() => onAuth("login")}
              className="rounded-full px-4 py-2 text-sm font-bold transition hover:text-sunset focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sunset"
            >
              Login
            </button>
            <Button type="button" variant={scrolled ? "nav" : "primary"} onClick={() => onAuth("register")}>
              Register
            </Button>
          </div>

          <button
            suppressHydrationWarning
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            className="rounded-full border border-current/20 p-3 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>
      <MobileMenu open={menuOpen} items={navItems} onClose={() => setMenuOpen(false)} onAuth={onAuth} />
    </>
  );
}
