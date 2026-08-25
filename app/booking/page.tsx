"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalIcon,
  Clock,
  MapPin,
  Plus,
  Check,
  X,
} from "lucide-react";
import { Sidebar, MobileBottomNav } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import {
  appointments,
  treatments,
  consultants,
  getTreatment,
} from "@/data/mock";
import { cn, formatDate } from "@/lib/utils";

const weekdayLabel = ["日", "一", "二", "三", "四", "五", "六"];

function buildMonthGrid(year: number, month: number) {
  const first = new Date(year, month, 1);
  const startDay = first.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: Array<{ date: number | null; iso: string | null }> = [];
  for (let i = 0; i < startDay; i++) cells.push({ date: null, iso: null });
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    cells.push({ date: d, iso });
  }
  while (cells.length % 7 !== 0) cells.push({ date: null, iso: null });
  return cells;
}

export default function BookingPage() {
  const today = new Date(2024, 5, 18); // 固定到示範日期
  const [view, setView] = useState<"month" | "list">("month");
  const [cur, setCur] = useState({ y: today.getFullYear(), m: today.getMonth() });
  const [flowOpen, setFlowOpen] = useState(false);
  const [flowStep, setFlowStep] = useState(0);
  const [flow, setFlow] = useState({
    treatmentId: "T-01",
    consultantId: "C-01",
    date: "2024-06-28",
    time: "14:00",
  });

  const grid = useMemo(() => buildMonthGrid(cur.y, cur.m), [cur]);
  const apptByDate = useMemo(() => {
    const m = new Map<string, typeof appointments>();
    appointments.forEach((a) => {
      if (!m.has(a.date)) m.set(a.date, []);
      m.get(a.date)!.push(a);
    });
    return m;
  }, []);

  const upcoming = appointments.filter((a) => new Date(a.date) >= today).sort((a, b) => a.date.localeCompare(b.date));
  const completed = appointments.filter((a) => a.status === "completed").sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="min-h-screen flex bg-cream-100">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar />
        <main className="flex-1 px-4 sm:px-6 lg:px-10 py-6 pb-24 lg:pb-10">
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <div>
              <h1 className="font-serif-display text-xl lg:text-2xl text-ink-900">預約保養</h1>
              <p className="text-xs text-ink-muted mt-1">挑選您喜愛的療程與時段，我們將為您保留最舒適的房間。</p>
            </div>
            <button
              onClick={() => { setFlowOpen(true); setFlowStep(0); }}
              className="px-4 py-2.5 rounded-full gold-gradient text-white text-xs font-medium flex items-center gap-1.5 shadow-soft hover:shadow-lift transition-all"
            >
              <Plus className="h-4 w-4" strokeWidth={2} />
              新增預約
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* 行事曆 */}
            <section className="lg:col-span-7 bg-white rounded-card shadow-card border border-gold-500/10 p-4 lg:p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCur((p) => (p.m === 0 ? { y: p.y - 1, m: 11 } : { ...p, m: p.m - 1 }))}
                    className="h-8 w-8 rounded-full hover:bg-cream-50 flex items-center justify-center text-ink-700"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <div className="font-serif-display text-lg text-ink-900 min-w-[140px] text-center">
                    {cur.y} 年 {cur.m + 1} 月
                  </div>
                  <button
                    onClick={() => setCur((p) => (p.m === 11 ? { y: p.y + 1, m: 0 } : { ...p, m: p.m + 1 }))}
                    className="h-8 w-8 rounded-full hover:bg-cream-50 flex items-center justify-center text-ink-700"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex items-center gap-1 rounded-full bg-cream-50 p-1 text-[11px]">
                  {(["month", "list"] as const).map((v) => (
                    <button
                      key={v}
                      onClick={() => setView(v)}
                      className={cn(
                        "px-3 py-1 rounded-full transition-colors",
                        view === v ? "bg-white shadow-card text-ink-900" : "text-ink-500"
                      )}
                    >
                      {v === "month" ? "月曆" : "列表"}
                    </button>
                  ))}
                </div>
              </div>

              {view === "month" && (
                <>
                  <div className="grid grid-cols-7 gap-1 text-[10px] text-ink-muted tracking-wider mb-2">
                    {weekdayLabel.map((w) => <div key={w} className="text-center py-1">{w}</div>)}
                  </div>
                  <div className="grid grid-cols-7 gap-1">
                    {grid.map((c, i) => {
                      const list = c.iso ? apptByDate.get(c.iso) || [] : [];
                      const isToday = c.iso === "2024-06-18";
                      return (
                        <div
                          key={i}
                          className={cn(
                            "relative aspect-square rounded-xl p-1.5 text-xs",
                            c.date ? "hover:bg-cream-50" : "",
                            list.length > 0 ? "bg-gold-300/15" : ""
                          )}
                        >
                          {c.date && (
                            <>
                              <span className={cn(
                                "inline-block h-6 w-6 leading-6 text-center rounded-full font-display-num",
                                isToday ? "bg-gold-500 text-white" : "text-ink-700"
                              )}>
                                {c.date}
                              </span>
                              {list.length > 0 && (
                                <div className="absolute bottom-1.5 left-1.5 right-1.5 flex gap-0.5">
                                  {list.slice(0, 3).map((a) => (
                                    <span
                                      key={a.id}
                                      className={cn(
                                        "h-1 flex-1 rounded-full",
                                        a.status === "upcoming" ? "bg-gold-500" : "bg-ink-300"
                                      )}
                                    />
                                  ))}
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              {view === "list" && (
                <div className="space-y-2.5">
                  {[...upcoming, ...completed].map((a) => {
                    const t = getTreatment(a.treatmentId)!;
                    return (
                      <div
                        key={a.id}
                        className="flex items-center gap-3 p-3 rounded-2xl hover:bg-cream-50 border border-gold-500/10"
                      >
                        <img src={t.image} className="h-14 w-14 rounded-xl object-cover" />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm text-ink-900 font-medium">{t.name}</div>
                          <div className="text-[11px] text-ink-500 mt-0.5 flex items-center gap-2">
                            <CalIcon className="h-3 w-3" />
                            <span className="font-display-num">{formatDate(a.date, { weekday: true })} {a.time}</span>
                            <span>·</span>
                            <MapPin className="h-3 w-3" />
                            <span>{a.room}</span>
                          </div>
                        </div>
                        <span className={cn(
                          "px-2.5 py-0.5 rounded-full text-[10px] tracking-wider",
                          a.status === "upcoming"
                            ? "bg-gold-300/30 text-gold-700"
                            : a.status === "completed"
                            ? "bg-cream-200 text-ink-500"
                            : "bg-accent-rose/30 text-ink-700"
                        )}>
                          {a.status === "upcoming" ? "即將到來" : a.status === "completed" ? "已完成" : "已取消"}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* 即將到來 */}
            <section className="lg:col-span-5 space-y-4">
              <div className="bg-white rounded-card shadow-card border border-gold-500/10 p-4 lg:p-5">
                <h2 className="font-serif-display text-base text-ink-900 mb-3">即將到來</h2>
                <div className="space-y-3">
                  {upcoming.slice(0, 4).map((a) => {
                    const t = getTreatment(a.treatmentId)!;
                    return (
                      <div key={a.id} className="flex items-center gap-3">
                        <div className="text-center w-12 shrink-0">
                          <div className="font-display-num text-2xl text-gold-600 leading-none">
                            {a.date.split("-")[2]}
                          </div>
                          <div className="text-[10px] text-ink-muted mt-1">
                            {a.weekday} · {a.time}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-ink-900 truncate">{t.name}</div>
                          <div className="text-[11px] text-ink-500 mt-0.5 flex items-center gap-1.5">
                            <MapPin className="h-3 w-3" /> {a.store} {a.room}
                          </div>
                        </div>
                        <button className="text-[11px] text-gold-700 hover:text-gold-600 px-2 py-1 rounded-full hover:bg-gold-500/10">
                          編輯
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
      <MobileBottomNav />

      {/* 4 步預約流程 Modal */}
      <AnimatePresence>
        {flowOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink-900/40 backdrop-blur-sm p-4"
            onClick={() => setFlowOpen(false)}
          >
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              className="bg-cream-50 rounded-card w-full max-w-md overflow-hidden shadow-lift"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-5 py-4 border-b border-gold-500/10 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-gold-600 tracking-widest">STEP {flowStep + 1} / 4</div>
                  <h3 className="font-serif-display text-base text-ink-900 mt-0.5">
                    {["選擇療程", "選擇顧問", "選擇時段", "確認預約"][flowStep]}
                  </h3>
                </div>
                <button onClick={() => setFlowOpen(false)} className="h-8 w-8 rounded-full hover:bg-cream-100 flex items-center justify-center">
                  <X className="h-4 w-4 text-ink-500" />
                </button>
              </div>

              <div className="p-5 min-h-[280px]">
                {flowStep === 0 && (
                  <div className="space-y-2.5">
                    {treatments.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => { setFlow((f) => ({ ...f, treatmentId: t.id })); setFlowStep(1); }}
                        className={cn(
                          "w-full flex items-center gap-3 p-3 rounded-2xl border transition-all text-left",
                          flow.treatmentId === t.id
                            ? "border-gold-500 bg-white shadow-card"
                            : "border-gold-500/10 bg-white hover:border-gold-500/30"
                        )}
                      >
                        <img src={t.image} className="h-12 w-12 rounded-xl object-cover" />
                        <div className="flex-1">
                          <div className="text-sm font-medium text-ink-900">{t.name}</div>
                          <div className="text-[10px] text-ink-500 mt-0.5">{t.category} · {t.duration} 分鐘</div>
                        </div>
                        <span className="font-display-num text-sm text-gold-600">NT$ {t.price.toLocaleString()}</span>
                      </button>
                    ))}
                  </div>
                )}

                {flowStep === 1 && (
                  <div className="space-y-2.5">
                    {consultants.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => { setFlow((f) => ({ ...f, consultantId: c.id })); setFlowStep(2); }}
                        className={cn(
                          "w-full flex items-center gap-3 p-3 rounded-2xl border transition-all text-left",
                          flow.consultantId === c.id
                            ? "border-gold-500 bg-white shadow-card"
                            : "border-gold-500/10 bg-white hover:border-gold-500/30"
                        )}
                      >
                        <img src={c.avatar} className="h-12 w-12 rounded-full object-cover" />
                        <div className="flex-1">
                          <div className="text-sm font-medium text-ink-900">{c.name}</div>
                          <div className="text-[10px] text-ink-500 mt-0.5">{c.title} · {c.yearsExp} 年</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {flowStep === 2 && (
                  <div>
                    <div className="text-[11px] text-ink-500 mb-2">選擇日期</div>
                    <div className="grid grid-cols-7 gap-1 mb-4">
                      {Array.from({ length: 14 }).map((_, i) => {
                        const d = new Date(2024, 5, 19 + i);
                        const iso = `2024-06-${String(d.getDate()).padStart(2, "0")}`;
                        return (
                          <button
                            key={i}
                            onClick={() => setFlow((f) => ({ ...f, date: iso }))}
                            className={cn(
                              "aspect-square rounded-lg text-xs font-display-num",
                              flow.date === iso ? "bg-gold-500 text-white" : "bg-white border border-gold-500/10 hover:border-gold-500/30"
                            )}
                          >
                            {d.getDate()}
                          </button>
                        );
                      })}
                    </div>
                    <div className="text-[11px] text-ink-500 mb-2">選擇時段</div>
                    <div className="grid grid-cols-4 gap-2">
                      {["10:00", "11:30", "14:00", "15:30", "17:00", "18:30"].map((t) => (
                        <button
                          key={t}
                          onClick={() => { setFlow((f) => ({ ...f, time: t })); setFlowStep(3); }}
                          className={cn(
                            "py-2 rounded-full text-xs font-display-num transition-all",
                            flow.time === t ? "bg-gold-500 text-white" : "bg-white border border-gold-500/10 hover:border-gold-500/30"
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {flowStep === 3 && (
                  <div>
                    <div className="bg-white rounded-2xl p-4 border border-gold-500/10 space-y-2.5 text-sm">
                      <div className="flex justify-between">
                        <span className="text-ink-500">療程</span>
                        <span className="text-ink-900 font-medium">{getTreatment(flow.treatmentId)?.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-ink-500">顧問</span>
                        <span className="text-ink-900 font-medium">{consultants.find((c) => c.id === flow.consultantId)?.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-ink-500">時間</span>
                        <span className="text-ink-900 font-display-num font-medium">
                          {formatDate(flow.date, { weekday: true })} {flow.time}
                        </span>
                      </div>
                      <div className="divider-soft my-2" />
                      <div className="flex justify-between text-base">
                        <span className="text-ink-700">合計</span>
                        <span className="font-display-num text-gold-600 font-semibold">
                          NT$ {getTreatment(flow.treatmentId)?.price.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="px-5 py-4 border-t border-gold-500/10 flex items-center justify-between bg-cream-50">
                <button
                  onClick={() => setFlowStep((s) => Math.max(0, s - 1))}
                  disabled={flowStep === 0}
                  className="text-xs text-ink-500 disabled:opacity-30"
                >
                  上一步
                </button>
                <button
                  onClick={() => {
                    if (flowStep < 3) setFlowStep((s) => s + 1);
                    else setFlowOpen(false);
                  }}
                  className="px-5 py-2 rounded-full gold-gradient text-white text-xs font-medium flex items-center gap-1.5 shadow-soft"
                >
                  {flowStep === 3 ? "確認預約" : "下一步"}
                  {flowStep === 3 ? <Check className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
