export default function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-6">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1a2a6c] via-[#2748b0] to-[#1a2a6c] px-8 py-12 text-center">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_30%,white_1px,transparent_1px),radial-gradient(circle_at_80%_70%,white_1px,transparent_1px)] [background-size:60px_60px]" />
        <p className="relative text-sm font-semibold uppercase tracking-widest text-white/70">
          Cộng đồng dự đoán tỉ số
        </p>
        <h1 className="relative mt-3 text-3xl font-black uppercase italic md:text-5xl">
          Dự đoán không khó
          <span className="mt-1 block text-gold drop-shadow">
            Đoán trúng rinh quà
          </span>
        </h1>
        <p className="relative mt-4 text-sm text-white/80">
          Tham gia dự đoán tỉ số hoàn toàn miễn phí cùng cộng đồng — dữ liệu
          minh hoạ cho bản demo.
        </p>
        <div className="relative mt-6 flex justify-center gap-2">
          <span className="h-1.5 w-8 rounded-full bg-gold" />
          <span className="h-1.5 w-2 rounded-full bg-white/30" />
          <span className="h-1.5 w-2 rounded-full bg-white/30" />
        </div>
      </div>
    </section>
  );
}
