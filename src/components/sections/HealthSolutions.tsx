"use client";

import { motion } from "framer-motion";
import {
  Droplets,
  Shield,
  Bone,
  Sparkles,
  Zap,
  ArrowRight,
} from "lucide-react";
import { healthSolutions } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, staggerContainer } from "@/lib/animations";

const iconMap = {
  droplets: Droplets,
  shield: Shield,
  bone: Bone,
  sparkles: Sparkles,
  zap: Zap,
} as const;

export function HealthSolutions() {
  return (
    <section id="solutions" className="py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Targeted Wellness"
          title="Health Solutions"
          subtitle="Purpose-built categories addressing the most common wellness needs for dogs and cats."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3"
        >
          {healthSolutions.map((solution, index) => {
            const Icon = iconMap[solution.icon];
            const isWide = index === 0;

            return (
              <motion.a
                key={solution.id}
                href="#products"
                variants={fadeUp}
                className={`group relative overflow-hidden rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl sm:rounded-3xl sm:p-8 ${
                  isWide ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${solution.color} opacity-95 transition-opacity group-hover:opacity-100`}
                />
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNCAwLTcuNzMyIDYuMjY4LTE0IDE0LTE0czE0IDYuMjY4IDE0IDE0LTYuMjY4IDE0LTE0IDE0eiIgZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIuMDMiLz48L2c+PC9zdmc+')] opacity-50" />

                <div className="relative">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-cream backdrop-blur-sm sm:h-14 sm:w-14">
                    <Icon className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-2xl text-cream">
                    {solution.title}
                  </h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/75">
                    {solution.description}
                  </p>
                  <div className="mt-6 flex items-center justify-between gap-3">
                    <span className="min-w-0 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-cream/90 backdrop-blur-sm">
                      {solution.product}
                    </span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-cream transition-all group-hover:bg-white/25">
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
