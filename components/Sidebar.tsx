"use client";

import { useState } from "react";
import { chatMessages, stats, featuredMatch } from "@/lib/data";

function StatRow({
  label,
  home,
  away,
}: {
  label: string;
  home: number;
  away: number;
}) {
  const total = home + away || 1;
  return (
    <div>
      <div className="flex justify-between text-xs font-semibold">
        <span>{home}</span>
        <span className="text-muted">{label}</span>
        <span>{away}</span>
      </div>
      <div className="mt-1 flex h-1.5 gap-0.5 overflow-hidden rounded-full">
        <span
          className="bg-gold"
          style={{ width: `${(home / total) * 100}%` }}
        />
        <span
          className="bg-surface-3"
          style={{ width: `${(away / total) * 100}%` }}
        />
      </div>
    </div>
  );
}

export default function Sidebar() {
  const [tab, setTab] = useState<"chat" | "stats">("stats");
  const m = featuredMatch;

  return (
    <aside className="flex flex-col rounded-2xl bg-surface p-3">
      <div className="grid grid-cols-2 gap-1 rounded-lg bg-surface-2 p-1">
        <button
          onClick={() => setTab("chat")}
          className={`rounded-md py-2 text-sm font-semibold transition-colors ${
            tab === "chat" ? "bg-surface-3 text-gold" : "text-muted hover:text-white"
          }`}
        >
          💬 Chat
        </button>
        <button
          onClick={() => setTab("stats")}
          className={`rounded-md py-2 text-sm font-semibold transition-colors ${
            tab === "stats" ? "bg-surface-3 text-gold" : "text-muted hover:text-white"
          }`}
        >
          📊 Phân tích
        </button>
      </div>

      {tab === "stats" ? (
        <div className="mt-4 flex-1">
          <h3 className="text-base font-bold">Thống kê trận đấu</h3>
          <div className="mt-2 flex items-center justify-between rounded-lg bg-surface-2 px-3 py-2 text-sm font-bold">
            <span>{m.home}</span>
            <span className="text-gold">
              {m.homeScore} - {m.awayScore}
            </span>
            <span>{m.away}</span>
          </div>
          <div className="mt-4 space-y-4">
            <StatRow label="Kiểm soát bóng (%)" home={stats.possession.home} away={stats.possession.away} />
            <StatRow label="Dứt điểm" home={stats.shots.home} away={stats.shots.away} />
            <StatRow label="Trúng đích" home={stats.shotsOnTarget.home} away={stats.shotsOnTarget.away} />
            <StatRow label="Phạt góc" home={stats.corners.home} away={stats.corners.away} />
            <StatRow label="Phạm lỗi" home={stats.fouls.home} away={stats.fouls.away} />
            <StatRow label="Thẻ vàng" home={stats.yellowCards.home} away={stats.yellowCards.away} />
          </div>
        </div>
      ) : (
        <div className="mt-4 flex flex-1 flex-col">
          <div className="flex-1 space-y-3 overflow-y-auto">
            {chatMessages.map((c) => (
              <div key={c.id} className="rounded-lg bg-surface-2 px-3 py-2 text-sm">
                <span className="font-semibold text-gold">{c.user}: </span>
                <span className="text-white/90">{c.text}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <input
              placeholder="Nhập tin nhắn…"
              className="w-full rounded-lg border border-white/10 bg-surface-2 px-3 py-2 text-sm outline-none placeholder:text-muted focus:border-gold/50"
            />
            <button className="gold-gradient rounded-lg px-3 text-sm font-bold text-black">
              Gửi
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
