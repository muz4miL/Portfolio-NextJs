"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import Education from "./Education";

export default function Resume() {
  return (
    <section
      id="resume"
      className="relative min-h-screen overflow-hidden bg-radial-gradient px-4 py-20 sm:px-6 lg:px-8"
    >
      {/* Premium Background Elements - MATCHING HERO */}
      <div className="absolute inset-0 z-0">
        {/* Animated Gradient Orbs - EXACT HERO POSITIONS */}
        <motion.div
          className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-[var(--color-accent-400)]/10 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[var(--color-secondary-400)]/5 blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
        />

        {/* Subtle Grid - EXACT HERO STYLING */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(#00C6FB 1px, transparent 1px),
              linear-gradient(90deg, #00C6FB 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl pt-28 lg:pt-36">
        {/* Premium Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Premium Badge - MATCHING HERO */}
          <motion.div
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-neutral-900)]/80 backdrop-blur-sm border border-[var(--color-neutral-800)] px-4 py-2.5 text-sm font-semibold text-[var(--color-primary-500)] mb-8"
            whileHover={{
              scale: 1.05,
              backgroundColor: "rgba(252, 175, 23, 0.1)",
              borderColor: "rgba(252, 175, 23, 0.3)",
            }}
          >
            <motion.div
              animate={{ rotate: [0, 15, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles className="h-4 w-4" />
            </motion.div>
            Professional Journey
          </motion.div>

          {/* Main heading with gradient text */}
          <motion.h1
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            My{" "}
            <motion.span
              className="bg-gradient-to-r from-[var(--color-secondary-400)] to-[var(--color-accent-400)] bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ["0%", "100%", "0%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                backgroundSize: "200% 200%",
              }}
            >
              Resume
            </motion.span>
          </motion.h1>

          <motion.p
            className="text-lg text-[var(--color-neutral-400)] max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            A comprehensive overview of my professional experience and
            educational background
          </motion.p>
        </motion.div>

        <Education />
      </div>
    </section>
  );
}
