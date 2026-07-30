import { featuredMatch } from "@/lib/data";
import Sidebar from "./Sidebar";

export default function LiveSection() {
  const m = featuredMatch;
  return (
    <section className="mx-auto max-w-7xl px-4 pt-6" id="truc-tiep">
      <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
        <div className="rounded-2xl bg-surface p-3">
          <div className="grid grid-cols-3 gap-2">
            {["Trực tiếp", "Mô phỏng", "Chia sẻ"].map((t, i) => (
              <button
                key={t}
                className={`rounded-lg py-2 text-sm font-semibold transition-colors ${
                  i === 0
                    ? "bg-surface-3 text-gold ring-1 ring-gold/50"
                    : "bg-surface-2 text-muted hover:text-white"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="gold-gradient mt-3 flex items-center justify-center gap-4 rounded-lg py-2 text-black">
            <span className="text-sm font-bold">{m.home}</span>
            <span className="rounded bg-black/80 px-2 py-0.5 text-sm font-black text-white">
              {m.homeScore}
            </span>
            <span className="text-xs font-bold">VS</span>
            <span className="rounded bg-black/80 px-2 py-0.5 text-sm font-black text-white">
              {m.awayScore}
            </span>
            <span className="text-sm font-bold">{m.away}</span>
          </div>

          <div className="relative mt-3 flex aspect-video items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-surface-2 to-black">
            <div className="pointer-events-none absolute inset-0 opacity-10 [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:48px_48px]" />
            <div className="relative text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold/90 text-2xl text-black">
                ▶
              </div>
              <p className="mt-4 text-sm font-semibold text-white/90">
                Khu vực trình phát video
              </p>
              <p className="mt-1 max-w-sm text-xs text-muted">
                Vị trí nhúng nguồn phát có bản quyền (VD: kênh YouTube chính
                thức của giải đấu). Bản demo dùng placeholder.
              </p>
            </div>
            <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded bg-live px-2 py-1 text-[11px] font-bold uppercase">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
              Live {m.minute}
            </span>
          </div>
        </div>

        <Sidebar />
      </div>
    </section>
  );
}
