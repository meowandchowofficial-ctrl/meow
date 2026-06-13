"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { type ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  onClick?: () => void;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-brown text-cream hover:bg-brown-light shadow-lg shadow-brown/20",
  secondary:
    "bg-gold text-brown hover:bg-gold-light shadow-lg shadow-gold/25",
  outline:
    "border-2 border-brown/20 text-brown hover:border-gold hover:bg-gold/10",
  ghost: "text-brown hover:bg-brown/5",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-10 px-5 py-2.5 text-sm",
  md: "min-h-11 px-6 py-3 text-sm sm:px-7 sm:py-3.5",
  lg: "min-h-12 px-7 py-3.5 text-sm sm:px-9 sm:py-4 sm:text-base",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
}: ButtonProps) {
  const classes = `inline-flex max-w-full items-center justify-center gap-2 rounded-full text-center font-medium leading-tight tracking-wide whitespace-normal transition-colors duration-300 ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Link href={href} className={classes}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={classes}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
}
