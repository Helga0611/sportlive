import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { standings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Bảng xếp hạng",
  description:
    "Bảng xếp hạng giải đấu: điểm số, hiệu số, thành tích của các đội bóng. Dữ liệu minh hoạ.",
};

export default function Page() {
  return (
    <PageShell
      active="/bang-xep-hang"
      title="🏆 Bảng xếp hạng"
      subtitle="V-League Demo · Vòng 12"
    >
      <div className="overflow-x-auto rounded-xl bg-surface">
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="border-b border-white/10 text-left text-xs uppercase text-muted">
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Đội</th>
              <th className="px-4 py-3 text-center">Trận</th>
              <th className="px-4 py-3 text-center">Thắng</th>
              <th className="px-4 py-3 text-center">Hoà</th>
              <th className="px-4 py-3 text-center">Thua</th>
              <th className="px-4 py-3 text-center">HS</th>
              <th className="px-4 py-3 text-center">Điểm</th>
            </tr>
          </thead>
          <tbody>
            {standings.map((r) => (
              <tr
                key={r.pos}
                className="border-b border-white/5 transition-colors last:border-0 hover:bg-surface-2"
              >
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex h-6 w-6 items-center justify-center rounded text-xs font-bold ${
                      r.pos <= 3
                        ? "gold-gradient text-black"
                        : r.pos >= standings.length - 1
                          ? "bg-live/20 text-live"
                          : "bg-surface-3 text-white"
                    }`}
                  >
                    {r.pos}
                  </span>
                </td>
                <td className="px-4 py-3 font-semibold">{r.team}</td>
                <td className="px-4 py-3 text-center text-muted">{r.played}</td>
                <td className="px-4 py-3 text-center text-muted">{r.won}</td>
                <td className="px-4 py-3 text-center text-muted">{r.drawn}</td>
                <td className="px-4 py-3 text-center text-muted">{r.lost}</td>
                <td className="px-4 py-3 text-center text-muted">
                  {r.gd > 0 ? `+${r.gd}` : r.gd}
                </td>
                <td className="px-4 py-3 text-center font-black text-gold">
                  {r.points}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageShell>
  );
}
