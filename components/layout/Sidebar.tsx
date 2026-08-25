"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Home,
  CalendarCheck,
  Sparkles,
  Image as ImageIcon,
  Bell,
  BookHeart,
  MessageCircle,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { id: "home", icon: Home, label: "會員首頁", href: "/" },
  { id: "booking", icon: CalendarCheck, label: "預約保養", href: "/booking" },
  { id: "plans", icon: Sparkles, label: "會員方案", href: "/plans" },
  { id: "effect", icon: ImageIcon, label: "效果紀錄", href: "/effect-records" },
  { id: "follow", icon: Bell, label: "回訪提醒", href: "/follow-up" },
  { id: "diary", icon: BookHeart, label: "美麗日誌", href: "/diary" },
  { id: "notify", icon: MessageCircle, label: "訊息通知", href: "/notifications" },
  { id: "profile", icon: User, label: "會員中心", href: "/profile" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col w-[200px] xl:w-[224px] shrink-0 bg-cream-100/80 backdrop-blur-md border-r border-gold-500/10">
      <div className="px-6 py-7">
        <Link href="/" className="block group">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center shadow-soft">
              <span className="font-serif-display text-white text-lg">美</span>
            </div>
            <div>
              <div className="font-serif-display text-base text-ink-900 leading-tight">
                美業回訪管家
              </div>
              <div className="text-[10px] text-ink-muted tracking-widest uppercase">
                BeautyFollow
              </div>
            </div>
          </div>
        </Link>
      </div>

      <nav className="flex-1 px-3 py-2 space-y-0.5">
        {navItems.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-colors",
                active
                  ? "text-ink-900 font-medium"
                  : "text-ink-muted hover:text-ink-700 hover:bg-cream-50"
              )}
            >
              {active && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-white/80 rounded-xl shadow-card border border-gold-500/10"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <Icon
                className={cn(
                  "relative z-10 h-[18px] w-[18px]",
                  active ? "text-gold-600" : "text-ink-muted"
                )}
                strokeWidth={1.6}
              />
              <span className="relative z-10">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 m-3 rounded-2xl bg-gradient-to-br from-cream-50 to-cream-200 border border-gold-500/15">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 rounded-full bg-gold-500 animate-glow" />
          <span className="text-[11px] text-ink-700 tracking-wider">本季尊享</span>
        </div>
        <p className="text-xs text-ink-700 leading-relaxed">
          VIP 會員專屬：預約任一療程，加贈 10 分鐘頭部 SPA。
        </p>
      </div>
    </aside>
  );
}

export function MobileBottomNav() {
  const pathname = usePathname();
  const items = navItems.slice(0, 5);

  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 glass-surface border-t border-gold-500/10">
      <div className="flex justify-around items-center px-2 py-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {items.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-colors min-w-[56px]",
                active ? "text-gold-600" : "text-ink-muted"
              )}
            >
              <Icon className="h-5 w-5" strokeWidth={active ? 2 : 1.6} />
              <span className="text-[10px] leading-none">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
