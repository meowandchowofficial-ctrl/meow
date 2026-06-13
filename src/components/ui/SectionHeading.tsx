"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className={`max-w-3xl ${alignClass}`}
    >
      {eyebrow && (
        <span
          className={`mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] ${
            light ? "text-gold-light" : "text-gold"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-3xl leading-tight tracking-tight sm:text-4xl lg:text-5xl ${
          light ? "text-cream" : "text-brown"
        } text-balance`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            light ? "text-cream/75" : "text-brown-light/80"
          } text-balance`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
