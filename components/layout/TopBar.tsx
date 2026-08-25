"use client";

import { Bell, Search } from "lucide-react";
import { motion } from "framer-motion";
import { member } from "@/data/mock";
import { greetingByHour } from "@/lib/utils";

export function TopBar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-30 bg-cream-100/70 backdrop-blur-xl border-b border-gold-500/10"
    >
      <div className="flex items-center justify-between px-6 lg:px-10 py-5">
        <div>
          <h1 className="font-serif-display text-xl lg:text-2xl text-ink-900 leading-tight">
            {greetingByHour()}，<span className="text-gold-600">{member.name}</span>
          </h1>
          <p className="text-[12px] lg:text-[13px] text-ink-muted mt-1 tracking-wide">
            專屬於您的美麗計畫正在進行中
          </p>
        </div>

        <div className="flex items-center gap-3 lg:gap-5">
          <button className="hidden md:flex items-center gap-2 h-10 px-4 rounded-full bg-white/70 border border-gold-500/15 text-ink-muted text-xs hover:bg-white transition-colors">
            <Search className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span>搜尋療程、紀錄…</span>
            <span className="ml-2 text-[10px] text-ink-muted/70 px-1.5 py-0.5 rounded bg-cream-200">
              ⌘ K
            </span>
          </button>

          <button className="relative h-10 w-10 rounded-full bg-white/70 border border-gold-500/15 flex items-center justify-center text-ink-700 hover:bg-white transition-colors">
            <Bell className="h-[18px] w-[18px]" strokeWidth={1.6} />
            <span className="absolute top-2 right-2.5 h-1.5 w-1.5 rounded-full bg-gold-500" />
          </button>

          <div className="flex items-center gap-2.5 pl-2 lg:pl-4 lg:border-l lg:border-gold-500/15">
            <div className="hidden lg:block text-right">
              <div className="text-xs font-medium text-ink-900">{member.name}</div>
              <div className="text-[10px] text-gold-600 tracking-wider">
                {member.tier}
              </div>
            </div>
            <div className="relative">
              <img
                src={member.avatar}
                alt={member.name}
                className="h-10 w-10 rounded-full object-cover ring-2 ring-white"
              />
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-green-400 ring-2 ring-cream-100" />
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
