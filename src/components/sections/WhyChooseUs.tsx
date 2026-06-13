"use client";

import { motion } from "framer-motion";
import {
  FlaskConical,
  Gem,
  Stethoscope,
  HeartPulse,
  PawPrint,
  BadgeCheck,
} from "lucide-react";
import { whyChooseUs } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, staggerContainer } from "@/lib/animations";

const iconMap = {
  flask: FlaskConical,
  gem: Gem,
  stethoscope: Stethoscope,
  "heart-pulse": HeartPulse,
  paw: PawPrint,
  "badge-check": BadgeCheck,
} as const;

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-beige/40 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Meow & Chow Difference"
          title="Why Choose Meow & Chow"
          subtitle="We don't just sell supplements — we deliver veterinary-grade wellness solutions built on science, trust, and premium care."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {whyChooseUs.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="group premium-shadow rounded-2xl border border-white/60 bg-white p-6 transition-all duration-500 hover:-translate-y-1 sm:rounded-3xl sm:p-8"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-beige to-gold/20 text-gold transition-colors group-hover:from-gold/20 group-hover:to-gold/30">
                  <Icon className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <span className="text-xs font-semibold text-gold/60">
                  0{index + 1}
                </span>
                <h3 className="mt-2 font-display text-xl text-brown">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-brown-light/70">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
