"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { images } from "@/data/images";
import { modalMotion } from "@/lib/motion";
import { Button } from "./Button";

export type AuthMode = "login" | "register";

export function AuthModal({
  mode,
  onClose,
  onModeChange,
  onSubmitPreview,
}: {
  mode: AuthMode | null;
  onClose: () => void;
  onModeChange: (mode: AuthMode) => void;
  onSubmitPreview: () => void;
}) {
  const [travelStyle, setTravelStyle] = useState("Slow travel");

  useEffect(() => {
    if (!mode) return undefined;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mode, onClose]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmitPreview();
  };

  const isLogin = mode === "login";

  return (
    <AnimatePresence>
      {mode ? (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center bg-navy/66 p-4 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-modal-title"
            className="grid max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-[2rem] bg-cloud shadow-2xl md:grid-cols-[0.9fr_1fr]"
            {...modalMotion}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="relative hidden min-h-[36rem] md:block">
              <Image src={images.auth} alt="Cinematic travel coastline" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/82 via-navy/16 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/64">Avara Travel</p>
                <p className="mt-3 font-heading text-4xl leading-tight tracking-[-0.04em]">
                  Curated escapes for people who travel with intention.
                </p>
              </div>
            </div>

            <div className="overflow-y-auto p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-ocean">
                    {isLogin ? "Welcome back" : "Begin softly"}
                  </p>
                  <h2
                    id="auth-modal-title"
                    className="mt-3 font-heading text-4xl tracking-[-0.04em] text-navy sm:text-5xl"
                  >
                    {isLogin ? "Login to Avara" : "Create your travel profile"}
                  </h2>
                </div>
                <button
                  suppressHydrationWarning
                  type="button"
                  onClick={onClose}
                  aria-label="Close authentication modal"
                  className="rounded-full border border-mist bg-white p-3 text-navy transition hover:bg-sand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                {!isLogin ? (
                  <label className="block text-sm font-semibold text-navy">
                    Full name
                    <input
                      suppressHydrationWarning
                      required
                      type="text"
                      placeholder="Maya Tan"
                      className="mt-2 w-full rounded-2xl border border-mist bg-white px-4 py-3 text-charcoal outline-none transition focus:border-ocean"
                    />
                  </label>
                ) : null}
                <label className="block text-sm font-semibold text-navy">
                  Email
                  <input
                    suppressHydrationWarning
                    required
                    type="email"
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-2xl border border-mist bg-white px-4 py-3 text-charcoal outline-none transition focus:border-ocean"
                  />
                </label>
                <label className="block text-sm font-semibold text-navy">
                  Password
                  <input
                    suppressHydrationWarning
                    required
                    type="password"
                    placeholder="••••••••"
                    className="mt-2 w-full rounded-2xl border border-mist bg-white px-4 py-3 text-charcoal outline-none transition focus:border-ocean"
                  />
                </label>
                {!isLogin ? (
                  <label className="block text-sm font-semibold text-navy">
                    Travel style
                    <select
                      suppressHydrationWarning
                      value={travelStyle}
                      onChange={(event) => setTravelStyle(event.target.value)}
                      className="mt-2 w-full rounded-2xl border border-mist bg-white px-4 py-3 text-charcoal outline-none transition focus:border-ocean"
                    >
                      <option>Slow travel</option>
                      <option>Adventure</option>
                      <option>Culture</option>
                      <option>Luxury escape</option>
                      <option>Honeymoon</option>
                    </select>
                  </label>
                ) : null}

                {isLogin ? (
                  <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
                    <label className="inline-flex items-center gap-2">
                      <input suppressHydrationWarning type="checkbox" className="h-4 w-4 rounded border-mist accent-sunset" />
                      Remember me
                    </label>
                    <button suppressHydrationWarning type="button" className="font-semibold text-ocean hover:text-navy">
                      Forgot password
                    </button>
                  </div>
                ) : null}

                <Button type="submit" className="w-full">
                  {isLogin ? "Login" : "Create account"}
                </Button>
              </form>

              {isLogin ? (
                <>
                  <div className="my-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-muted">
                    <span className="h-px flex-1 bg-mist" />
                    or continue with Google
                    <span className="h-px flex-1 bg-mist" />
                  </div>
                  <button suppressHydrationWarning className="w-full rounded-full border border-mist bg-white px-5 py-3 font-bold text-navy transition hover:bg-sand">
                    Continue with Google
                  </button>
                </>
              ) : null}

              <p className="mt-7 text-center text-sm text-muted">
                {isLogin ? "New to Avara?" : "Already have an account?"} {" "}
                <button
                  suppressHydrationWarning
                  type="button"
                  onClick={() => onModeChange(isLogin ? "register" : "login")}
                  className="font-bold text-ocean hover:text-navy"
                >
                  {isLogin ? "Create an account" : "Login"}
                </button>
              </p>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
