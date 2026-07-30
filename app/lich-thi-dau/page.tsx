import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { matches } from "@/lib/data";

export const metadata: Metadata = {
  title: "Lịch thi đấu bóng đá",
  description:
    "Lịch thi đấu các trận bóng đá sắp diễn ra: giờ đá, giải đấu, đội hình. Dữ liệu minh hoạ.",
};

export default function Page() {
  const upcoming = matches.filter((m) => m.status !== "finished");
  return (
    <PageShell
      active="/lich-thi-dau"
      title="⚽ Lịch thi đấu"
      subtitle="Các trận đang diễn ra và sắp diễn ra. Bấm vào trận đấu để xem chi tiết."
    >
      <div className="overflow-hidden rounded-xl bg-surface">
        {upcoming.map((m, i) => (
          <div
            key={m.id}
            className={`flex flex-wrap items-center gap-4 px-5 py-4 transition-colors hover:bg-surface-2 ${
              i > 0 ? "border-t border-white/5" : ""
            }`}
          >
            <span className="w-28 text-xs text-muted">{m.league}</span>
            <span className="flex-1 text-sm font-semibold">
              {m.home} <span className="text-muted">vs</span> {m.away}
            </span>
            {m.status === "live" ? (
              <span className="flex items-center gap-1.5 rounded bg-live/15 px-2 py-1 text-xs font-bold uppercase text-live">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-live" />
                Live {m.minute} · {m.homeScore}-{m.awayScore}
              </span>
            ) : (
              <span className="rounded bg-surface-3 px-2 py-1 text-xs font-bold text-gold">
                {m.time}
              </span>
            )}
          </div>
        ))}
      </div>
    </PageShell>
  );
}
