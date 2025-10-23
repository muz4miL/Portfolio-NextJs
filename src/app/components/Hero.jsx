"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  ChevronRight,
  ArrowDown,
  Sparkles,
  Rocket,
  Monitor,
  Code,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useMemo, useEffect, useState } from "react";

// Optimized motion configuration
const motionConfig = {
  spring: {
    type: "spring",
    stiffness: 100,
    damping: 20,
    mass: 0.5,
  },
  gentle: {
    type: "spring",
    stiffness: 80,
    damping: 25,
    mass: 0.8,
  },
};

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: motionConfig.spring,
  },
};

const hoverScale = {
  scale: 1.05,
  transition: { duration: 0.2 },
};

const tapScale = {
  scale: 0.95,
  transition: { duration: 0.1 },
};

// Predefined particle data to avoid hydration mismatches
const PARTICLE_DATA = [
  {
    id: 0,
    size: 11.25,
    delay: 0.8,
    duration: 14,
    distance: 160,
    color: "from-cyan-400 to-blue-400",
  },
  {
    id: 1,
    size: 11.22,
    delay: 2.1,
    duration: 12,
    distance: 180,
    color: "from-purple-400 to-pink-400",
  },
  {
    id: 2,
    size: 6.21,
    delay: 1.3,
    duration: 16,
    distance: 140,
    color: "from-blue-400 to-purple-400",
  },
  {
    id: 3,
    size: 10.75,
    delay: 0.2,
    duration: 13,
    distance: 170,
    color: "from-cyan-400 to-blue-400",
  },
  {
    id: 4,
    size: 9.3,
    delay: 2.8,
    duration: 15,
    distance: 150,
    color: "from-purple-400 to-pink-400",
  },
  {
    id: 5,
    size: 6.93,
    delay: 1.7,
    duration: 11,
    distance: 190,
    color: "from-blue-400 to-purple-400",
  },
  {
    id: 6,
    size: 6.42,
    delay: 0.5,
    duration: 17,
    distance: 130,
    color: "from-cyan-400 to-blue-400",
  },
  {
    id: 7,
    size: 9.19,
    delay: 2.3,
    duration: 10,
    distance: 200,
    color: "from-purple-400 to-pink-400",
  },
];

