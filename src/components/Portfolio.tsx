"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { MotionConfig, motion } from "motion/react";
import Hero from "./Hero";
import About from "./sections/About";
import Work from "./sections/Work";
import Experience from "./sections/Experience";
import Contact from "./sections/Contact";

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

function subscribe(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}
const getSnapshot = () => window.location.hash;
const getServerSnapshot = () => "";



function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-current={active ? "page" : undefined}
      className={`rounded-full px-2.5 py-2 transition-colors md:px-5 md:py-2.5 ${
        active ? "bg-bg font-medium text-ink" : "text-bg hover:bg-white/10"
      }`}
    >
      {children}
    </a>
  );
}

export default function Portfolio() {
  const hash = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const active = SECTIONS.find((s) => s.id === hash.replace("#", "")) ?? null;
  const open = active !== null;

  // Remember the last section so its content stays visible while the panel slides away
  const [shown, setShown] = useState<SectionId>("about");
  if (active && active.id !== shown) setShown(active.id);
  const shownLabel = SECTIONS.find((s) => s.id === shown)?.label;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") window.location.hash = "home";
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[#F6EBE0]">
        <Hero />

        {/* The panel. It is always in the page code, and only slides into view when opened. */}
        <motion.div
          role="dialog"
          aria-modal={open}
          aria-label={shownLabel}
          inert={!open}
          initial={false}
          animate={{ y: open ? 0 : "100%" }}
          transition={{ type: "spring", damping: 34, stiffness: 280 }}
          className="fixed inset-x-0 bottom-0 top-[76px] z-40 overflow-y-auto rounded-t-[32px] bg-bg shadow-[0_-20px_60px_rgba(0,0,0,0.18)] md:top-[96px]"
        >
          <div className="sticky top-0 z-10 flex items-center justify-between bg-bg/90 px-5 py-4 backdrop-blur md:px-14 md:py-6">
            <p className="font-mono text-xs uppercase tracking-[0.12em]">
              {shownLabel}
            </p>
            <a
              href="#home"
              aria-label="Close panel"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-2xl leading-none text-bg"
            >
              ×
            </a>
          </div>

          <motion.div
            key={shown}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="px-5 pb-40 pt-6 md:px-14"
          >
            <section hidden={shown !== "about"}>
              <About />
            </section>
            <section hidden={shown !== "work"}>
              <Work />
            </section>
           <section hidden={shown !== "experience"}>
  <Experience />
</section>
<section hidden={shown !== "contact"}>
  <Contact />
</section>
          </motion.div>
        </motion.div>

        {/* Hint */}
        {!open && (
          <p className="pointer-events-none fixed inset-x-0 bottom-[84px] z-50 flex justify-center md:bottom-[88px]">
            <span className="rounded-full bg-white px-3.5 py-1.5 text-xs shadow-sm md:text-[13px]">
              Tap a section to explore ↓
            </span>
          </p>
        )}

        {/* Menu */}
        <nav
          aria-label="Primary"
          className="fixed inset-x-0 bottom-[18px] z-50 flex justify-center md:bottom-6"
        >
          <div className="flex gap-0.5 rounded-full bg-ink p-[5px] text-[12px] md:gap-1 md:p-1.5 md:text-[15px]">
            <NavLink href="#home" active={!open}>
              Home
            </NavLink>
            {SECTIONS.map((s) => (
              <NavLink key={s.id} href={`#${s.id}`} active={active?.id === s.id}>
                {s.label}
              </NavLink>
            ))}
          </div>
        </nav>
      </div>
    </MotionConfig>
  );
}