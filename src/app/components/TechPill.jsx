"use client";

import { motion } from "framer-motion";
import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiNextdotjs,
  SiPython,
  SiGit,
} from "react-icons/si";

const techIcons = {
  React: SiReact,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  Tailwind: SiTailwindcss,
  NextJS: SiNextdotjs,
  Python: SiPython,
  Git: SiGit,
};

const techColors = {
  React: "text-cyan-400",
  JavaScript: "text-yellow-400",
  TypeScript: "text-blue-500",
  Tailwind: "text-cyan-500",
  NextJS: "text-white",
  Python: "text-blue-400",
  Git: "text-orange-500",
};

export default function TechPill({ name, size = "md", showIcon = true }) {
  const IconComponent = techIcons[name];
  const iconColor = techColors[name] || "text-gray-400";

  const sizeClasses = {
    sm: "px-2 py-1 text-xs",
    md: "px-3 py-1.5 text-sm",
    lg: "px-4 py-2 text-base",
  };

  const iconSizes = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5",
  };

  return (
    <motion.span
      className={`inline-flex items-center gap-2 rounded-full bg-[var(--color-neutral-800)] font-medium text-[var(--color-neutral-300)] border border-[var(--color-neutral-700)] transition-all duration-300 hover:bg-[var(--color-neutral-700)] ${sizeClasses[size]}`}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      title={name}
    >
      {showIcon && IconComponent && (
        <IconComponent className={`${iconSizes[size]} ${iconColor}`} />
      )}
      {name}
    </motion.span>
  );
}
