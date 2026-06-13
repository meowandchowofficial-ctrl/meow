"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Heart, PawPrint, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { fadeUp, staggerContainer } from "@/lib/animations";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-beige/60 via-cream to-cream" />
      <div className="absolute top-20 right-0 h-[500px] w-[500px] rounded-full bg-gold/8 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-olive/6 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left"
          >
            <motion.div
              variants={fadeUp}
              className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-gold" />
              <span className="text-xs font-semibold tracking-widest text-brown uppercase">
                Veterinary Wellness
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-display text-4xl leading-[1.1] tracking-tight text-brown text-balance sm:text-5xl lg:text-6xl"
            >
              Premium Nutrition & Wellness
              <span className="mt-2 block text-gold">For Dogs & Cats</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 text-base leading-relaxed text-brown-light/80 sm:text-lg"
            >
              Scientifically formulated supplements and nutrition solutions
              designed to support healthier, happier lives.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start"
            >
              <Button
                href="#products"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                Shop Products
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                href="#solutions"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                Explore Solutions
              </Button>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-12 flex flex-wrap items-center justify-center gap-5 lg:justify-start"
            >
              <div className="flex -space-x-3">
                {[PawPrint, PawPrint, Heart].map((Icon, i) => (
                  <div
                    key={i}
                    className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-cream bg-beige text-brown"
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                ))}
              </div>
              <p className="text-sm text-brown-light/70">
                <span className="font-semibold text-brown">500+</span> happy
                pets & counting
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-4 lg:mt-0"
          >
            <div className="relative mx-auto aspect-square w-full max-w-sm sm:max-w-lg">
              <div className="absolute inset-3 rounded-[1.75rem] bg-gradient-to-br from-beige to-gold/20 sm:inset-4 sm:rounded-[2.5rem]" />
              <div className="premium-shadow-lg relative overflow-hidden rounded-3xl border border-beige bg-white/50 p-3 sm:rounded-[2rem] sm:p-4">
                <Image
                  src="/images/coat-n-shine.webp"
                  alt="Meow & Chow premium pet supplements"
                  width={600}
                  height={600}
                  className="animate-float h-full w-full rounded-2xl object-cover sm:rounded-[1.5rem]"
                  priority
                />
              </div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                className="glass premium-shadow absolute bottom-6 left-2 rounded-xl px-4 py-3 sm:-left-8 sm:bottom-12 sm:rounded-2xl sm:px-5 sm:py-4"
              >
                <p className="text-xs font-semibold tracking-wider text-gold uppercase">
                  Vet Recommended
                </p>
                <p className="mt-1 font-display text-lg text-brown">Dr. Amit</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                className="glass premium-shadow absolute top-5 right-2 rounded-xl px-4 py-3 sm:-right-6 sm:top-8 sm:rounded-2xl sm:px-5 sm:py-4"
              >
                <p className="font-display text-xl text-brown sm:text-2xl">13</p>
                <p className="text-xs text-brown-light/70">Premium Products</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
