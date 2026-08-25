"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { Plan } from "@/data/mock";
import { formatDate } from "@/lib/utils";

type Props = { plan: Plan };

export function MemberPlanCard({ plan }: Props) {
  const pct = (plan.usedSessions / plan.totalSessions) * 100;

  return (
    <motion.article
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="relative bg-white rounded-card shadow-card border border-gold-500/10 overflow-hidden"
    >
      <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gold-300/30 blur-2xl pointer-events-none" />

      <div className="relative p-4 lg:p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-full gold-gradient flex items-center justify-center">
              <Sparkles className="h-3.5 w-3.5 text-white" strokeWidth={2} />
            </div>
            <h3 className="font-serif-display text-base lg:text-lg text-ink-900">
              會員方案
            </h3>
          </div>
          <span className="text-[10px] text-gold-600 px-2 py-0.5 rounded-full bg-gold-300/30 tracking-wider">
            進行中
          </span>
        </div>

        <div className="font-serif-display text-base text-ink-900 mb-3">
          {plan.name}
        </div>

        <div className="flex items-baseline gap-2 mb-3">
          <span className="font-display-num text-3xl font-semibold text-gold-600 leading-none">
            {plan.totalSessions - plan.usedSessions}
          </span>
          <span className="text-xs text-ink-500">次剩餘</span>
        </div>

        <div className="mb-2 h-1.5 rounded-full bg-cream-200 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="h-full gold-gradient rounded-full"
          />
        </div>

        <div className="flex items-center justify-between text-[11px] text-ink-500 mb-4">
          <span>
            <span className="font-display-num text-ink-900 font-medium">
              {plan.usedSessions}/{plan.totalSessions}
            </span>{" "}
            次已使用
          </span>
          <span className="font-display-num">
            {formatDate(plan.startDate)} – {formatDate(plan.endDate)}
          </span>
        </div>

        <button className="w-full py-2.5 rounded-full border border-gold-500/30 text-xs text-ink-900 hover:bg-gold-500/5 transition-colors flex items-center justify-center gap-1.5">
          方案詳情
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
        </button>
      </div>
    </motion.article>
  );
}
