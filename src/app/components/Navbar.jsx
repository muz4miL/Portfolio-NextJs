"use client";

import React from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { useState, useCallback, useEffect, useRef } from "react";
import { Menu, X, Code2, Sparkles } from "lucide-react";

const motionConfig = {
  spring: { type: "spring", stiffness: 100, damping: 20, mass: 0.5 },
};

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Resume", href: "#resume" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const observerRef = useRef(null);
  const mobileMenuFirstButtonRef = useRef(null);
  const lastFocusedElement = useRef(null);
  const [hoveredNav, setHoveredNav] = useState(null);

  // Simple scroll-based active section detection
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;

      // Get all section elements
      const sections = navItems
        .map((item) => ({
          id: item.href.slice(1),
          element: document.getElementById(item.href.slice(1)),
        }))
        .filter((section) => section.element);

      // Find which section is currently in view
      let currentSection = "home";
      for (const section of sections) {
        const element = section.element;
        const offsetTop = element.offsetTop;
        const offsetHeight = element.offsetHeight;

        if (
          scrollPosition >= offsetTop &&
          scrollPosition < offsetTop + offsetHeight
        ) {
          currentSection = section.id;
          break;
        }
      }

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    // Initial check
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on Escape and restore focus
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
        lastFocusedElement.current?.focus?.();
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  // Move focus into mobile menu when opened
  useEffect(() => {
    if (isMobileMenuOpen) {
      setTimeout(() => {
        mobileMenuFirstButtonRef.current?.focus?.();
      }, 50);
    }
  }, [isMobileMenuOpen]);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const scrollToSection = useCallback((href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsMobileMenuOpen(false);
  }, []);

  return (
    <>
      <motion.nav
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-neutral-900/95 backdrop-blur-xl border-b border-neutral-800 shadow-2xl"
            : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={motionConfig.spring}
      >
        {/* Background glow effect */}
        {isScrolled && (
          <motion.div
            className="absolute inset-0 bg-linear-to-r from-accent-400/5 to-secondary-400/3 blur-xl -z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
        )}

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <motion.button
              type="button"
              className="flex items-start gap-3 cursor-pointer focus:outline-none"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection("#home")}
              aria-label="Go to home"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-primary-500 to-[#FFD166] shadow-lg">
                <Code2 className="h-6 w-6 text-black" />
              </div>
              <div className="flex flex-col items-start">
                <span className="text-xl font-bold text-white leading-tight">
                  Muzamil Shiraz
                </span>
                <span className="text-xs text-neutral-400 font-medium tracking-wide -mt-0.5">
                  Frontend Developer & UI Engineer
                </span>
              </div>
            </motion.button>

            {/* Desktop Navigation */}
            <div className="hidden lg:block">
              <div className="relative flex items-center gap-3">
                {navItems.map((item) => {
                  const isActive = activeSection === item.href.slice(1);
                  return (
                    <button
                      key={item.name}
                      onMouseEnter={() => setHoveredNav(item.name)}
                      onMouseLeave={() => setHoveredNav(null)}
                      onClick={() => scrollToSection(item.href)}
                      className="relative px-4 py-2 text-sm font-semibold transition-all duration-200 rounded-full overflow-hidden"
                      aria-current={isActive ? "page" : undefined}
                    >
                      {/* hover-follow pill (animates between buttons) */}
                      {hoveredNav === item.name && (
                        <motion.div
                          layoutId="nav-hover-pill"
                          className="absolute inset-0 m-0 rounded-full bg-white/3 backdrop-blur-sm"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 28,
                          }}
                        />
                      )}

                      {/* active pill (separate layoutId so active -> hover anims stay smooth) */}
                      {isActive && (
                        <motion.div
                          layoutId="nav-active-pill"
                          className="absolute inset-0 m-0 rounded-full bg-gradient-to-r from-[var(--color-accent-400)]/14 to-[var(--color-secondary-400)]/12 shadow-[0_10px_40px_rgba(124,58,237,0.06)]"
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{
                            type: "spring",
                            stiffness: 360,
                            damping: 30,
                          }}
                        />
                      )}

                      <motion.span
                        className={`relative z-10 ${
                          isActive ? "text-white" : "text-neutral-300"
                        }`}
                        animate={{
                          scale: isActive ? 1.03 : 1,
                          y: isActive ? -1 : 0,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 220,
                          damping: 20,
                        }}
                      >
                        {item.name}
                      </motion.span>
                    </button>
                  );
                })}

                <motion.button
                  onClick={() => scrollToSection("#contact")}
                  className="ml-3 relative px-6 py-3 bg-gradient-to-r from-[var(--color-primary-500)] to-[#FFD166] text-black font-semibold rounded-full shadow-lg overflow-hidden"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* subtle shimmer overlay */}
                  <motion.div
                    className="absolute left-0 top-0 h-full w-24 -translate-x-20 transform skew-x-12 bg-white/12 opacity-0"
                    animate={{ x: ["-120%", "120%"], opacity: [0, 0.25, 0] }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      ease: "linear",
                      delay: 0.6,
                    }}
                    aria-hidden
                  />
                  Hire Me
                </motion.button>
              </div>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => {
                if (!isMobileMenuOpen) {
                  lastFocusedElement.current = document.activeElement;
                }
                setIsMobileMenuOpen((v) => !v);
              }}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              className="p-2 text-neutral-400 hover:text-white lg:hidden"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div
            id="mobile-menu"
            className="fixed inset-0 z-40 bg-black/95 lg:hidden"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex h-full flex-col items-center justify-center space-y-6 p-8">
              {navItems.map((item, idx) => (
                <button
                  key={item.name}
                  ref={idx === 0 ? mobileMenuFirstButtonRef : null}
                  onClick={() => {
                    scrollToSection(item.href);
                  }}
                  className={`text-xl font-medium py-3 ${
                    activeSection === item.href.slice(1)
                      ? "text-primary-500"
                      : "text-neutral-400"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
