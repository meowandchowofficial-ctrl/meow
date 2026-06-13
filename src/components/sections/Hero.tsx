"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { fadeUp, staggerContainer } from "@/lib/animations";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-28 pb-16 sm:pt-32 lg:pb-24">
      <div className="absolute inset-0 bg-gradient-to-b from-beige/60 via-cream to-cream" />
      <div className="absolute top-20 right-0 h-[500px] w-[500px] rounded-full bg-gold/8 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-olive/6 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-xl"
          >
            <motion.div variants={fadeUp} className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span className="text-xs font-semibold tracking-widest text-brown uppercase">
                Veterinary Wellness
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-display text-4xl leading-[1.1] tracking-tight text-brown sm:text-5xl lg:text-6xl text-balance"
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
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <Button href="#products" variant="primary" size="lg">
                Shop Products
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="#solutions" variant="outline" size="lg">
                Explore Solutions
              </Button>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-12 flex items-center gap-6"
            >
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-cream bg-beige text-xs font-bold text-brown"
                  >
                    {i === 1 ? "🐕" : i === 2 ? "🐈" : "❤️"}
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
            className="relative"
          >
            <div className="relative mx-auto aspect-square max-w-lg">
              <div className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-beige to-gold/20" />
              <div className="premium-shadow-lg relative overflow-hidden rounded-[2rem] border border-beige bg-white/50 p-4">
                <Image
                  src="/images/coat-n-shine.webp"
                  alt="Meow & Chow premium pet supplements"
                  width={600}
                  height={600}
                  className="animate-float h-full w-full rounded-[1.5rem] object-cover"
                  priority
                />
              </div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                className="glass premium-shadow absolute -left-4 bottom-12 rounded-2xl px-5 py-4 sm:-left-8"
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
                className="glass premium-shadow absolute -right-2 top-8 rounded-2xl px-5 py-4 sm:-right-6"
              >
                <p className="text-2xl font-display text-brown">4</p>
                <p className="text-xs text-brown-light/70">Premium Products</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
