"use client";

import { motion } from "framer-motion";
import { MessageCircle, Star } from "lucide-react";
import { Consultant } from "@/data/mock";

type Props = { consultant: Consultant };

export function ConsultantCard({ consultant }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      whileHover={{ y: -2 }}
      className="bg-white rounded-card shadow-card border border-gold-500/10 overflow-hidden"
    >
      <div className="p-4 lg:p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-serif-display text-sm lg:text-base text-ink-900">
            專屬美容顧問
          </h3>
          <span className="text-[10px] text-gold-600 tracking-wider">
            線上 · {consultant.lastMessageAt.split(" ")[0]}
          </span>
        </div>

        <div className="flex items-center gap-3 mb-3">
          <div className="relative shrink-0">
            <img
              src={consultant.avatar}
              alt={consultant.name}
              className="h-12 w-12 rounded-full object-cover ring-2 ring-gold-300/40"
            />
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-green-400 ring-2 ring-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-medium text-sm text-ink-900">
                {consultant.name}
              </span>
              <div className="flex items-center gap-0.5 text-gold-600">
                <Star className="h-3 w-3 fill-current" strokeWidth={0} />
                <span className="text-[10px] font-display-num">
                  {consultant.rating}
                </span>
              </div>
            </div>
            <div className="text-[10px] text-ink-muted mt-0.5">
              {consultant.title} · {consultant.yearsExp} 年資歷
            </div>
          </div>
        </div>

        <div className="bg-cream-50 rounded-2xl p-3 mb-3 relative">
          <div className="absolute -top-1.5 left-6 w-3 h-3 bg-cream-50 rotate-45 border-l border-t border-gold-500/10" />
          <p className="text-[11px] text-ink-700 leading-relaxed">
            {consultant.lastMessage}
          </p>
        </div>

        <button className="w-full py-2.5 rounded-full bg-ink-900/5 hover:bg-gold-500/10 text-ink-900 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors">
          <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.8} />
          聯絡顧問
        </button>
      </div>
    </motion.article>
  );
}
