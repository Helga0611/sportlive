const topics = [
  "Lời giới thiệu",
  "Lịch thi đấu cập nhật",
  "Thống kê chuyên sâu",
  "Cộng đồng dự đoán",
  "Tin chuyển nhượng",
  "Câu hỏi thường gặp",
];

export default function IntroSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-10" id="nhan-dinh">
      <div className="grid gap-6 rounded-2xl bg-surface p-6 lg:grid-cols-[240px_1fr]">
        <nav className="space-y-2">
          <h2 className="text-lg font-extrabold">Về SportLive</h2>
          {topics.map((t, i) => (
            <a
              key={t}
              href="#"
              className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                i === 0
                  ? "bg-surface-3 text-gold"
                  : "text-muted hover:bg-surface-2 hover:text-white"
              }`}
            >
              {t}
            </a>
          ))}
        </nav>
        <div className="space-y-4 text-sm leading-relaxed text-white/80">
          <p>
            SportLive là dự án demo giao diện nền tảng thể thao: nơi người hâm
            mộ theo dõi tỷ số trực tiếp, lịch thi đấu, thống kê chuyên sâu và
            cùng nhau dự đoán kết quả các trận cầu yêu thích. Toàn bộ dữ liệu
            trên trang là dữ liệu minh hoạ.
          </p>
          <div className="flex aspect-[3/1] items-center justify-center rounded-xl bg-gradient-to-br from-surface-2 to-surface-3 text-4xl">
            🏟️
          </div>
          <h3 className="text-base font-bold text-white">
            Vì sao chọn theo dõi thể thao tại SportLive?
          </h3>
          <p>
            Giao diện tối ưu cho trải nghiệm xem: cập nhật tỷ số nhanh, thống kê
            trực quan, khu vực bình luận sôi động và chuyên mục nhận định trước
            mỗi vòng đấu. Khi kết nối API dữ liệu thể thao có bản quyền, mọi con
            số trên trang sẽ được cập nhật theo thời gian thực.
          </p>
        </div>
      </div>
    </section>
  );
}
