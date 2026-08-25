"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight, TrendingUp, Calendar, Image as ImgIcon } from "lucide-react";
import { Sidebar, MobileBottomNav } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { effectRecords as records } from "@/data/mock";
import { formatDate, cn } from "@/lib/utils";

function RadarChart({ metrics }: { metrics: { hydration: number; pores: number; evenness: number; smoothness: number } }) {
  const data = [
    { key: "保水度", value: metrics.hydration, label: "保水度" },
    { key: "細緻", value: 100 - metrics.pores, label: "毛孔細緻" },
    { key: "均勻", value: metrics.evenness, label: "膚色均勻" },
    { key: "光滑", value: metrics.smoothness, label: "光滑度" },
  ];

  const size = 260;
  const cx = size / 2;
  const cy = size / 2;
  const r = 72;
  const axes = 4;
  const angle = (i: number) => (Math.PI * 2 * i) / axes - Math.PI / 2;

  const point = (val: number, i: number) => {
    const ratio = val / 100;
    return [cx + Math.cos(angle(i)) * r * ratio, cy + Math.sin(angle(i)) * r * ratio];
  };

  const polyPoints = data.map((d, i) => point(d.value, i).join(",")).join(" ");

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-auto max-w-[280px]">
      {[0.25, 0.5, 0.75, 1].map((scale, idx) => (
        <polygon
          key={idx}
          points={Array.from({ length: axes })
            .map((_, i) => {
              const [x, y] = [cx + Math.cos(angle(i)) * r * scale, cy + Math.sin(angle(i)) * r * scale];
              return `${x},${y}`;
            })
            .join(" ")}
          fill="none"
          stroke="rgba(201,168,117,0.18)"
          strokeWidth="1"
        />
      ))}
      {Array.from({ length: axes }).map((_, i) => {
        const [x, y] = [cx + Math.cos(angle(i)) * r, cy + Math.sin(angle(i)) * r];
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="rgba(201,168,117,0.18)" />;
      })}
      <motion.polygon
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        points={polyPoints}
        fill="rgba(201,168,117,0.32)"
        stroke="#B8956A"
        strokeWidth="1.5"
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      />
      {data.map((d, i) => {
        const [x, y] = point(d.value, i);
        return <circle key={i} cx={x} cy={y} r="3" fill="#B8956A" />;
      })}
      {data.map((d, i) => {
        const [x, y] = [cx + Math.cos(angle(i)) * (r + 24), cy + Math.sin(angle(i)) * (r + 24)];
        return (
          <text
            key={d.key}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="11"
            fill="#5C4836"
            fontWeight="500"
          >
            {d.label}
          </text>
        );
      })}
    </svg>
  );
}


