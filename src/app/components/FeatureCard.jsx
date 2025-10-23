"use client";

import { motion } from "framer-motion";

export default function FeatureCard({ icon: Icon, title, description, index }) {
  return (
    <motion.div
      className="group relative overflow-hidden rounded-2xl bg-neutral-900/50 p-6 backdrop-blur-sm border border-neutral-800"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
    >
      {/* Icon */}
      <div className="mb-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500">
          <Icon className="h-6 w-6" />
        </div>
      </div>

      {/* Content */}
      <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
      <p className="text-neutral-400">{description}</p>

      {/* Hover effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </motion.div>
  );
}
