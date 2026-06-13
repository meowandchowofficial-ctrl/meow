"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { fadeUp, staggerContainer } from "@/lib/animations";

export function FinalCTA() {
  return (
    <section className="py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="relative overflow-hidden rounded-3xl bg-brown px-5 py-14 text-center sm:rounded-[2.5rem] sm:px-16 sm:py-24"
        >
          <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-olive/10 blur-3xl" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNCAwLTcuNzMyIDYuMjY4LTE0IDE0LTE0czE0IDYuMjY4IDE0IDE0LTYuMjY4IDE0LTE0IDE0eiIgZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIuMDMiLz48L2c+PC9zdmc+')] opacity-30" />

          <div className="relative mx-auto max-w-2xl">
            <motion.span
              variants={fadeUp}
              className="text-xs font-semibold tracking-[0.2em] text-gold uppercase"
            >
              Start Their Wellness Journey
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-4 font-display text-3xl leading-tight text-cream text-balance sm:text-4xl lg:text-5xl"
            >
              Give Your Pets
              <br />
              The Care They Deserve.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-6 text-base leading-relaxed text-cream/70 sm:text-lg"
            >
              Premium nutrition and wellness solutions designed for lifelong
              health.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10">
              <Button href="#products" variant="secondary" size="lg" className="w-full sm:w-auto">
                Explore Products
                <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
