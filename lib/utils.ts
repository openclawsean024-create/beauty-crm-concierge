import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateStr: string, opts: { weekday?: boolean } = {}) {
  const d = new Date(dateStr);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  if (opts.weekday) {
    const weekdayMap = ["日", "一", "二", "三", "四", "五", "六"];
    const wd = weekdayMap[d.getDay()];
    return `${yyyy}/${mm}/${dd} (${wd})`;
  }
  return `${yyyy}/${mm}/${dd}`;
}

export function greetingByHour(hour: number = new Date().getHours()) {
  if (hour < 11) return "早安";
  if (hour < 14) return "午安";
  if (hour < 18) return "下午好";
  return "晚安";
}
