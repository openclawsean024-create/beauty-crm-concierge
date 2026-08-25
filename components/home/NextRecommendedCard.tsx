"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Calendar, ArrowRight, Sparkle } from "lucide-react";
import { Treatment } from "@/data/mock";
import { formatDate } from "@/lib/utils";

type Props = {
  treatment: Treatment;
  suggestedDate: string;
  suggestedWeekday: string;
};

export function NextRecommendedCard({
  treatment,
  suggestedDate,
  suggestedWeekday,
}: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -2 }}
      className="relative bg-white rounded-card shadow-card border border-gold-500/10 overflow-hidden group"
    >
      <div className="absolute -bottom-12 -left-12 h-32 w-32 rounded-full bg-accent-rose/30 blur-2xl pointer-events-none" />

      <div className="relative flex flex-col sm:flex-row">
        <div className="relative w-full sm:w-[150px] aspect-square sm:aspect-auto shrink-0 overflow-hidden">
          <Image
            src={treatment.image}
            alt={treatment.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="150px"
          />
        </div>

        <div className="flex-1 p-4 lg:p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-1.5">
              <Sparkle className="h-3 w-3 text-gold-600" />
              <span className="text-[10px] tracking-widest text-gold-600 uppercase">
                Next Recommended
              </span>
            </div>
            <h3 className="font-serif-display text-base lg:text-lg text-ink-900">
              {treatment.name}
            </h3>
            <p className="text-[11px] text-ink-500 mt-1 leading-relaxed">
              {treatment.description}
            </p>
          </div>

          <div className="mt-3 flex items-end justify-between gap-3">
            <div>
              <div className="text-[10px] text-ink-muted tracking-wider mb-0.5">
                建議時段
              </div>
              <div className="flex items-center gap-1.5 text-ink-900">
                <Calendar
                  className="h-3.5 w-3.5 text-gold-600"
                  strokeWidth={1.8}
                />
                <span className="font-display-num text-sm font-medium">
                  {formatDate(suggestedDate)} ({suggestedWeekday})
                </span>
              </div>
            </div>
            <button className="px-4 py-2 rounded-full gold-gradient text-white text-xs font-medium hover:shadow-soft transition-all flex items-center gap-1.5">
              立即預約
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
