"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionWrapper from "../common/SectionWrapper";
import Badge from "../common/Badge";

// Standard pitch deck tiers (pitch-deck.sharematch.me), fill sequentially
const standardRounds = [
  { capacity: 5.2, valuation: 83, label: "Seed" },
  { capacity: 30, valuation: 520, label: "Series A" },
  { capacity: 80, valuation: 1300, label: "Series B" },
];

/** Calculate total equity from investing $amount across standard tiers sequentially */
function standardEquityFor(amount: number): {
  total: number;
  breakdown: { label: string; invested: number; equity: number }[];
} {
  let remaining = amount;
  const breakdown: { label: string; invested: number; equity: number }[] = [];
  let total = 0;
  for (const round of standardRounds) {
    if (remaining <= 0) break;
    const invested = Math.min(remaining, round.capacity);
    const equity = (invested / round.valuation) * 100;
    breakdown.push({ label: round.label, invested, equity });
    total += equity;
    remaining -= invested;
  }
  return { total, breakdown };
}

const tier = {
  investment: 15,
  equity: 12.5,
  preMoney: 105,
  postMoney: 120,
  label: "Private Allocation",
  description: "12.5% Fully Diluted Equity",
  position: "Strategic Partner Status",
};

const valuationMarks = [
  { value: 120, label: "$120M" },
  { value: 500, label: "$500M" },
  { value: 1000, label: "$1B" },
  { value: 3000, label: "$3B" },
  { value: 6000, label: "$6B" },
  { value: 12000, label: "$12B" },
  { value: 22000, label: "$22B" },
];

function formatReturn(value: number): string {
  if (value >= 1000) return `$${(value / 1000).toFixed(1)}B`;
  return `$${value.toFixed(0)}M`;
}

function formatMultiple(value: number): string {
  if (value < 10) return `${value.toFixed(1)}x`;
  return `${Math.round(value)}x`;
}

