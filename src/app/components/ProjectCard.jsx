"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight, Star } from "lucide-react";
import Image from "next/image";
import {
  motionConfig,
  hoverLift,
  tapScale,
  hoverScale,
  staggerItem,
} from "../utils/motion";

export default function ProjectCard({ project, onQuickView, index }) {
  return (
    <motion.article
      className="group relative overflow-hidden rounded-3xl bg-[var(--color-neutral-900)]/50 backdrop-blur-sm border border-[var(--color-neutral-800)]"
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        ...motionConfig.spring,
        delay: index * 0.15,
      }}
      whileHover={hoverLift}
      whileTap={tapScale}
    >
      {/* Image Container with Enhanced Interactions */}
      <motion.div
        className="relative aspect-video overflow-hidden rounded-t-3xl"
        whileHover={{ scale: 1.02 }}
        transition={motionConfig.spring}
      >
        {/* Project Image with Parallax Effect */}
        <motion.div
          className="relative h-full w-full"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </motion.div>

        {/* Gradient Overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
          initial={{ opacity: 0.6 }}
          whileHover={{ opacity: 0.2 }}
          transition={{ duration: 0.4 }}
        />

        {/* Shine Overlay Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />

        {/* Enhanced Overlay Actions */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 bg-black/70 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {project.liveUrl && (
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary-500)] text-black overflow-hidden"
              whileTap={tapScale}
              initial={{ scale: 0, rotate: -180 }}
              whileHover={{
                scale: 1.1,
                rotate: 0,
                transition: { ...motionConfig.spring, delay: 0.1 },
              }}
            >
              <ExternalLink className="h-5 w-5" />
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary-400)] to-[var(--color-primary-600)] opacity-0"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          )}
          {project.githubUrl && (
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white text-black overflow-hidden"
              whileTap={tapScale}
              initial={{ scale: 0, rotate: -180 }}
              whileHover={{
                scale: 1.1,
                rotate: 0,
                transition: { ...motionConfig.spring, delay: 0.2 },
              }}
            >
              <Github className="h-5 w-5" />
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[var(--color-neutral-200)] to-[var(--color-neutral-300)] opacity-0"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          )}
          <motion.button
            onClick={() => onQuickView(project)}
            className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-neutral-800)] text-white overflow-hidden"
            whileTap={tapScale}
            initial={{ scale: 0, rotate: -180 }}
            whileHover={{
              scale: 1.1,
              rotate: 0,
              transition: { ...motionConfig.spring, delay: 0.3 },
            }}
          >
            <ArrowUpRight className="h-5 w-5" />
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-[var(--color-neutral-700)] to-[var(--color-neutral-600)] opacity-0"
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </motion.div>

        {/* Enhanced Featured Badge */}
        {project.featured && (
          <motion.div
            className="absolute left-4 top-4"
            initial={{ scale: 0, rotate: -45 }}
            whileInView={{ scale: 1, rotate: 0 }}
            transition={{ ...motionConfig.spring, delay: index * 0.2 + 0.3 }}
          >
            <motion.span
              className="flex items-center gap-1 rounded-full bg-[var(--color-primary-500)] px-3 py-1.5 text-xs font-semibold text-black shadow-lg"
              whileHover={{ scale: 1.05, y: -2 }}
              transition={motionConfig.spring}
            >
              <motion.div
                animate={{ rotate: [0, 15, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              >
                <Star className="h-3 w-3 fill-current" />
              </motion.div>
              Featured
            </motion.span>
          </motion.div>
        )}
      </motion.div>

      {/* Content Section */}
      <motion.div
        className="p-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.1,
            },
          },
        }}
      >
        {/* Title with Hover Effect */}
        <motion.h3
          className="mb-2 text-xl font-bold text-white"
          variants={staggerItem}
          whileHover={{
            color: "var(--color-primary-500)",
            x: 5,
            transition: { duration: 0.2 },
          }}
        >
          {project.title}
        </motion.h3>

        {/* Description - Fixed line clamp */}
        <motion.p
          className="mb-4 text-[var(--color-neutral-400)] leading-relaxed max-h-12 overflow-hidden"
          variants={staggerItem}
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}
        >
          {project.shortDescription}
        </motion.p>

        {/* Enhanced Technologies */}
        <motion.div
          className="flex flex-wrap gap-2"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.05,
              },
            },
          }}
        >
          {project.technologies.slice(0, 4).map((tech, techIndex) => (
            <motion.span
              key={tech}
              className="rounded-full bg-[var(--color-neutral-800)] px-3 py-1.5 text-xs text-[var(--color-neutral-300)] border border-[var(--color-neutral-700)]"
              variants={staggerItem}
              whileHover={{
                scale: 1.05,
                backgroundColor: "rgba(245, 158, 11, 0.1)",
                borderColor: "rgba(245, 158, 11, 0.3)",
                color: "var(--color-primary-500)",
                y: -2,
              }}
              transition={motionConfig.spring}
            >
              {tech}
            </motion.span>
          ))}
          {project.technologies.length > 4 && (
            <motion.span
              className="rounded-full bg-[var(--color-neutral-800)] px-3 py-1.5 text-xs text-[var(--color-neutral-500)] border border-[var(--color-neutral-700)]"
              variants={staggerItem}
              whileHover={{
                scale: 1.05,
                backgroundColor: "rgba(245, 158, 11, 0.1)",
                borderColor: "rgba(245, 158, 11, 0.3)",
                color: "var(--color-primary-500)",
              }}
              transition={motionConfig.spring}
            >
              +{project.technologies.length - 4}
            </motion.span>
          )}
        </motion.div>
      </motion.div>

      {/* Enhanced Gradient Border Effect */}
      <motion.div
        className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[var(--color-primary-500)]/20 via-[var(--color-primary-500)]/5 to-transparent opacity-0"
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      />

      {/* Pulse Effect for Featured Projects */}
      {project.featured && (
        <motion.div
          className="absolute inset-0 rounded-3xl border-2 border-[var(--color-primary-500)]/30 opacity-0"
          animate={{
            opacity: [0, 0.5, 0],
            scale: [1, 1.02, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.5,
          }}
        />
      )}

      {/* Interactive Glow Effect */}
      <motion.div
        className="absolute inset-0 rounded-3xl bg-[var(--color-primary-500)]/10 blur-xl opacity-0"
        whileHover={{ opacity: 0.3 }}
        transition={{ duration: 0.5 }}
      />
    </motion.article>
  );
}
