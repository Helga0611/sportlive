export default function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-6">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#16246e] via-[#2748b0] to-[#16246e]">
        {/* decorative light streaks */}
        <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_20%_30%,white_1px,transparent_1px),radial-gradient(circle_at_80%_70%,white_1px,transparent_1px)] [background-size:60px_60px]" />
        <div className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 -bottom-24 h-72 w-72 rounded-full bg-gold/30 blur-3xl" />

        <div className="relative grid items-center gap-6 px-8 py-10 md:grid-cols-[1fr_auto_1fr]">
          {/* left player image */}
          <div className="hidden justify-center md:flex">
            <div className="relative">
              <img
                src="https://picsum.photos/seed/player-left/360/260"
                alt="Không khí sân vận động"
                className="h-52 w-72 rounded-xl object-cover opacity-90 shadow-2xl ring-2 ring-white/20 [mask-image:linear-gradient(to_right,transparent,black_20%,black)]"
              />
              <span className="absolute -bottom-3 -right-3 text-5xl drop-shadow">⚽</span>
            </div>
          </div>

          {/* center text */}
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/70">
              Cộng đồng dự đoán tỉ số
            </p>
            <h1 className="mt-2 text-3xl font-black uppercase italic leading-tight md:text-5xl">
              Dự đoán không khó
              <span className="mt-1 block text-gold drop-shadow">
                Đoán trúng rinh quà
              </span>
            </h1>
            <p className="mx-auto mt-3 max-w-md text-sm text-white/80">
              Dự đoán tỉ số không tốn phí — tham gia cùng cộng đồng ngay hôm nay.
            </p>
            <span className="mt-3 inline-block text-4xl">🎁</span>
          </div>

          {/* right player image */}
          <div className="hidden justify-center md:flex">
            <div className="relative">
              <img
                src="https://picsum.photos/seed/player-right/360/260"
                alt="Khoảnh khắc bóng đá"
                className="h-52 w-72 rounded-xl object-cover opacity-90 shadow-2xl ring-2 ring-white/20 [mask-image:linear-gradient(to_left,transparent,black_20%,black)]"
              />
              <span className="absolute -bottom-3 -left-3 text-5xl drop-shadow">🏆</span>
            </div>
          </div>
        </div>

        <div className="relative flex justify-center gap-2 pb-5">
          <span className="h-1.5 w-8 rounded-full bg-gold" />
          <span className="h-1.5 w-2 rounded-full bg-white/30" />
          <span className="h-1.5 w-2 rounded-full bg-white/30" />
        </div>
      </div>
    </section>
  );
}
