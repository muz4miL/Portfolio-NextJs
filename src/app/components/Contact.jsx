"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  MessageCircle,
  MapPin,
  Phone,
  Mail,
  FileText,
} from "lucide-react";

const contactItems = [
  {
    icon: MapPin,
    title: "LOCATION",
    value: "Peshawar, Pakistan",
  },
  {
    icon: Phone,
    title: "PHONE",
    value: "+92 311-0533665",
  },
  {
    icon: Mail,
    title: "EMAIL",
    value: "shirazmuzamil2@gmail.com",
  },
  {
    icon: FileText,
    title: "RESUME",
    value: "Download PDF",
    isLink: true,
  },
];

const socialLinks = [
  {
    name: "GitHub",
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
    url: "https://github.com/muz4miL",
  },
  {
    name: "LinkedIn",
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    url: "https://www.linkedin.com/in/muz4mil9/",
  },
  {
    name: "Twitter",
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
      </svg>
    ),
    url: "https://x.com/muzamil_sh74488",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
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
        {/* Premium Header Section */}
        <motion.div
          className="relative mb-20 flex flex-col items-center justify-center"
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
            Get In Touch
          </motion.div>

          {/* Main heading with gradient text */}
          <div className="relative z-10 text-center">
            <motion.h2
              className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Let's{" "}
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
                Connect
              </motion.span>
            </motion.h2>
            <motion.p
              className="mx-auto max-w-2xl text-lg text-[var(--color-neutral-400)]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Ready to bring your ideas to life? Let's collaborate and create
              something extraordinary together.
            </motion.p>
          </div>
        </motion.div>

        {/* Contact Cards Grid - Premium Design */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {contactItems.map((item, idx) => (
            <motion.div
              key={idx}
              className="group relative overflow-hidden rounded-3xl border border-[var(--color-neutral-800)] bg-[var(--color-neutral-900)]/80 backdrop-blur-sm p-6 shadow-2xl transition-all duration-500 hover:border-[var(--color-primary-400)]/50"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              {/* Gradient top border */}
              <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-[var(--color-primary-400)] to-[var(--color-primary-600)]"></div>

              {/* Background glow */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[var(--color-accent-400)]/5 to-[var(--color-secondary-400)]/3 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative z-10">
                {/* Icon */}
                <motion.div
                  className="mb-4 p-3 w-fit rounded-xl bg-[var(--color-neutral-800)] text-[var(--color-primary-400)] group-hover:bg-[var(--color-primary-400)] group-hover:text-black transition-all duration-300 border border-[var(--color-neutral-700)]"
                  whileHover={{ rotate: 15, scale: 1.1 }}
                  transition={motionConfig.spring}
                >
                  <item.icon className="h-6 w-6" />
                </motion.div>

                {/* Content */}
                <h3 className="text-sm font-semibold tracking-widest text-[var(--color-neutral-400)] uppercase mb-2">
                  {item.title}
                </h3>

                {item.isLink ? (
                  <motion.a
                    href="/resume.pdf"
                    className="text-lg font-medium text-white hover:text-[var(--color-primary-400)] transition-colors duration-300 block"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 5 }}
                  >
                    {item.value}
                  </motion.a>
                ) : (
                  <p className="text-lg font-medium text-white">{item.value}</p>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="inline-flex flex-col items-center gap-6">
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              Ready to start a project?
            </h3>
            <motion.a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdPZgCiJvBSrnAMkgdPa2sFFSliTE-KQKRwI9lEtTCf_Ci1zw/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-[var(--color-primary-500)] px-8 py-4 font-bold text-black transition-all duration-300 hover:gap-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Start Conversation</span>
              <motion.div
                initial={false}
                whileHover={{ x: 5 }}
                transition={motionConfig.spring}
              >
                <MessageCircle className="h-5 w-5" />
              </motion.div>
            </motion.a>
          </div>
        </motion.div>

        {/* Social Links - Premium Design */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <p className="text-[var(--color-neutral-400)] mb-8 tracking-widest text-sm uppercase">
            Follow My Journey
          </p>
          <div className="flex justify-center gap-4">
            {socialLinks.map((social, idx) => (
              <motion.a
                key={idx}
                href={social.url}
                className="group relative flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--color-neutral-800)] bg-[var(--color-neutral-900)]/80 backdrop-blur-sm text-[var(--color-primary-400)] transition-all duration-300 hover:border-[var(--color-primary-400)] hover:bg-[var(--color-primary-400)] hover:text-black"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 + idx * 0.1 }}
                whileHover={{ scale: 1.1, y: -5 }}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="h-px w-full max-w-2xl mx-auto bg-gradient-to-r from-transparent via-[var(--color-neutral-700)] to-transparent mb-8"></div>
          <p className="text-[var(--color-neutral-500)] text-sm">
            © 2025 Muzamil Shiraz. All rights reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// Motion configuration - MATCHING HERO
const motionConfig = {
  spring: {
    type: "spring",
    stiffness: 100,
    damping: 20,
    mass: 0.5,
  },
};
