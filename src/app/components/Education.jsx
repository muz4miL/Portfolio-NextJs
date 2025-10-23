"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";

// Motion configuration - MATCHING HERO
const motionConfig = {
  spring: {
    type: "spring",
    stiffness: 100,
    damping: 20,
    mass: 0.5,
  },
};

const experience = [
  {
    title: "Frontend Developer",
    company: "Personal Projects",
    period: "Jun 2025 - Present",
    bullets: [
      "Built multiple React and Tailwind CSS projects with modern UI/UX",
      "Focused on responsive design and clean, maintainable code architecture",
      "Delivered high-performance web applications with exceptional user experiences",
    ],
  },
  {
    title: "AI Sprint Extensive Internship",
    company: "Brave Studios",
    period: "Aug 2024 - Sep 2024",
    bullets: [
      "Attended intensive workshops on AI and machine learning fundamentals",
      "Participated in interactive coding challenges and real-world problem solving",
      "Collaborated with peers on innovative AI-driven project concepts",
    ],
  },
];

const education = [
  {
    degree: "Bachelor of Computer Science",
    school: "Imsciences",
    period: "2023 - 2027",
    description:
      "Studying core CS concepts, software engineering, data structures & algorithms, and modern web development frameworks.",
  },
  {
    degree: "YES Exchange Program",
    school: "Centralia High School",
    period: "2019 - 2020",
    description:
      "Focused on leadership development, cross-cultural teamwork, and global perspective building.",
  },
  {
    degree: "Intermediate Computer Science",
    school: "Edwards College Peshawar",
    period: "2020 - 2022",
    description:
      "Acquired foundational understanding of Computer Science principles and programming fundamentals.",
  },
  {
    degree: "Matriculation",
    school: "LIMS",
    period: "2018 - 2020",
    description:
      "Completed Matriculation with focus on advanced science and mathematics curriculum.",
  },
];

export default function Education() {
  return (
    <div className="space-y-20">
      {/* Experience Section - Premium Design */}
      <section>
        <motion.div
          className="flex items-center gap-6 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4">
            <div className="h-0.5 w-12 bg-gradient-to-r from-[var(--color-primary-400)] to-transparent"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Experience
            </h2>
          </div>
          <div className="flex-1 h-px bg-gradient-to-r from-[var(--color-primary-400)] to-transparent opacity-50"></div>
        </motion.div>

        <div className="grid gap-8">
          {experience.map((item, idx) => (
            <motion.div
              key={idx}
              className="group relative overflow-hidden rounded-3xl border border-[var(--color-neutral-800)] bg-[var(--color-neutral-900)]/80 backdrop-blur-sm p-8 shadow-2xl transition-all duration-500 hover:border-[var(--color-primary-400)]/50"
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              {/* Gradient accent */}
              <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-[var(--color-primary-400)] to-[var(--color-primary-600)]"></div>

              {/* Background glow */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[var(--color-accent-400)]/5 to-[var(--color-secondary-400)]/3 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative z-10 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                <div className="flex-1">
                  <span className="inline-block px-4 py-2 text-sm font-semibold tracking-widest text-[var(--color-primary-400)] bg-[var(--color-primary-400)]/10 rounded-full uppercase mb-4 border border-[var(--color-primary-400)]/20">
                    {item.period}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-lg font-semibold text-[var(--color-primary-400)] mb-6">
                    {item.company}
                  </p>
                  <ul className="space-y-3">
                    {item.bullets.map((bullet, i) => (
                      <motion.li
                        key={i}
                        className="flex items-start gap-4 text-[var(--color-neutral-300)]"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                      >
                        <div className="w-2 h-2 rounded-full bg-[var(--color-primary-400)] mt-2 flex-shrink-0"></div>
                        <span>{bullet}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Education Section - Premium Design */}
      <section>
        <motion.div
          className="flex items-center gap-6 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="flex items-center gap-4">
            <div className="h-0.5 w-12 bg-gradient-to-r from-[var(--color-primary-400)] to-transparent"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Education
            </h2>
          </div>
          <div className="flex-1 h-px bg-gradient-to-r from-[var(--color-primary-400)] to-transparent opacity-50"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {education.map((item, idx) => (
            <motion.div
              key={idx}
              className="group relative overflow-hidden rounded-2xl border border-[var(--color-neutral-800)] bg-[var(--color-neutral-900)]/80 backdrop-blur-sm p-6 shadow-xl transition-all duration-500 hover:border-[var(--color-primary-400)]/50"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ scale: 1.03, y: -5 }}
            >
              {/* Background glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[var(--color-accent-400)]/5 to-[var(--color-secondary-400)]/3 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative z-10">
                <span className="inline-block px-3 py-1 text-xs font-semibold tracking-widest text-[var(--color-primary-400)] bg-[var(--color-primary-400)]/10 rounded-full uppercase mb-3 border border-[var(--color-primary-400)]/20">
                  {item.period}
                </span>
                <h3 className="text-xl font-bold text-white mb-2">
                  {item.degree}
                </h3>
                <p className="text-sm font-semibold text-[var(--color-primary-400)] mb-3">
                  {item.school}
                </p>
                <p className="text-[var(--color-neutral-300)] text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Premium CTA Button */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <motion.a
          href="/resume.pdf"
          className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-[var(--color-primary-500)] to-[#FFD166] px-8 py-4 font-bold text-black uppercase transition-all duration-300 hover:gap-4 hover:shadow-[0_0_30px_rgba(245,158,11,0.3)]"
          download
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span>Download CV</span>
          <motion.div
            initial={false}
            whileHover={{ x: 5 }}
            transition={motionConfig.spring}
          >
            <Download className="h-5 w-5" />
          </motion.div>
        </motion.a>
      </motion.div>
    </div>
  );
}
