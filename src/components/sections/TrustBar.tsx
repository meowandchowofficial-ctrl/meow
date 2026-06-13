"use client";

import { motion } from "framer-motion";
import {
  Stethoscope,
  Leaf,
  PawPrint,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { trustItems } from "@/lib/data";
import { fadeUp, staggerContainer } from "@/lib/animations";

const iconMap = {
  stethoscope: Stethoscope,
  leaf: Leaf,
  paw: PawPrint,
  "shield-check": ShieldCheck,
  truck: Truck,
} as const;

export function TrustBar() {
  return (
    <section className="border-y border-beige bg-white/60 py-8">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-2 gap-5 sm:grid-cols-3 sm:gap-6 lg:grid-cols-5 lg:gap-8"
        >
          {trustItems.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.label}
                variants={fadeUp}
                className="flex min-w-0 flex-col items-center gap-3 text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-beige/80 text-gold">
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <span className="max-w-32 text-xs font-semibold tracking-wide text-brown sm:text-sm">
                  {item.label}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
