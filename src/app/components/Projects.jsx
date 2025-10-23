"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  ExternalLink,
  Github,
  Star,
  ArrowRight,
  Sparkles,
  Zap,
  Code2,
  Eye,
} from "lucide-react";
import ProjectCard from "./ProjectCard";
import Modal from "./Modal";
import { projects } from "../data/projects";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");

  const featuredProjects = projects.filter((project) => project.featured);
  const otherProjects = projects.filter((project) => !project.featured);

  const handleQuickView = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <section
      id="projects"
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
            Crafted with Passion & Precision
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
                Projects
              </motion.span>
            </motion.h2>
            <motion.p
              className="mx-auto max-w-2xl text-lg text-[var(--color-neutral-400)]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Each project is a unique story of problem-solving, innovation, and
              technical excellence
            </motion.p>
          </div>

          {/* Live Stats Counter */}
          <motion.div
            className="mt-12 flex justify-center gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            {[
              { number: projects.length, label: "Projects" },
              { number: "5K+", label: "Lines of Code" },
              { number: "100%", label: "Custom Built" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.div
                  className="text-2xl font-bold text-[var(--color-primary-500)] sm:text-3xl"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.1, type: "spring" }}
                >
                  {stat.number}
                </motion.div>
                <div className="text-sm text-[var(--color-neutral-500)] mt-1 font-medium tracking-wide">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Enhanced Featured Projects */}
        <div className="relative z-10 mx-auto mb-32">
          {/* Section Label */}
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
                Featured Projects
              </h2>
            </div>
            <div className="flex-1 h-px bg-gradient-to-r from-[var(--color-primary-400)] to-transparent opacity-50"></div>
          </motion.div>

          {/* Featured Projects Grid */}
          <motion.div
            className="grid gap-8 lg:grid-cols-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className="group relative overflow-hidden rounded-3xl border border-[var(--color-neutral-800)] bg-[var(--color-neutral-900)]/80 backdrop-blur-sm p-8 shadow-2xl"
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.2,
                  type: "spring",
                  stiffness: 80,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                  borderColor: "var(--color-primary-500)",
                }}
              >
                {/* Featured Badge */}
                <motion.div
                  className="absolute left-6 top-6 z-20"
                  initial={{ scale: 0, rotate: -45 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  transition={{ delay: index * 0.3 + 0.5, type: "spring" }}
                >
                  <motion.span
                    className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--color-primary-500)] to-[#FFD166] px-4 py-2 text-xs font-bold text-black shadow-lg"
                    whileHover={{ scale: 1.1, y: -2 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <motion.div
                      animate={{ rotate: [0, 15, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                    >
                      <Star className="h-3 w-3 fill-current" />
                    </motion.div>
                    Featured Project
                  </motion.span>
                </motion.div>

                {/* Project Preview */}
                <div className="relative aspect-video overflow-hidden rounded-2xl mb-6">
                  {/* Background Glow */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[var(--color-accent-400)]/10 to-[var(--color-secondary-400)]/5 blur-xl" />

                  {/* Project Title Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      className="text-center"
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      transition={{ delay: index * 0.2 + 0.3 }}
                    >
                      <div className="text-4xl font-bold text-white mb-2 drop-shadow-lg">
                        {project.title}
                      </div>
                      <div className="text-[var(--color-neutral-400)] text-sm">
                        Interactive Preview
                      </div>
                    </motion.div>
                  </div>

                  {/* Hover Overlay */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center gap-4 bg-black/80 backdrop-blur-sm opacity-0 group-hover:opacity-100"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.button
                      onClick={() => handleQuickView(project)}
                      className="group relative flex items-center gap-2 rounded-full bg-[var(--color-primary-500)] px-6 py-3 font-semibold text-black"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Eye className="h-4 w-4" />
                      Quick View
                    </motion.button>

                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black transition-all hover:bg-[var(--color-neutral-200)]"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <ExternalLink className="h-5 w-5" />
                    </motion.a>
                  </motion.div>
                </div>

                {/* Content Section */}
                <div className="space-y-4">
                  <motion.h3
                    className="text-2xl font-bold text-white"
                    whileHover={{
                      color: "var(--color-primary-500)",
                      x: 5,
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    {project.title}
                  </motion.h3>

                  <motion.p
                    className="text-[var(--color-neutral-400)] leading-relaxed"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: index * 0.2 + 0.4 }}
                  >
                    {project.shortDescription}
                  </motion.p>

                  {/* Technologies */}
                  <motion.div
                    className="flex flex-wrap gap-2"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: index * 0.2 + 0.5 }}
                  >
                    {project.technologies.slice(0, 4).map((tech, techIndex) => (
                      <motion.span
                        key={tech}
                        className="rounded-full bg-[var(--color-neutral-800)] px-3 py-1 text-sm text-[var(--color-neutral-300)] border border-[var(--color-neutral-700)]"
                        whileHover={{
                          scale: 1.05,
                          backgroundColor: "rgba(252, 175, 23, 0.1)",
                          borderColor: "rgba(252, 175, 23, 0.3)",
                          color: "var(--color-primary-500)",
                          y: -2,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          delay: techIndex * 0.1,
                        }}
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </motion.div>

                  {/* Actions */}
                  <motion.div
                    className="flex items-center justify-between pt-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2 + 0.6 }}
                  >
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2 text-[var(--color-primary-500)] hover:text-[var(--color-primary-400)] transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      Live Demo
                      <ArrowRight className="h-4 w-4" />
                    </motion.a>

                    {project.githubUrl && (
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-2 rounded-full bg-[var(--color-neutral-800)] px-4 py-2 text-sm text-[var(--color-neutral-300)] transition-all hover:bg-[var(--color-neutral-700)]"
                        whileHover={{ scale: 1.05 }}
                      >
                        <motion.div
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                        >
                          <Github className="h-4 w-4" />
                        </motion.div>
                        Source Code
                      </motion.a>
                    )}
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Other Projects Section */}
        <motion.div
          className="relative mx-auto mb-32"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {/* Section Label */}
          <div className="flex items-center gap-6 mb-12">
            <div className="flex items-center gap-4">
              <div className="h-0.5 w-12 bg-gradient-to-r from-[var(--color-primary-400)] to-transparent"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                More Projects
              </h2>
            </div>
            <div className="flex-1 h-px bg-gradient-to-r from-[var(--color-primary-400)] to-transparent opacity-50"></div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                onQuickView={handleQuickView}
                index={index}
              />
            ))}
          </div>
        </motion.div>

        {/* GitHub CTA Section */}
        <motion.div
          className="relative mx-auto max-w-4xl rounded-3xl border border-[var(--color-neutral-800)] bg-[var(--color-neutral-900)]/80 backdrop-blur-sm p-12 shadow-2xl"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: "spring" }}
        >
          {/* Background Glow */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[var(--color-accent-400)]/10 to-[var(--color-secondary-400)]/5 blur-xl" />

          <div className="relative z-10 text-center">
            {/* Premium Badge */}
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
                <Code2 className="h-4 w-4" />
              </motion.div>
              Open Source Journey
            </motion.div>

            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Explore More on{" "}
              <span className="text-[var(--color-primary-500)]">GitHub</span>
            </h3>

            <p className="text-lg text-[var(--color-neutral-400)] max-w-2xl mx-auto leading-relaxed mb-8">
              Every commit tells a story of growth, innovation, and passion for
              clean code.
            </p>

            {/* GitHub Button */}
            <motion.a
              href="https://github.com/muz4miL"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-[var(--color-primary-500)] px-8 py-4 font-bold text-black transition-all duration-300 hover:gap-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <Github className="h-5 w-5" />
              </motion.div>
              <span>Explore GitHub</span>
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <Modal
            isOpen={isModalOpen}
            onClose={closeModal}
            project={selectedProject}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
