"use client";

import { motion } from "framer-motion";
import { Quote, Stethoscope, Heart } from "lucide-react";
import { testimonials } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, staggerContainer } from "@/lib/animations";

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-brown py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Trusted Voices"
          title="What Pet Parents & Vets Say"
          subtitle="Real experiences from those who trust Meow & Chow for their pets' wellness."
          light
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:gap-6"
        >
          {testimonials.map((testimonial) => (
            <motion.blockquote
              key={testimonial.id}
              variants={fadeUp}
              className="premium-shadow relative rounded-2xl border border-cream/10 bg-cream/5 p-6 backdrop-blur-sm sm:rounded-3xl sm:p-10"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <Quote className="h-8 w-8 text-gold/40" />
                {testimonial.type === "doctor" ? (
                  <span className="flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1 text-[10px] font-semibold tracking-wider text-gold uppercase">
                    <Stethoscope className="h-3 w-3" />
                    Veterinary
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5 rounded-full bg-cream/10 px-3 py-1 text-[10px] font-semibold tracking-wider text-cream/60 uppercase">
                    <Heart className="h-3 w-3" />
                    Pet Parent
                  </span>
                )}
              </div>

              <p className="text-base leading-relaxed text-cream/85 sm:text-lg">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              <footer className="mt-8 flex items-center gap-4 border-t border-cream/10 pt-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/20 font-display text-lg text-gold">
                  {testimonial.author.charAt(0)}
                </div>
                <div>
                  <cite className="not-italic font-semibold text-cream">
                    {testimonial.author}
                  </cite>
                  <p className="text-sm text-cream/50">{testimonial.role}</p>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
