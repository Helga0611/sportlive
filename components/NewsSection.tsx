import { news } from "@/lib/data";

export default function NewsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-10" id="tin-tuc-home">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-extrabold">📰 Tin tức & nhận định</h2>
        <a
          href="/tin-tuc"
          className="text-sm font-semibold text-gold hover:underline"
        >
          Xem tất cả →
        </a>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {news.slice(0, 4).map((n) => (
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
              <h3 className="mt-2 line-clamp-2 text-sm font-bold group-hover:text-gold">
                {n.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs text-muted">{n.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
