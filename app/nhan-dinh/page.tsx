import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { matches, news } from "@/lib/data";

export const metadata: Metadata = {
  title: "Nhận định bóng đá",
  description:
    "Nhận định, phân tích chuyên sâu trước các trận đấu: phong độ, đối đầu, đội hình dự kiến. Dữ liệu minh hoạ.",
};

export default function Page() {
  const upcoming = matches.filter((m) => m.status === "upcoming");
  const analysis = news.filter((n) => n.category === "Nhận định");
  return (
    <PageShell
      active="/nhan-dinh"
      title="🔎 Nhận định"
      subtitle="Phân tích phong độ, lịch sử đối đầu và dự đoán trước mỗi trận đấu."
    >
      <h2 className="text-lg font-extrabold">Trận sắp diễn ra</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {upcoming.map((m) => (
          <article key={m.id} className="rounded-xl bg-surface p-5">
            <p className="text-xs text-muted">
              {m.league} · {m.time}
            </p>
            <h3 className="mt-2 text-base font-bold">
              {m.home} <span className="text-muted">vs</span> {m.away}
            </h3>
            <p className="mt-2 text-sm text-muted">
              Hai đội đang có phong độ trái ngược ở giai đoạn lượt đi. Cộng đồng
              đang nghiêng về một trận đấu nhiều bàn thắng.
            </p>
            <span className="mt-3 inline-block rounded-lg bg-surface-3 px-3 py-1.5 text-xs font-bold text-gold">
              Dự đoán cùng cộng đồng →
            </span>
          </article>
        ))}
      </div>

      <h2 className="mt-10 text-lg font-extrabold">Bài phân tích</h2>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        {analysis.map((n) => (
          <article
            key={n.id}
            className="group flex gap-4 rounded-xl bg-surface p-4 transition-colors hover:bg-surface-2"
          >
            <img
              src={n.image}
              alt={n.title}
              className="h-20 w-32 shrink-0 rounded-lg object-cover"
              loading="lazy"
            />
            <div>
              <time dateTime={n.date} className="text-[11px] text-muted">
                {n.date}
              </time>
              <h3 className="mt-1 line-clamp-2 text-sm font-bold group-hover:text-gold">
                {n.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs text-muted">{n.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
