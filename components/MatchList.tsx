import { matches, type Match } from "@/lib/data";

function MatchCard({ m }: { m: Match }) {
  return (
    <article className="rounded-xl bg-surface p-4 transition-colors hover:bg-surface-2">
      <div className="flex items-center justify-between text-xs text-muted">
        <span>{m.league}</span>
        {m.status === "live" ? (
          <span className="flex items-center gap-1.5 font-bold uppercase text-live">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-live" />
            {m.minute}
          </span>
        ) : m.status === "finished" ? (
          <span>Kết thúc</span>
        ) : (
          <span>{m.time}</span>
        )}
      </div>
      <div className="mt-3 space-y-2">
        {[
          { name: m.home, score: m.homeScore },
          { name: m.away, score: m.awayScore },
        ].map((t) => (
          <div key={t.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-surface-3 text-xs font-bold text-gold">
                {t.name.charAt(0)}
              </span>
              <span className="text-sm font-semibold">{t.name}</span>
            </div>
            <span className="text-sm font-black text-gold">
              {t.score ?? "–"}
            </span>
          </div>
        ))}
      </div>
    </article>
  );
}

export default function MatchList() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-10" id="lich-thi-dau">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-extrabold">
          ⚽ Lịch thi đấu & kết quả
        </h2>
        <a
          href="/lich-thi-dau"
          className="text-sm font-semibold text-gold hover:underline"
        >
          Xem tất cả →
        </a>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {matches.map((m) => (
          <MatchCard key={m.id} m={m} />
        ))}
      </div>
    </section>
  );
}
