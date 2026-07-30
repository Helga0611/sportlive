import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { matches } from "@/lib/data";

export const metadata: Metadata = {
  title: "Kết quả bóng đá (KQBD)",
  description:
    "Kết quả các trận bóng đá mới nhất theo vòng đấu và giải đấu. Dữ liệu minh hoạ.",
};

export default function Page() {
  const finished = matches.filter((m) => m.status === "finished");
  return (
    <PageShell
      active="/ket-qua"
      title="🏁 Kết quả bóng đá"
      subtitle="Kết quả các trận đấu đã kết thúc, cập nhật theo vòng đấu."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {finished.map((m) => (
          <article key={m.id} className="rounded-xl bg-surface p-5">
            <p className="text-xs text-muted">{m.league} · Kết thúc</p>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-sm font-semibold">{m.home}</span>
              <span className="rounded-lg bg-surface-3 px-3 py-1 text-lg font-black text-gold">
                {m.homeScore} - {m.awayScore}
              </span>
              <span className="text-sm font-semibold">{m.away}</span>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
