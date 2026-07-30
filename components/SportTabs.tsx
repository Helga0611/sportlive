"use client";

import { useState } from "react";

const filters = [
  { label: "Live", badge: 23, icon: "🔴" },
  { label: "Sắp tới", badge: 23, icon: "❤️" },
  { label: "Trận Hot", badge: 23, icon: "⚽" },
  { label: "BLV", badge: 23, icon: "🎙️" },
  { label: "Hôm nay", badge: 0, icon: "🏀" },
  { label: "Ngày mai", badge: 23, icon: "🎫" },
];

export default function SportTabs() {
  const [sport, setSport] = useState<"football" | "basketball">("football");
  const [filter, setFilter] = useState("Live");

  return (
    <section className="mx-auto max-w-7xl px-4 pt-8">
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => setSport("football")}
          className={`flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition-colors ${
            sport === "football"
              ? "gold-gradient text-black"
              : "bg-surface text-muted hover:text-white"
          }`}
        >
          ⚽ Bóng đá
        </button>
        <button
          onClick={() => setSport("basketball")}
          className={`flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition-colors ${
            sport === "basketball"
              ? "gold-gradient text-black"
              : "bg-surface text-muted hover:text-white"
          }`}
        >
          🏀 Bóng rổ
        </button>
      </div>

      <div className="scrollbar-none mt-4 flex gap-2 overflow-x-auto pb-1">
        {filters.map((f) => (
          <button
            key={f.label}
            onClick={() => setFilter(f.label)}
            className={`flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              filter === f.label
                ? "bg-surface-3 text-white ring-1 ring-gold/60"
                : "bg-surface text-muted hover:text-white"
            }`}
          >
            <span>{f.icon}</span>
            {f.label}
            <span className="rounded bg-gold px-1.5 py-0.5 text-[10px] font-bold text-black">
              {f.badge}
            </span>
          </button>
        ))}
        <div className="ml-auto hidden shrink-0 md:block">
          <select className="rounded-lg border border-white/10 bg-surface px-4 py-2 text-sm text-muted outline-none">
            <option>Giải đấu</option>
            <option>V-League Demo</option>
            <option>Cúp Quốc Gia Demo</option>
          </select>
        </div>
      </div>
    </section>
  );
}
