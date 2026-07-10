"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";
import type { AuthMode } from "@/components/ui/AuthModal";
import { Button } from "@/components/ui/Button";
import { atmosphericEase } from "@/lib/motion";

const menuVariants: Variants = {
  hidden: { opacity: 0, y: "-4%", filter: "blur(12px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.46, ease: atmosphericEase, staggerChildren: 0.07 },
  },
  exit: { opacity: 0, y: "-3%", filter: "blur(10px)", transition: { duration: 0.24 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export type NavItem = {
  label: string;
  href: string;
};

export function MobileMenu({
  open,
  items,
  onClose,
  onAuth,
}: {
  open: boolean;
  items: NavItem[];
  onClose: () => void;
  onAuth: (mode: AuthMode) => void;
}) {
  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[70] bg-navy text-white"
          variants={menuVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <div className="container-shell flex h-full flex-col py-6">
            <div className="flex items-center justify-between">
              <a href="#hero" onClick={onClose} className="font-heading text-3xl tracking-[-0.05em]">
                Avara
              </a>
              <button
                suppressHydrationWarning
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="rounded-full border border-white/15 bg-white/10 p-3 text-white backdrop-blur-md"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-16 flex flex-col gap-3" aria-label="Mobile navigation">
              {items.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  variants={itemVariants}
                  className="group border-b border-white/12 py-4 font-heading text-5xl tracking-[-0.06em] text-white/88 transition hover:text-white"
                >
                  <span className="mr-4 align-top text-sm font-sans font-bold tracking-[0.2em] text-sunset">
                    0{index + 1}
                  </span>
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <motion.div variants={itemVariants} className="mt-auto grid gap-3 pb-4">
              <Button
                type="button"
                variant="secondary"
                className="w-full border-white/20 bg-white/10"
                onClick={() => {
                  onAuth("login");
                  onClose();
                }}
              >
                Login
              </Button>
              <Button
                type="button"
                className="w-full"
                onClick={() => {
                  onAuth("register");
                  onClose();
                }}
              >
                Register
              </Button>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
