export default function Footer() {
  return (
    <footer className="mt-12 border-t border-white/5 bg-surface">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="gold-gradient flex h-8 w-8 items-center justify-center rounded-full font-black text-black">
              S
            </span>
            <span className="font-extrabold">
              SPORT<span className="text-gold">LIVE</span>
            </span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted">
            Dự án demo giao diện nền tảng theo dõi thể thao. Dữ liệu hiển thị
            chỉ mang tính minh hoạ.
          </p>
        </div>
        {[
          {
            title: "Chuyên mục",
            links: ["Lịch thi đấu", "Bảng xếp hạng", "Kết quả", "Tin tức"],
          },
          {
            title: "Cộng đồng",
            links: ["Dự đoán tỉ số", "Bình luận", "Nhận định", "Thống kê"],
          },
          {
            title: "Thông tin",
            links: ["Giới thiệu", "Điều khoản", "Chính sách", "Liên hệ"],
          },
        ].map((col) => (
          <div key={col.title}>
            <h3 className="text-sm font-bold uppercase tracking-wide text-white/90">
              {col.title}
            </h3>
            <ul className="mt-3 space-y-2">
              {col.links.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-sm text-muted transition-colors hover:text-gold"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/5 py-4 text-center text-xs text-muted">
        © {new Date().getFullYear()} SportLive Demo. Built with Next.js.
      </div>
    </footer>
  );
}