export default function EffectRecordsPage() {
  const [compareIdx, setCompareIdx] = useState({ left: 0, right: records.length - 1 });
  const before = records[compareIdx.left];
  const after = records[compareIdx.right];
  const latest = records[records.length - 1];
  const first = records[0];

  const improvement = first.metrics && latest.metrics
    ? Math.round(((latest.metrics.hydration + latest.metrics.smoothness + latest.metrics.evenness + (100 - latest.metrics.pores)) -
        (first.metrics.hydration + first.metrics.smoothness + first.metrics.evenness + (100 - first.metrics.pores))) / 4)
    : 0;

  return (
    <div className="min-h-screen flex bg-cream-100">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar />
        <main className="flex-1 px-4 sm:px-6 lg:px-10 py-6 pb-24 lg:pb-10">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h1 className="font-serif-display text-xl lg:text-2xl text-ink-900">效果紀錄</h1>
              <p className="text-xs text-ink-muted mt-1">看見肌膚的每一次細緻改變，每一次療程都被珍藏。</p>
            </div>
            <button className="px-4 py-2.5 rounded-full bg-white border border-gold-500/20 text-ink-700 text-xs flex items-center gap-1.5 hover:bg-gold-500/5">
              <ImgIcon className="h-3.5 w-3.5" />
              上傳新照片
            </button>
          </div>

          {/* 總體進步 */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
            <div className="bg-white rounded-card border border-gold-500/10 p-4 shadow-card">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-ink-muted tracking-widest">總體進步</span>
                <TrendingUp className="h-3.5 w-3.5 text-gold-600" />
              </div>
              <div className="font-display-num text-3xl font-semibold text-gold-600 leading-none">+{improvement}</div>
              <div className="text-[10px] text-ink-500 mt-1">綜合膚況指數</div>
            </div>
            {[
              { label: "保水度", from: first.metrics!.hydration, to: latest.metrics!.hydration },
              { label: "毛孔細緻", from: first.metrics!.pores, to: latest.metrics!.pores, invert: true },
              { label: "膚色均勻", from: first.metrics!.evenness, to: latest.metrics!.evenness },
            ].map((m) => {
              const diff = m.invert ? m.from - m.to : m.to - m.from;
              return (
                <div key={m.label} className="bg-white rounded-card border border-gold-500/10 p-4 shadow-card">
                  <div className="text-[10px] text-ink-muted tracking-widest mb-2">{m.label}</div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display-num text-3xl font-semibold text-gold-600 leading-none">
                      {m.to}
                    </span>
                    <span className="text-[11px] text-green-600">+{diff}</span>
                  </div>
                  <div className="mt-2 h-1 rounded-full bg-cream-200 overflow-hidden">
                    <div
                      className="h-full gold-gradient"
                      style={{ width: `${m.to}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Before / After 對比 */}
            <section className="lg:col-span-7 bg-white rounded-card shadow-card border border-gold-500/10 p-4 lg:p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif-display text-base lg:text-lg text-ink-900">療程前後對比</h2>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCompareIdx((c) => ({ ...c, left: Math.max(0, c.left - 1) }))}
                    disabled={compareIdx.left === 0}
                    className="h-7 w-7 rounded-full bg-cream-50 hover:bg-cream-100 flex items-center justify-center text-ink-700 disabled:opacity-30"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <span className="text-[10px] text-ink-500">
                    {before.sessionLabel} → {after.sessionLabel}
                  </span>
                  <button
                    onClick={() => setCompareIdx((c) => ({ ...c, left: Math.min(c.right - 1, c.left + 1) }))}
                    disabled={compareIdx.left >= compareIdx.right}
                    className="h-7 w-7 rounded-full bg-cream-50 hover:bg-cream-100 flex items-center justify-center text-ink-700 disabled:opacity-30"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[{ rec: before, label: "Before" }, { rec: after, label: after.isLatest ? "Latest" : "After" }].map(({ rec, label }) => (
                  <div key={rec.id} className="relative rounded-2xl overflow-hidden bg-cream-50 border border-gold-500/10">
                    <div className="relative aspect-[4/5]">
                      <img src={rec.image} alt={rec.sessionLabel} className="absolute inset-0 h-full w-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink-900/55 to-transparent" />
                      <span className="absolute top-2 left-2 px-2 py-0.5 text-[10px] bg-white/85 backdrop-blur-sm text-ink-700 rounded-full">
                        {label}
                      </span>
                    </div>
                    <div className="p-3">
                      <div className="font-display-num text-[11px] text-ink-500">{formatDate(rec.date)}</div>
                      <div className="text-sm text-ink-900 font-medium">{rec.sessionLabel}</div>
                      {rec.notes && <div className="text-[10px] text-ink-500 mt-1 leading-relaxed">{rec.notes}</div>}
                    </div>
                  </div>
                ))}
              </div>

              {/* timeline bar */}
              <div className="mt-5">
                <div className="relative h-1.5 rounded-full bg-cream-200 mx-3">
                  <div className="absolute inset-y-0 left-0 right-0 gold-gradient rounded-full" />
                  {records.map((r, i) => {
                    const pct = records.length === 1 ? 50 : (i / (records.length - 1)) * 100;
                    return (
                      <button
                        key={r.id}
                        onClick={() => setCompareIdx({ left: Math.min(i, compareIdx.right), right: Math.max(i, compareIdx.left) })}
                        className="absolute -top-1.5 h-4 w-4 rounded-full bg-white border-2 border-gold-500 shadow-soft -translate-x-1/2 hover:scale-110 transition-transform"
                        style={{ left: `${pct}%` }}
                        title={r.sessionLabel}
                      />
                    );
                  })}
                </div>
                <div className="flex justify-between mt-2 text-[10px] text-ink-muted">
                  <span>{formatDate(first.date)}</span>
                  <span>{formatDate(latest.date)}</span>
                </div>
              </div>
            </section>

            {/* 膚況雷達圖 + 顧問註記 */}
            <section className="lg:col-span-5 space-y-5">
              <div className="bg-white rounded-card shadow-card border border-gold-500/10 p-4 lg:p-5">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="font-serif-display text-base lg:text-lg text-ink-900">膚況指標</h2>
                  <span className="text-[10px] text-ink-m500 px-2 py-0.5 bg-gold-300/30 rounded-full text-gold-700">
                    最新
                  </span>
                </div>
                <p className="text-[11px] text-ink-500 mb-3">{latest.sessionLabel} · {formatDate(latest.date)}</p>
                <div className="flex justify-center">
                  <RadarChart metrics={latest.metrics!} />
                </div>
              </div>

              <div className="bg-white rounded-card shadow-card border border-gold-500/10 p-4 lg:p-5">
                <h2 className="font-serif-display text-base text-ink-900 mb-3">顧問註記</h2>
                <div className="flex items-start gap-3 mb-3">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80"
                    className="h-10 w-10 rounded-full object-cover ring-2 ring-gold-300/40"
                  />
                  <div className="flex-1">
                    <div className="text-xs font-medium text-ink-900">李麗金 · 資深顧問</div>
                    <div className="text-[10px] text-ink-m500 mt-0.5 flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(latest.date)}
                    </div>
                  </div>
                </div>
                <div className="bg-cream-50 rounded-2xl p-3 relative">
                  <div className="absolute -top-1.5 left-6 w-3 h-3 bg-cream-50 rotate-45 border-l border-t border-gold-500/10" />
                  <p className="text-[12px] text-ink-700 leading-relaxed">
                    心妍這三次的膚況進步非常顯著，保水度提升 +39，光澤度也明顯改善。建議下個週期加入煥亮緊緻療程，鞏固現有成果。
                  </p>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
      <MobileBottomNav />
    </div>
  );
}
