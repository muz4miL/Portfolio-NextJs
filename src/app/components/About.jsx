"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Code2,
  Layout,
  Zap,
  MapPin,
  Calendar,
  User,
  BookOpen,
  Languages,
  Cpu,
  Target,
  Sparkles,
  Globe,
  Rocket,
} from "lucide-react";
import Image from "next/image";
import TechPill from "./TechPill";
import FeatureCard from "./FeatureCard";

// Motion configuration - MATCHING YOUR HERO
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

const skills = [
  { name: "React", level: 90 },
  { name: "JavaScript (ES6+)", level: 85 },
  { name: "Tailwind CSS", level: 80 },
  { name: "HTML5 & CSS3", level: 80 },
  { name: "Python", level: 70 },
  { name: "Git & GitHub", level: 70 },
  { name: "SQL", level: 50 },
];

const detailItems = [
  {
    icon: User,
    label: "Profile",
    value: "Frontend Developer (React + Tailwind)",
  },
  { icon: Cpu, label: "Domain", value: "Web Frontend Development, UI/UX" },
  {
    icon: BookOpen,
    label: "Education",
    value: "Bachelor of Computer Science (2027)",
  },
  {
    icon: Languages,
    label: "Languages",
    value: "English, Urdu, Pushto, Punjabi & Persian",
  },
  {
    icon: Code2,
    label: "Tech Stack",
    value: "React, Tailwind CSS, JavaScript (ES6+)",
  },
  {
    icon: Target,
    label: "Core Strengths",
    value: "Problem-Solving, Communication, Leadership",
  },
];

