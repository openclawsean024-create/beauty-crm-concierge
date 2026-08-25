"use client";
import { Sidebar, MobileBottomNav } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { motion } from "framer-motion";

export default function Page() {
  return (
    <div className="min-h-screen flex bg-cream-100">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar />
        <main className="flex-1 px-4 sm:px-6 lg:px-10 py-6 pb-24 lg:pb-10 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-md"
          >
            <div className="text-6xl mb-4">✨</div>
            <h1 className="font-serif-display text-2xl text-ink-900 mb-2">會員方案</h1>
            <p className="text-sm text-ink-m500 leading-relaxed">完整查看您進行中與歷史的會員方案，掌握每一次美麗進度。</p>
            <p className="text-[11px] text-ink-300 mt-6 tracking-widest">PHASE 2 — 敬請期待</p>
          </motion.div>
        </main>
      </div>
      <MobileBottomNav />
    </div>
  );
}
