import Link from "next/link";

const navItems = [
  { label: "Trang chủ", href: "/" },
  { label: "Lịch thi đấu", href: "/lich-thi-dau" },
  { label: "Bảng xếp hạng", href: "/bang-xep-hang" },
  { label: "KQBD", href: "/ket-qua" },
  { label: "Tin tức", href: "/tin-tuc" },
  { label: "Nhận định", href: "/nhan-dinh" },
];

export default function Header({ active = "/" }: { active?: string }) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-bg/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="gold-gradient flex h-9 w-9 items-center justify-center rounded-full text-lg font-black text-black">
            S
          </span>
          <span className="text-lg font-extrabold tracking-wide">
            SPORT<span className="text-gold">LIVE</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                item.href === active
                  ? "text-gold"
                  : "text-muted hover:bg-surface-2 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button className="gold-gradient rounded-lg px-4 py-2 text-sm font-bold text-black transition-opacity hover:opacity-90">
          Đăng nhập
        </button>
      </div>
    </header>
  );
}
