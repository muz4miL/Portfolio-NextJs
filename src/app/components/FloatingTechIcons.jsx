"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
} from "react-icons/si";

const techIcons = [
  { name: "React", icon: SiReact, color: "text-cyan-400" },
  { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
  { name: "TypeScript", icon: SiTypescript, color: "text-blue-600" },
  { name: "NextJS", icon: SiNextdotjs, color: "text-white" },
  { name: "Tailwind", icon: SiTailwindcss, color: "text-cyan-400" },
];

export default function FloatingTechIcons() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // SIMPLE static version - NO complex transforms
  if (!isMounted) {
    return (
      <div className="flex justify-center items-center gap-4">
        {techIcons.map((tech) => (
          <div key={tech.name} className={`${tech.color} opacity-80 text-xl`}>
            <tech.icon />
          </div>
        ))}
      </div>
    );
  }

  // SIMPLE animated version - NO absolute positioning
  return (
    <div className="flex justify-center items-center gap-4">
      {techIcons.map((tech, index) => (
        <motion.div
          key={tech.name}
          className={`${tech.color} cursor-pointer opacity-80 text-xl`}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            duration: 0.8,
            delay: index * 0.15,
            type: "spring",
          }}
          whileHover={{
            scale: 1.4,
            rotate: 360,
            transition: { duration: 0.3 },
          }}
        >
          <tech.icon />
        </motion.div>
      ))}
    </div>
  );
}