export default function AboutMe() {
  // Mouse parallax for profile card - MATCHING HERO
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, motionConfig.gentle);
  const springY = useSpring(mouseY, motionConfig.gentle);
  const rotateX = useTransform(springY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-5, 5]);

  const handleMouseMove = (event) => {
    const { clientX, clientY } = event;
    const { left, top, width, height } =
      event.currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  return (
    <section
      id="about"
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#0f0f1a] via-[#0a0a15] to-[#0a0a0b] px-4 py-20 sm:px-6 lg:px-8"
    >
      {/* Consistent Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Main atmospheric gradient matching Hero */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f1a] via-[#0a0a15] to-[#0a0a0b]" />{" "}
        {/* Ambient lighting that continues from Hero */}
        <motion.div
          className="absolute top-0 left-1/4 h-80 w-80 rounded-full bg-purple-600/8 blur-[100px]"
          animate={{
            opacity: [0.04, 0.07, 0.04],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -bottom-20 right-1/3 h-96 w-96 rounded-full bg-cyan-500/4 blur-[120px]"
          animate={{
            opacity: [0.02, 0.05, 0.02],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
        {/* About-specific orbs (matching Hero intensity) */}
        <motion.div
          className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-[var(--color-accent-400)]/5 blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.08, 0.12, 0.08],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[var(--color-secondary-400)]/3 blur-3xl"
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.03, 0.06, 0.03],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
        />
        {/* Consistent Grid */}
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

      <div className="relative z-10 mx-auto max-w-7xl pt-28 lg:pt-36">
        {/* Header Section */}
        <motion.div
          className="relative mb-20 flex flex-col items-center justify-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Premium Badge - EXACT HERO STYLING */}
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
            My Journey & Expertise
          </motion.div>

          {/* Main heading */}
          <div className="relative z-10 text-center">
            <motion.h2
              className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              About{" "}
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
                Me
              </motion.span>
            </motion.h2>
            <motion.p
              className="mx-auto max-w-2xl text-lg text-[var(--color-neutral-400)]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Crafting digital experiences with precision and passion
            </motion.p>
          </div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2 lg:gap-20 xl:gap-32">
          {/* Left Column: About Text & Details */}
          <div className="flex flex-col justify-center space-y-8">
            {/* About Description */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.p
                className="text-lg leading-relaxed text-[var(--color-neutral-300)]"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                I'm a Computer Science undergraduate and{" "}
                <span className="bg-gradient-to-r from-[var(--color-primary-500)] to-[#FFD166] bg-clip-text text-transparent font-semibold">
                  passionate frontend developer
                </span>{" "}
                with a growing focus on React and Tailwind CSS. Over the past
                months, I've built real-world projects that solve actual
                problems.
              </motion.p>

              <motion.p
                className="text-lg leading-relaxed text-[var(--color-neutral-300)]"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                My background in teaching and leadership has given me strong
                communication and problem-solving skills, and my{" "}
                <span className="bg-gradient-to-r from-[var(--color-primary-500)] to-[#FFD166] bg-clip-text text-transparent font-semibold">
                  year-long exchange program in the United States
                </span>{" "}
                taught me adaptability and global perspective.
              </motion.p>

              <motion.p
                className="text-lg leading-relaxed text-[var(--color-neutral-300)]"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                I'm committed to growing into a{" "}
                <span className="bg-gradient-to-r from-[var(--color-primary-500)] to-[#FFD166] bg-clip-text text-transparent font-semibold">
                  full-stack developer
                </span>{" "}
                while creating exceptional digital experiences that users love.
              </motion.p>
            </motion.div>

            {/* Details Grid */}
            <motion.div
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {detailItems.map((item, idx) => (
                <motion.div
                  key={idx}
                  className="rounded-2xl bg-[var(--color-neutral-900)]/80 backdrop-blur-sm border border-[var(--color-neutral-800)] p-4 transition-all duration-300 hover:border-[var(--color-primary-500)]/50 hover:bg-[var(--color-neutral-900)]/90"
                  whileHover={{ y: -5, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <motion.div
                      whileHover={{ rotate: 15, scale: 1.1 }}
                      transition={motionConfig.spring}
                    >
                      <item.icon className="h-4 w-4 text-[var(--color-primary-500)]" />
                    </motion.div>
                    <span className="text-sm font-bold tracking-wide text-[var(--color-primary-500)] uppercase">
                      {item.label}
                    </span>
                  </div>
                  <span className="block text-sm leading-relaxed text-[var(--color-neutral-300)]">
                    {item.value}
                  </span>
                </motion.div>
              ))}

              {/* Interests Card */}
              <motion.div
                className="rounded-2xl bg-[var(--color-neutral-900)]/80 backdrop-blur-sm border border-[var(--color-neutral-800)] p-4 transition-all duration-300 hover:border-[var(--color-primary-500)]/50 hover:bg-[var(--color-neutral-900)]/90 sm:col-span-2"
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <motion.div
                    animate={{ rotate: [0, 10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <Globe className="h-4 w-4 text-[var(--color-primary-500)]" />
                  </motion.div>
                  <span className="text-sm font-bold tracking-wide text-[var(--color-primary-500)] uppercase">
                    Interests & Passions
                  </span>
                </div>
                <span className="block text-sm leading-relaxed text-[var(--color-neutral-300)]">
                  Coding Innovation, Music Composition, Travel Photography,
                  Teaching, Cultural Exploration
                </span>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column: Profile Card & Skills */}
          <div className="flex flex-col gap-8">
            {/* Premium Profile Card */}
            <motion.div
              className="relative rounded-3xl border border-[var(--color-neutral-800)] bg-[var(--color-neutral-900)]/80 backdrop-blur-sm p-8 shadow-2xl"
              initial={{ opacity: 0, x: 50, rotateY: 15 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => {
                mouseX.set(0);
                mouseY.set(0);
              }}
              style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }}
            >
              {/* Profile Glow Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[var(--color-accent-400)]/10 to-[var(--color-secondary-400)]/5 blur-xl" />

              <div className="relative z-10 flex flex-col items-center gap-6 sm:flex-row sm:items-start">
                {/* Avatar with floating animation */}
                <motion.div
                  className="relative"
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <div className="relative h-32 w-32 rounded-2xl border-2 border-[var(--color-primary-500)]/50 bg-gradient-to-br from-[var(--color-neutral-800)] to-[var(--color-neutral-900)] p-1 shadow-lg">
                    <div className="relative h-full w-full overflow-hidden rounded-xl">
                      <Image
                        src="/myImage.png"
                        alt="Muzamil Shiraz"
                        fill
                        className="object-cover"
                        priority
                        sizes="(max-width: 768px) 128px, 128px"
                      />
                    </div>
                  </div>
                  {/* Online Indicator */}
                  <motion.div
                    className="absolute -right-2 -bottom-2 rounded-full bg-green-500 p-2 ring-2 ring-black"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <div className="h-3 w-3 rounded-full bg-green-400"></div>
                  </motion.div>
                </motion.div>

                <div className="flex flex-col gap-4 text-center sm:text-left">
                  <motion.h3
                    className="text-2xl font-bold text-white"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                  >
                    Muzamil Shiraz
                  </motion.h3>
                  <div className="space-y-3">
                    <motion.p
                      className="text-sm flex items-center gap-2 justify-center sm:justify-start"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.6 }}
                    >
                      <User className="h-4 w-4 text-[var(--color-primary-500)]" />
                      <span className="text-[var(--color-neutral-300)]">
                        Frontend Developer
                      </span>
                    </motion.p>
                    <motion.p
                      className="text-sm flex items-center gap-2 justify-center sm:justify-start"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.7 }}
                    >
                      <Calendar className="h-4 w-4 text-[var(--color-primary-500)]" />
                      <span className="text-[var(--color-neutral-300)]">
                        2+ months hands-on experience
                      </span>
                    </motion.p>
                    <motion.p
                      className="text-sm flex items-center gap-2 justify-center sm:justify-start"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.8 }}
                    >
                      <MapPin className="h-4 w-4 text-[var(--color-primary-500)]" />
                      <span className="text-[var(--color-neutral-300)]">
                        Peshawar, Pakistan
                      </span>
                    </motion.p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Skills Section */}
            <motion.div
              className="rounded-3xl border border-[var(--color-neutral-800)] bg-[var(--color-neutral-900)]/80 backdrop-blur-sm p-8 shadow-2xl"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <motion.h3
                className="mb-6 text-xl font-bold text-[var(--color-primary-500)] flex items-center gap-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                <Code2 className="h-5 w-5" />
                Technical Skills
              </motion.h3>

              <div className="space-y-5 mb-6">
                {skills.map((skill, i) => (
                  <motion.div
                    key={i}
                    className="group"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7 + i * 0.1 }}
                  >
                    <div className="mb-2 flex justify-between">
                      <span className="text-sm font-semibold tracking-wide text-white uppercase transition-colors group-hover:text-[var(--color-primary-400)]">
                        {skill.name}
                      </span>
                      <span className="text-sm font-semibold text-[var(--color-primary-500)]">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-neutral-700)]">
                      <motion.div
                        className="h-2 rounded-full bg-gradient-to-r from-[var(--color-primary-400)] to-[var(--color-primary-500)]"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1.5,
                          delay: 0.8 + i * 0.1,
                          ease: "easeOut",
                        }}
                        style={{
                          boxShadow: "0 0 10px rgba(245, 158, 11, 0.5)",
                        }}
                      ></motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* TechPills Section */}
              <div className="pt-6 border-t border-[var(--color-neutral-700)]">
                <h4 className="mb-4 text-sm font-semibold text-[var(--color-neutral-300)] uppercase flex items-center gap-2">
                  <Rocket className="h-4 w-4" />
                  Technologies I Use
                </h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    "React",
                    "JavaScript",
                    "Tailwind",
                    "NextJS",
                    "Python",
                    "Git",
                    "HTML5",
                    "CSS3",
                  ].map((tech, index) => (
                    <motion.div
                      key={tech}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 1 + index * 0.1 }}
                    >
                      <TechPill name={tech} />
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Feature Cards Section */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <motion.h3
            className="mb-12 text-3xl font-bold text-white text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
          >
            What I{" "}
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
              Bring
            </motion.span>
          </motion.h3>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <FeatureCard
              icon={Code2}
              title="Clean Code"
              description="Writing maintainable, scalable code with best practices and modern patterns."
              index={0}
            />
            <FeatureCard
              icon={Layout}
              title="UI/UX Focus"
              description="Creating intuitive, accessible interfaces that users love to interact with."
              index={1}
            />
            <FeatureCard
              icon={Zap}
              title="Performance"
              description="Optimizing for speed and efficiency across all devices and network conditions."
              index={2}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