export default function InvestmentSection() {
  const [futureValuation, setFutureValuation] = useState(1000);

  const minLog = Math.log(120);
  const maxLog = Math.log(22000);
  const sliderToValue = (slider: number) =>
    Math.exp(minLog + (slider / 100) * (maxLog - minLog));
  const valueToSlider = (value: number) =>
    ((Math.log(value) - minLog) / (maxLog - minLog)) * 100;

  const sliderPosition = valueToSlider(futureValuation);

  const std = standardEquityFor(tier.investment);
  const extraEquity = tier.equity - std.total;

  const equityValue = (tier.equity / 100) * futureValuation;
  const returnMultiple = equityValue / tier.investment;
  const profit = equityValue - tier.investment;

  return (
    <SectionWrapper id="investment" className="bg-bg-secondary">
      <div className="text-center mb-16">
        <Badge variant="gold" className="mb-4">
          Partnership Terms
        </Badge>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
          Winline Partnership Terms
        </h2>
        <p className="text-text-secondary text-lg max-w-2xl mx-auto">
          A bespoke opportunity to close out the seed + Series A round at a significant discount.
        </p>
      </div>

      {/* Tier Card */}
      <div className="max-w-xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative text-center p-6 md:p-8 rounded-2xl bg-gradient-to-br from-gold-500/20 to-gold-500/5 border-2 border-gold-500/50 glow-gold"
        >
          <p className="text-sm text-text-muted mb-1">{tier.label}</p>
          <p className="text-5xl font-bold mb-1 text-gold-400">
            ${tier.investment}M
          </p>
          <p className="text-sm text-text-secondary mb-2">
            {tier.description}
          </p>

          <div className="mb-4">
            <span className="inline-block px-2.5 py-1 rounded-full text-xs font-medium bg-gold-500/15 text-gold-400 border border-gold-500/20">
              {tier.position}
            </span>
          </div>

          <div className="space-y-3 pt-4 border-t border-white/10">
            <div className="flex justify-between text-sm">
              <span className="text-text-muted">Equity</span>
              <span className="font-semibold text-gold-400">
                {tier.equity}%
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-muted">Pre-Money Valuation</span>
              <span className="font-semibold">${tier.preMoney}M</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-muted">Post-Money Valuation</span>
              <span className="font-semibold">${tier.postMoney}M</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-muted">Price per %</span>
              <span className="font-semibold">
                ${(tier.investment / tier.equity).toFixed(1)}M
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Discount vs Standard Terms */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto mb-16 p-6 rounded-2xl bg-gradient-to-br from-gold-500/5 to-emerald-500/5 border border-gold-500/15"
      >
        <div className="flex items-center gap-2 justify-center mb-4">
          <span className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold bg-gold-500/15 text-gold-400 border border-gold-500/20">
            Private Market Discount
          </span>
        </div>
        <p className="text-sm text-text-secondary text-center mb-6">
          Our standard fundraise fills sequentially: Seed at $83M, Series&nbsp;A
          at $520M, then Series&nbsp;B at $1.3B. Here&apos;s what ${tier.investment}M
          would normally buy vs Winline&apos;s private terms.
        </p>

        {/* Standard round reference */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {standardRounds.map((r) => (
            <div
              key={r.label}
              className="p-3 rounded-xl bg-bg-elevated border border-white/5 text-center"
            >
              <p className="text-[10px] uppercase tracking-wider text-text-muted mb-1">
                {r.label}
              </p>
              <p className="text-lg font-bold text-text-secondary">
                ${r.capacity}M
              </p>
              <p className="text-sm text-text-muted">
                at $
                {r.valuation >= 1000
                  ? `${(r.valuation / 1000).toFixed(1)}B`
                  : `${r.valuation}M`}
              </p>
            </div>
          ))}
        </div>

        <div className="relative flex items-center justify-center my-4">
          <div className="absolute inset-x-0 h-px bg-white/10" />
          <span className="relative px-3 py-1 text-xs font-semibold text-gold-400 bg-bg-secondary rounded-full border border-gold-500/20">
            vs Winline Terms
          </span>
        </div>

        {/* Winline advantage */}
        <div className="max-w-xl mx-auto mt-6">
          <div className="p-4 rounded-xl bg-bg-elevated border border-gold-500/10">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold">
                {tier.label}, ${tier.investment}M
              </p>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-gold-500/15 text-gold-400 border border-gold-500/20">
                +{extraEquity.toFixed(1)}pp extra equity
              </span>
            </div>

            {/* Blended breakdown */}
            <div className="space-y-1 mb-3">
              {std.breakdown.map((b) => (
                <div
                  key={b.label}
                  className="flex items-center justify-between text-xs text-text-muted"
                >
                  <span>
                    ${b.invested.toFixed(1)}M @ {b.label}
                  </span>
                  <span>{b.equity.toFixed(2)}%</span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-white/5 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-muted">
                  Standard blended total
                </span>
                <span className="text-sm text-text-secondary line-through">
                  {std.total.toFixed(2)}%
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-muted">Winline gets</span>
                <span className="text-sm font-bold text-gold-400">
                  {tier.equity}%
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-muted">
                  Effective discount
                </span>
                <span className="text-sm font-bold text-emerald-400">
                  {(((tier.equity - std.total) / tier.equity) * 100).toFixed(0)}%
                  more equity
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ROI Calculator */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="p-8 md:p-10 rounded-2xl bg-bg-elevated border border-white/5"
      >
        <h3 className="text-2xl font-bold mb-2 text-center">
          Return Scenario Calculator
        </h3>
        <p className="text-text-secondary text-sm text-center mb-8">
          Drag the slider to explore returns at different future valuations
        </p>

        {/* Slider */}
        <div className="mb-10">
          <div className="flex justify-between text-sm text-text-muted mb-2">
            <span>$120M</span>
            <span className="text-lg font-bold text-gold-400">
              {formatReturn(futureValuation)}
            </span>
            <span>$22B</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={0.5}
            value={sliderPosition}
            aria-label="Future valuation slider"
            onChange={(e) =>
              setFutureValuation(sliderToValue(Number(e.target.value)))
            }
            className="w-full h-2 rounded-full appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #FFD700 0%, #10b981 ${sliderPosition}%, rgba(255,255,255,0.05) ${sliderPosition}%, rgba(255,255,255,0.05) 100%)`,
            }}
          />
          <div className="flex justify-between mt-2">
            {valuationMarks.map((mark) => (
              <button
                key={mark.value}
                onClick={() => setFutureValuation(mark.value)}
                className="text-[10px] text-text-muted hover:text-gold-400 transition-colors hidden md:block"
              >
                {mark.label}
              </button>
            ))}
          </div>
        </div>

        {/* Returns display */}
        <div className="max-w-xl mx-auto">
          <motion.div
            layout
            className="p-5 rounded-xl text-center bg-gradient-to-br from-gold-500/10 to-gold-500/5 border border-gold-500/20"
          >
            <p className="text-xs text-text-muted mb-1">{tier.label}</p>
            <p className="text-sm text-text-secondary mb-3">
              ${tier.investment}M &rarr; {tier.equity}%
            </p>

            <AnimatePresence mode="wait">
              <motion.div
                key={Math.round(futureValuation)}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <p className="text-3xl font-bold text-gold-400 mb-1">
                  {formatMultiple(returnMultiple)}
                </p>
                <p className="text-sm text-emerald-400">
                  {formatReturn(equityValue)} value
                </p>
                <p className="text-xs text-text-muted mt-1">
                  {profit > 0 ? "+" : ""}
                  {formatReturn(profit)} return
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Comparables callout */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-8 p-5 rounded-xl bg-gold-500/5 border border-gold-500/15 text-center"
        >
          <p className="text-sm text-text-secondary">
            Kalshi is valued at{" "}
            <span className="text-gold-400 font-semibold">$22B</span> and
            Polymarket at{" "}
            <span className="text-gold-400 font-semibold">$12B today</span>.
            Winline enters at{" "}
            <span className="text-gold-400 font-semibold">$120M post-money</span>,
            a{" "}
            <span className="text-gold-400 font-bold">
              {Math.round(22000 / 120)}x discount
            </span>{" "}
            to Kalshi alone. If ShareMatch reaches just{" "}
            <span className="text-gold-400 font-semibold">1% of Kalshi</span>{" "}
            (~$220M), that is already a{" "}
            <span className="text-gold-400 font-bold">1.8x return</span>.
          </p>
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
}
