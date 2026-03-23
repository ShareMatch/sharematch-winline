"use client";

import { motion } from "framer-motion";
import SectionWrapper from "../common/SectionWrapper";
import AnimatedCounter from "../common/AnimatedCounter";
import Badge from "../common/Badge";

const comparables = [
  {
    name: "Kalshi",
    badge: "Regulated",
    badgeVariant: "muted" as const,
    valuation: 22,
    suffix: "B",
    prefix: "$",
    source: "Mar 2026 Series C (CoinDesk/Bloomberg)",
    barColor: "bg-text-muted/30",
    status: "US Market Leader",
    bg: "glass-card",
  },
  {
    name: "Polymarket",
    badge: "Crypto",
    badgeVariant: "muted" as const,
    valuation: 12,
    suffix: "B",
    prefix: "$",
    source: "Feb 2026 Secondary Market",
    barColor: "bg-text-muted/30",
    status: "Global Dominance",
    bg: "glass-card",
  },
  {
    name: "ShareMatch",
    badge: "Shariah-Compliant",
    badgeVariant: "gold" as const,
    valuation: 120,
    suffix: "M",
    prefix: "$",
    source: "Winline Post-Money Valuation",
    barColor: "bg-gradient-to-r from-gold-500 to-gold-400",
    status: "Uncapped Upside",
    bg: "bg-gradient-to-br from-gold-500/10 to-gold-500/5 border border-gold-500/20",
    featured: true,
  },
];

export default function OpportunitySection() {
  return (
    <SectionWrapper id="opportunity">
      <div className="text-center mb-16">
        <Badge variant="emerald" className="mb-4">
          Market Context
        </Badge>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
          Record Valuations. Haram Fintech Activities.
        </h2>
        <p className="text-text-secondary text-lg max-w-2xl mx-auto">
          Prediction markets are the fastest-growing category in Fintech,
          with Kalshi alone now valued at $22B. ShareMatch captures the only
          segment incumbents cannot enter.
        </p>
      </div>

      {/* Comparable Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-16 items-stretch">
        {comparables.map((comp, i) => (
          <motion.div
            key={comp.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: i * 0.15,
              duration: 0.6,
              ease: [0.22, 0.61, 0.36, 1],
            }}
            className={`relative p-6 rounded-2xl transition-all duration-500 h-full flex flex-col ${
              comp.featured ? `${comp.bg} shimmer glow-gold` : comp.bg
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">{comp.name}</h3>
              <Badge variant={comp.badgeVariant}>{comp.badge}</Badge>
            </div>

            <div className="mb-1">
              <AnimatedCounter
                target={comp.valuation}
                prefix={comp.prefix}
                suffix={comp.suffix}
                className={`text-4xl font-bold ${
                  comp.featured ? "text-gold-400" : "text-text-primary"
                }`}
              />
            </div>
            <p className="text-sm text-text-muted mb-6">{comp.source}</p>

            <div className="mt-auto relative h-8 rounded-full bg-white/5 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.5 + i * 0.15,
                  duration: 1,
                  ease: "easeOut",
                }}
                className={`absolute inset-y-0 left-0 rounded-full ${comp.barColor}`}
              />
              <span className="absolute inset-0 flex items-center justify-center text-xs font-medium">
                {comp.status}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* TAM Callout */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center py-8 px-8 rounded-2xl bg-gradient-to-br from-gold-500/5 to-bg-secondary border border-gold-500/10"
      >
        <p className="text-text-secondary mb-2 text-sm uppercase tracking-wider">
          ShareMatch&rsquo;s Total Addressable Market
        </p>
        <AnimatedCounter
          target={7.5}
          prefix="$"
          suffix=" Trillion"
          decimals={1}
          className="text-5xl md:text-6xl font-bold text-gold-400"
        />
        <p className="text-xs text-text-muted mt-1 mb-1">
          Islamic Finance industry size
        </p>
        <p className="text-text-secondary mt-1">
          Growing ~10% annually, entirely ignored by existing digital markets
        </p>
      </motion.div>
    </SectionWrapper>
  );
}
