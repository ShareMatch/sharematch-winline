"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Badge from "../common/Badge";

export default function CTASection() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center gradient-mesh overflow-hidden pb-32 sm:pb-20">
      <div className="section-container relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Image
            src="/logos/sharematch-mark.svg"
            alt=""
            width={48}
            height={48}
            className="mx-auto mb-8 opacity-60"
          />

          <Badge variant="gold" className="mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-400" />
            </span>
            Private Partnership, Limited Availability
          </Badge>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Partner with ShareMatch
          </h2>

          <p className="text-lg text-text-secondary max-w-xl mx-auto mb-8">
            $15M at $120M post-money. Close out the seed + Series A round
            at a significant discount to comparable platforms valued at $12B-$22B.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-24 sm:mb-16">
            <a
              href="mailto:will@sharematch.me?subject=Winline%20x%20ShareMatch%20Partnership%20Enquiry"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gold-500 text-bg-primary font-semibold text-lg hover:bg-gold-400 transition-all duration-300 hover:-translate-y-0.5 shimmer"
            >
              Express Interest
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <a
              href="#investment"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 text-text-secondary font-medium hover:border-gold-500/30 hover:text-text-primary transition-all duration-300"
            >
              Review Terms
            </a>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 py-6 border-t border-white/5">
        <div className="section-container">
          <p className="text-xs text-text-muted text-center leading-relaxed max-w-2xl mx-auto">
            This page is for information purposes only and does not constitute
            an offer to sell or a solicitation of an offer to buy any
            securities. All projections and forward-looking statements are
            estimates only and subject to change.
            &copy; {new Date().getFullYear()}{" "}
            ShareMatch. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
