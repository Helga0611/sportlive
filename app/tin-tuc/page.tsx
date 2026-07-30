import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { news } from "@/lib/data";

export const metadata: Metadata = {
  title: "Tin tức bóng đá",
  description:
    "Tin tức bóng đá mới nhất: chuyển nhượng, hậu trường, thống kê và các vòng đấu. Dữ liệu minh hoạ.",
};

export default function Page() {
  return (
    <PageShell
      active="/tin-tuc"
      title="📰 Tin tức"
      subtitle="Tin tức mới nhất về các giải đấu, đội bóng và cầu thủ."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {news.map((n) => (
          <article
            key={n.id}
            className="group overflow-hidden rounded-xl bg-surface transition-colors hover:bg-surface-2"
          >
            <div className="aspect-video overflow-hidden">
              <img
                src={n.image}
                alt={n.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="p-4">
              <div className="flex items-center gap-2 text-[11px] text-muted">
                <span className="rounded bg-gold/15 px-1.5 py-0.5 font-bold text-gold">
                  {n.category}
                </span>
                <time dateTime={n.date}>{n.date}</time>
              </div>
              <h2 className="mt-2 line-clamp-2 text-sm font-bold group-hover:text-gold">
                {n.title}
              </h2>
              <p className="mt-1 line-clamp-2 text-xs text-muted">{n.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