const MOBILE_PARTICLE_DATA = [
  {
    id: 0,
    size: 8.5,
    delay: 0.8,
    duration: 14,
    distance: 120,
    color: "from-cyan-400 to-blue-400",
  },
  {
    id: 1,
    size: 7.2,
    delay: 2.1,
    duration: 12,
    distance: 140,
    color: "from-purple-400 to-pink-400",
  },
  {
    id: 2,
    size: 5.1,
    delay: 1.3,
    duration: 16,
    distance: 110,
    color: "from-blue-400 to-purple-400",
  },
  {
    id: 3,
    size: 6.8,
    delay: 0.2,
    duration: 13,
    distance: 130,
    color: "from-cyan-400 to-blue-400",
  },
];

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Wait for mount to avoid hydration issues
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Detect mobile device for performance optimizations
  useEffect(() => {
    if (!isMounted) return;

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, [isMounted]);

  // Optimized scroll function with error handling
  const scrollToSection = useCallback((id) => {
    try {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    } catch (error) {
      console.warn("Scroll error:", error);
    }
  }, []);

  // Use predefined particle data to avoid hydration mismatches
  const particles = useMemo(
    () => (isMobile ? MOBILE_PARTICLE_DATA : PARTICLE_DATA),
    [isMobile]
  );

  // Stats data
  const stats = useMemo(
    () => [
      { number: "5+", label: "Projects", icon: "🚀" },
      { number: "2+", label: "Months Exp", icon: "💼" },
      { number: "3", label: "Tech Stacks", icon: "⚡" },
    ],
    []
  );

  // Don't render particles until mounted to avoid hydration issues
  const shouldRenderParticles = isMounted && !shouldReduceMotion;

  return (
    <section
      id="home"
      className="relative min-h-[120vh] overflow-hidden bg-gradient-to-b from-[#0a0a0b] via-[#0f0f15] to-[#1a1a2a] px-4 py-8 sm:px-6 lg:px-8"
    >
      {/* Enhanced Background Elements for Seamless Transition */}
      <div className="absolute inset-0 z-0">
        {/* Main atmospheric gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a2a] via-[#151520] to-[#0f0f1a]" />
        {/* Ambient lighting - positioned to flow into About section */}
        <motion.div
          className="absolute -top-10 left-1/3 h-96 w-96 rounded-full bg-purple-600/10 blur-[100px]"
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  opacity: [0.05, 0.08, 0.05],
                  scale: [1, 1.1, 1],
                }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        />

        <motion.div
          className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-cyan-500/4 blur-[120px]"
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  opacity: [0.03, 0.06, 0.03],
                  scale: [1, 1.2, 1],
                }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2,
                }
          }
        />

        {/* Hero-specific orbs (reduced intensity) */}
        <motion.div
          className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-[var(--color-accent-400)]/5 blur-3xl"
          animate={
            shouldReduceMotion || isMobile
              ? undefined
              : {
                  scale: [1, 1.1, 1],
                  opacity: [0.08, 0.12, 0.08],
                }
          }
          transition={
            shouldReduceMotion || isMobile
              ? { duration: 0 }
              : {
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        />

        <motion.div
          className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[var(--color-secondary-400)]/3 blur-3xl"
          animate={
            shouldReduceMotion || isMobile
              ? undefined
              : {
                  scale: [1.1, 1, 1.1],
                  opacity: [0.03, 0.06, 0.03],
                }
          }
          transition={
            shouldReduceMotion || isMobile
              ? { duration: 0 }
              : {
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 3,
                }
          }
        />

        {/* Subtle Grid */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(#00C6FB 1px, transparent 1px),
              linear-gradient(90deg, #00C6FB 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl pt-28 lg:pt-32">
        <div className="grid grid-cols-1 gap-12 sm:gap-16 lg:grid-cols-2 lg:gap-20 xl:gap-32">
          {/* Left Column - Text Content */}
          <motion.div
            className="flex flex-col justify-center space-y-6 sm:space-y-8 text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Main Headline */}
            <motion.div variants={itemVariants}>
              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl xl:text-[4.5rem] leading-[0.95]">
                Crafting{" "}
                <motion.span
                  className="bg-gradient-to-r from-[var(--color-secondary-400)] to-[var(--color-accent-400)] bg-clip-text text-transparent"
                  animate={
                    shouldReduceMotion || isMobile
                      ? undefined
                      : { backgroundPositionX: ["0%", "100%", "0%"] }
                  }
                  transition={
                    shouldReduceMotion || isMobile
                      ? { duration: 0 }
                      : { duration: 5, repeat: Infinity, ease: "linear" }
                  }
                  style={{ backgroundSize: "200% 200%" }}
                >
                  Digital
                </motion.span>
                <br />
                Experiences That{" "}
                <motion.span
                  className="relative inline-block"
                  whileHover={
                    shouldReduceMotion || isMobile ? undefined : { scale: 1.02 }
                  }
                  transition={motionConfig.spring}
                >
                  <span className="bg-gradient-to-r from-[var(--color-primary-500)] to-[#FFD166] bg-clip-text text-transparent">
                    Convert
                  </span>
                  <motion.span
                    className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[var(--color-primary-500)] to-[#FFD166] rounded-full"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { delay: 1.2, duration: 0.8, ease: "easeOut" }
                    }
                  />
                </motion.span>
              </h1>
            </motion.div>

            {/* Supporting Text */}
            <motion.p
              className="text-base leading-relaxed text-[var(--color-neutral-300)] sm:text-lg md:text-xl lg:max-w-lg"
              variants={itemVariants}
            >
              I build performant, accessible web applications with React,
              Next.js, and Tailwind CSS. Currently crafting exceptional user
              experiences while pursuing Computer Science.
            </motion.p>

            {/* CTA Buttons - Stack on mobile */}
            <motion.div
              className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:justify-center lg:justify-start"
              variants={itemVariants}
            >
              <motion.button
                onClick={() => scrollToSection("projects")}
                className="group relative flex items-center justify-center gap-3 rounded-full bg-[var(--color-primary-500)] px-6 py-3 sm:px-8 sm:py-4 font-semibold text-black transition-all duration-300 hover:bg-[#FFD166] min-h-[3rem] sm:min-h-[3.5rem]"
                whileHover={
                  shouldReduceMotion || isMobile ? undefined : hoverScale
                }
                whileTap={shouldReduceMotion || isMobile ? undefined : tapScale}
              >
                <span>View My Work</span>
                <motion.div
                  initial={false}
                  whileHover={
                    shouldReduceMotion || isMobile ? undefined : { x: 5 }
                  }
                  transition={motionConfig.spring}
                >
                  <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                </motion.div>
              </motion.button>

              <motion.button
                onClick={() => scrollToSection("contact")}
                className="group flex items-center justify-center gap-3 rounded-full border border-[var(--color-secondary-400)] bg-transparent px-6 py-3 sm:px-8 sm:py-4 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-[var(--color-accent-400)] hover:bg-[var(--color-accent-400)]/10 min-h-[3rem] sm:min-h-[3.5rem]"
                whileHover={
                  shouldReduceMotion || isMobile ? undefined : hoverScale
                }
                whileTap={shouldReduceMotion || isMobile ? undefined : tapScale}
              >
                Get In Touch
                <motion.div
                  animate={
                    shouldReduceMotion || isMobile
                      ? undefined
                      : { y: [0, 4, 0] }
                  }
                  transition={
                    shouldReduceMotion || isMobile
                      ? { duration: 0 }
                      : { duration: 2, repeat: Infinity }
                  }
                >
                  <ArrowDown className="h-4 w-4 sm:h-5 sm:w-5" />
                </motion.div>
              </motion.button>
            </motion.div>

            {/* Enhanced Stats Row - Centered & Premium */}
            <motion.div
              className="grid grid-cols-3 gap-3 sm:gap-4 pt-8 sm:pt-12 text-center"
              variants={itemVariants}
            >
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  className="group relative"
                  whileHover={
                    shouldReduceMotion || isMobile
                      ? undefined
                      : { scale: 1.05, y: -2 }
                  }
                  transition={motionConfig.spring}
                >
                  {/* Background Glow */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-purple-500/10 blur-sm group-hover:from-cyan-500/15 group-hover:to-purple-500/15 transition-all duration-300" />

                  {/* Main Card */}
                  <div className="relative rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 p-4 sm:p-5 transition-all duration-300 group-hover:bg-white/10 group-hover:border-cyan-400/30">
                    {/* Icon */}
                    <div className="flex justify-center mb-2">
                      <div className="rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 p-2">
                        {stat.icon === "🚀" && (
                          <Rocket className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                        )}
                        {stat.icon === "💼" && (
                          <Monitor className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                        )}
                        {stat.icon === "⚡" && (
                          <Zap className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                        )}
                      </div>
                    </div>

                    {/* Number */}
                    <div className="text-xl sm:text-2xl font-bold text-white mb-1">
                      {stat.number}
                    </div>

                    {/* Label */}
                    <div className="text-xs sm:text-sm text-[var(--color-neutral-300)] font-medium uppercase tracking-wide">
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Optimized for Mobile */}
          <motion.div
            className="relative flex items-start justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : {
                    ...motionConfig.spring,
                    delay: 0.6,
                  }
            }
          >
            <div className="relative">
              {/* Responsive container */}
              <div className="relative h-64 w-64 xs:h-72 xs:w-72 sm:h-80 sm:w-80 md:h-96 md:w-96 -mt-4 sm:-mt-6 lg:-mt-12">
                {/* Reduced glow effects on mobile */}
                <motion.div
                  className="absolute inset-0 rounded-full blur-2xl sm:blur-3xl"
                  style={{
                    background:
                      "radial-gradient(circle at center, rgba(124, 58, 237, 0.4) 0%, rgba(0, 198, 251, 0.3) 30%, rgba(236, 72, 153, 0.25) 50%, transparent 80%)",
                  }}
                  animate={
                    shouldReduceMotion || isMobile
                      ? undefined
                      : {
                          opacity: [0.3, 0.6, 0.3],
                          scale: [1, 1.2, 1],
                        }
                  }
                  transition={
                    shouldReduceMotion || isMobile
                      ? { duration: 0 }
                      : {
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }
                  }
                />

                {/* Simplified rings for mobile */}
                {!isMobile && (
                  <>
                    {/* Ring 1: Outer Neon Ring */}
                    <motion.div
                      className="absolute inset-0 rounded-full border-4 border-transparent p-2 mix-blend-screen opacity-90 blur-[1px]"
                      style={{
                        background:
                          "conic-gradient(from 0deg, #00f2fe, #7c3aed, #ff00ff, #00f2fe)",
                        filter: "drop-shadow(0 0 20px rgba(0, 242, 254, 0.6))",
                      }}
                      animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { duration: 15, repeat: Infinity, ease: "linear" }
                      }
                    />

                    {/* Ring 2: Middle Electric Ring */}
                    <motion.div
                      className="absolute inset-6 rounded-full border-[4px] border-transparent mix-blend-screen blur-[2px]"
                      style={{
                        background:
                          "conic-gradient(from 180deg, #ff00ff, #00f2fe, #7c3aed, #ff00ff)",
                        filter: "drop-shadow(0 0 25px rgba(255, 0, 255, 0.7))",
                      }}
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : {
                              rotate: -360,
                              opacity: [0.7, 1, 0.7],
                              scale: [1, 1.05, 1],
                            }
                      }
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : {
                              rotate: {
                                duration: 12,
                                repeat: Infinity,
                                ease: "linear",
                              },
                              opacity: {
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                              },
                              scale: {
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut",
                              },
                            }
                      }
                    />
                  </>
                )}

                {/* Optimized particles - only render after mount */}
                {shouldRenderParticles &&
                  particles.map((particle) => (
                    <motion.div
                      key={particle.id}
                      className={`absolute rounded-full bg-gradient-to-r ${particle.color} blur-sm`}
                      style={{
                        width: `${particle.size}px`,
                        height: `${particle.size}px`,
                        left: "50%",
                        top: "50%",
                        marginLeft: `-${particle.size / 2}px`,
                        marginTop: `-${particle.size / 2}px`,
                        filter: `drop-shadow(0 0 8px ${
                          particle.color.includes("cyan")
                            ? "rgba(0, 242, 254, 0.8)"
                            : particle.color.includes("purple")
                            ? "rgba(124, 58, 237, 0.8)"
                            : "rgba(255, 0, 255, 0.8)"
                        })`,
                      }}
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : {
                              rotate: 360,
                              x: [
                                0,
                                particle.distance,
                                0,
                                -particle.distance,
                                0,
                              ],
                              y: [
                                0,
                                -particle.distance,
                                0,
                                particle.distance,
                                0,
                              ],
                              opacity: [0, 1, 0.8, 1, 0],
                              scale: [0.8, 1.2, 1, 1.2, 0.8],
                            }
                      }
                      transition={{
                        duration: particle.duration,
                        repeat: Infinity,
                        ease: "linear",
                        delay: particle.delay,
                      }}
                    />
                  ))}

                {/* Reduced overlay effects on mobile */}
                {!isMobile && (
                  <>
                    <div className="absolute inset-4 rounded-full bg-gradient-to-br from-purple-500/20 via-blue-500/25 to-pink-500/20 blur-md mix-blend-overlay" />
                    <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-cyan-500/15 to-purple-500/15 blur-lg mix-blend-screen" />
                  </>
                )}

                {/* Main Profile Image Container */}
                <div className="relative z-50 h-full w-full rounded-full p-3 sm:p-4">
                  <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-white/30 bg-[var(--color-neutral-800)] shadow-2xl backdrop-blur-sm">
                    <Image
                      src="/myImage2.png"
                      alt="Muzamil Shiraz"
                      fill
                      className="object-cover"
                      priority
                      sizes="(max-width: 640px) 256px, (max-width: 768px) 320px, 384px"
                    />
                    {/* Reduced inner effects on mobile */}
                    {!isMobile && (
                      <>
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/10 via-transparent to-cyan-400/15 mix-blend-overlay" />
                        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-purple-400/5 to-transparent mix-blend-screen" />
                      </>
                    )}
                    <div className="absolute inset-0 rounded-full ring-1 sm:ring-2 ring-white/20 ring-inset" />
                  </div>
                </div>

                {/* Floating Elements - Reduced on mobile */}
                {!isMobile ? (
                  <>
                    {/* Desktop floating elements */}
                    <motion.div
                      className="absolute -right-6 -top-6 z-50 rounded-2xl bg-[var(--color-neutral-900)]/90 backdrop-blur-lg p-4 shadow-2xl border border-cyan-400/50"
                      style={{
                        filter: "drop-shadow(0 0 15px rgba(0, 242, 254, 0.6))",
                      }}
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : {
                              y: [0, -25, 0],
                              x: [0, 8, 0],
                              rotate: [0, -12, 0],
                            }
                      }
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { duration: 6, repeat: Infinity, ease: "easeInOut" }
                      }
                      whileHover={
                        shouldReduceMotion
                          ? undefined
                          : {
                              scale: 1.3,
                              rotate: -15,
                              backgroundColor: "rgba(0, 242, 254, 0.2)",
                            }
                      }
                    >
                      <Rocket className="h-6 w-6 text-cyan-400" />
                    </motion.div>

                    <motion.div
                      className="absolute -bottom-6 -left-6 rounded-2xl bg-[var(--color-neutral-900)]/90 backdrop-blur-lg p-4 shadow-2xl border border-purple-400/50"
                      style={{
                        filter: "drop-shadow(0 0 15px rgba(124, 58, 237, 0.6))",
                      }}
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : { y: [0, 20, 0], rotate: [0, 10, 0] }
                      }
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : {
                              duration: 5,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: 2,
                            }
                      }
                      whileHover={
                        shouldReduceMotion
                          ? undefined
                          : {
                              scale: 1.25,
                              rotate: 15,
                              backgroundColor: "rgba(124, 58, 237, 0.2)",
                            }
                      }
                    >
                      <Monitor className="h-6 w-6 text-purple-400" />
                    </motion.div>
                  </>
                ) : (
                  <>
                    {/* Mobile floating elements - simplified */}
                    <motion.div
                      className="absolute -right-4 -top-4 z-50 rounded-xl bg-[var(--color-neutral-900)]/90 backdrop-blur-lg p-2 shadow-xl border border-cyan-400/50"
                      animate={
                        shouldReduceMotion ? undefined : { y: [0, -10, 0] }
                      }
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { duration: 4, repeat: Infinity, ease: "easeInOut" }
                      }
                    >
                      <Rocket className="h-4 w-4 text-cyan-400" />
                    </motion.div>

                    <motion.div
                      className="absolute -bottom-4 -left-4 rounded-xl bg-[var(--color-neutral-900)]/90 backdrop-blur-lg p-2 shadow-xl border border-purple-400/50"
                      animate={
                        shouldReduceMotion ? undefined : { y: [0, 10, 0] }
                      }
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : {
                              duration: 4,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: 2,
                            }
                      }
                    >
                      <Monitor className="h-4 w-4 text-purple-400" />
                    </motion.div>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator with Mouse Icon - Moved Lower */}
      <motion.div
        className="absolute bottom-1 sm:bottom-2 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={
          shouldReduceMotion ? { duration: 0 } : { delay: 2, duration: 0.8 }
        }
      >
        <motion.div
          className="flex cursor-pointer flex-col items-center gap-3 text-[var(--color-neutral-400)] transition-colors hover:text-[var(--color-primary-500)]"
          onClick={() => scrollToSection("about")}
          animate={
            shouldReduceMotion || isMobile ? undefined : { y: [0, 8, 0] }
          }
          transition={
            shouldReduceMotion || isMobile
              ? { duration: 0 }
              : { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }
          whileHover={
            shouldReduceMotion || isMobile ? undefined : { scale: 1.1 }
          }
        >
          {/* Mouse Icon */}
          <motion.div
            className="w-6 h-10 border-2 border-current rounded-full flex justify-center relative"
            animate={
              shouldReduceMotion || isMobile
                ? undefined
                : {
                    borderColor: [
                      "rgba(255,255,255,0.4)",
                      "rgba(252,175,23,0.8)",
                      "rgba(255,255,255,0.4)",
                    ],
                  }
            }
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              className="w-1 h-2 bg-current rounded-full absolute top-2"
              animate={
                shouldReduceMotion || isMobile ? undefined : { y: [0, 12, 0] }
              }
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
          <span className="text-xs sm:text-sm font-medium tracking-wide">
            Scroll to explore
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
