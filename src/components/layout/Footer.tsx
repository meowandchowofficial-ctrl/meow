import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { navLinks } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-brown text-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo.webp"
                alt="Meow & Chow"
                width={56}
                height={56}
                className="h-14 w-14 rounded-full object-cover"
              />
              <div>
                <p className="font-display text-xl">Meow & Chow</p>
                <p className="text-xs tracking-widest text-cream/50 uppercase">
                  Private Limited
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-cream/60">
              Nourishing paws, happy hearts. Premium nutrition and wellness
              solutions for dogs and cats.
            </p>
          </div>

          <div>
            <h4 className="mb-5 text-xs font-semibold tracking-[0.2em] text-gold uppercase">
              Explore
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/60 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-xs font-semibold tracking-[0.2em] text-gold uppercase">
              Products
            </h4>
            <ul className="space-y-3 text-sm text-cream/60">
              <li>Super Blood</li>
              <li>Ictracure Forte Syrup</li>
              <li>Osteotone</li>
              <li>Coat N Shine</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-xs font-semibold tracking-[0.2em] text-gold uppercase">
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:6399555541"
                  className="flex items-center gap-3 text-sm text-cream/60 transition-colors hover:text-gold"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold" />
                  Dr. Amit · 6399555541
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-cream/60">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                info@meowandchow.in
              </li>
              <li className="flex items-start gap-3 text-sm text-cream/60">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                India
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 sm:flex-row">
          <p className="text-xs text-cream/40">
            © {new Date().getFullYear()} Meow & Chow Private Limited. All rights reserved.
          </p>
          <p className="text-xs text-cream mt-1">
            Created by Mahima Joshi Team Social Tusk
          </p>
        </div>
      </div>
    </footer>
  );
}
