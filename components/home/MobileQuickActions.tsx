"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarCheck, Sparkles, ImageIcon, Bell } from "lucide-react";

const items = [
  { icon: CalendarCheck, label: "預約保養", href: "/booking" },
  { icon: Sparkles, label: "會員方案", href: "/plans" },
  { icon: ImageIcon, label: "效果紀錄", href: "/effect-records" },
  { icon: Bell, label: "下次推薦", href: "/follow-up" },
];

export function MobileQuickActions() {
  return (
    <div className="lg:hidden bg-white rounded-card shadow-card border border-gold-500/10 p-4">
      <div className="grid grid-cols-4 gap-2">
        {items.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <Link
                href={item.href}
                className="flex flex-col items-center gap-1.5 py-2 rounded-xl hover:bg-cream-50 transition-colors"
              >
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-cream-100 to-cream-200 flex items-center justify-center">
                  <Icon className="h-4 w-4 text-gold-600" strokeWidth={1.8} />
                </div>
                <span className="text-[10px] text-ink-700">{item.label}</span>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
