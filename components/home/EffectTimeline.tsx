"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EffectRecord } from "@/data/mock";
import { formatDate } from "@/lib/utils";

type Props = { records: EffectRecord[] };

export function EffectTimeline({ records }: Props) {
  return (
    <section className="bg-white rounded-card shadow-card border border-gold-500/10 p-4 lg:p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-serif-display text-base lg:text-lg text-ink-900">
            效果紀錄
          </h2>
          <p className="text-[11px] text-ink-muted mt-0.5">
            看見肌膚的每一次細緻改變
          </p>
        </div>
        <button className="text-[11px] text-gold-700 hover:text-gold-600 flex items-center gap-1">
          查看全部
          <ArrowRight className="h-3 w-3" strokeWidth={2} />
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {records.map((r, idx) => (
          <motion.div
            key={r.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08, duration: 0.4 }}
            whileHover={{ y: -3 }}
            className="group relative rounded-2xl overflow-hidden bg-cream-50 border border-gold-500/10"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src={r.image}
                alt={r.sessionLabel}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 via-transparent to-transparent" />

              {r.isLatest && (
                <span className="absolute top-2 right-2 px-2 py-0.5 text-[10px] tracking-wider bg-gold-500 text-white rounded-full font-medium shadow-soft">
                  最新
                </span>
              )}
              {r.type === "before" && (
                <span className="absolute top-2 left-2 px-2 py-0.5 text-[10px] tracking-wider bg-white/85 backdrop-blur-sm text-ink-700 rounded-full">
                  Before
                </span>
              )}
              {r.type === "after" && !r.isLatest && (
                <span className="absolute top-2 left-2 px-2 py-0.5 text-[10px] tracking-wider bg-white/85 backdrop-blur-sm text-ink-700 rounded-full">
                  After
                </span>
              )}
            </div>
            <div className="p-2.5">
              <div className="font-display-num text-[11px] text-ink-500">
                {formatDate(r.date)}
              </div>
              <div className="text-xs text-ink-900 mt-0.5 font-medium">
                {r.sessionLabel}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
