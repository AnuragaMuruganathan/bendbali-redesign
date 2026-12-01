"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { bookingUrl, navLinks } from "@/lib/content";
import { ResponsiveImage } from "./responsive-image";

type SectionPosition = { id: string; top: number; bottom: number };

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let positions: SectionPosition[] = [];
    let pageHeight = 0;
    let animationFrame = 0;

    const measure = () => {
      positions = navLinks.flatMap((link) => {
        const section = document.getElementById(link.id);
        if (!section) return [];
        const rect = section.getBoundingClientRect();
        return [{ id: link.id, top: rect.top + window.scrollY, bottom: rect.bottom + window.scrollY }];
      });
      pageHeight = document.documentElement.scrollHeight;
    };

    const updateActive = () => {
      animationFrame = 0;
      const marker = window.scrollY + 180;
      let current = "home";

      for (const section of positions) {
        if (section.top <= marker) current = section.id;
      }

      const timetable = positions.find((section) => section.id === "timetable");
      const visit = positions.find((section) => section.id === "visit");
      if (timetable && visit) {
        const sharesFrame = Math.abs(timetable.top - visit.top) < 2;
        if (sharesFrame && marker >= timetable.top && marker < timetable.bottom) {
          current = window.location.hash === "#visit" ? "visit" : "timetable";
        }
      }

      if (window.innerHeight + window.scrollY >= pageHeight - 8) current = "visit";
      setActive(current);
    };

    const requestUpdate = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(updateActive);
    };
    const remeasure = () => {
      measure();
      requestUpdate();
    };

    measure();
    updateActive();
    const main = document.getElementById("main-content");
    const observer = main ? new ResizeObserver(remeasure) : null;
    if (main && observer) observer.observe(main);

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", remeasure);
    window.addEventListener("hashchange", requestUpdate);
    window.addEventListener("load", remeasure);
    return () => {
      observer?.disconnect();
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", remeasure);
      window.removeEventListener("hashchange", requestUpdate);
      window.removeEventListener("load", remeasure);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 1024) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="header-inner shell">
        <a className="brand" href="#home" aria-label="Bend Bali home" onClick={() => setMenuOpen(false)}>
          <ResponsiveImage src="/images/bend-logo.jpg" alt="Bend Stretch Studio" sizes="136px" />
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={active === link.id ? "nav-link active" : "nav-link"}
              aria-current={active === link.id ? "location" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a className="header-cta" href={bookingUrl}>
          Book now <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.8} />
        </a>

        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, transform: "translateY(-10px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, transform: "translateY(-10px)" }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="mobile-nav-inner shell">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={active === link.id ? "active" : undefined}
                  aria-current={active === link.id ? "location" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                  <ArrowUpRight aria-hidden="true" size={18} />
                </a>
              ))}
              <a className="mobile-book" href={bookingUrl}>
                Book a session <ArrowUpRight aria-hidden="true" size={18} />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
