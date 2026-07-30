# SportLive

Demo giao diện nền tảng theo dõi thể thao (Next.js 15 + Tailwind CSS 4 + TypeScript). Dữ liệu minh hoạ, theme tối với accent vàng gold, tối ưu SEO (metadata, Open Graph, sitemap, robots).

## Chạy local

```bash
npm install
npm run dev
# mở http://localhost:3000
```

## Deploy lên GitHub + Vercel

1. Tạo repo mới trên GitHub (https://github.com/new), ví dụ `sportlive`.
2. Trong thư mục project:

```bash
git init
git add .
git commit -m "Initial commit: SportLive demo"
git branch -M main
git remote add origin https://github.com/<username>/sportlive.git
git push -u origin main
```

3. Vào https://vercel.com/new → Import repo `sportlive` → giữ nguyên cấu hình mặc định (Vercel tự nhận Next.js) → Deploy.
4. (Tuỳ chọn) Trong Vercel → Settings → Environment Variables, đặt `NEXT_PUBLIC_SITE_URL` = domain thật để sitemap/robots/OG dùng đúng URL.

Sau đó mỗi lần `git push` lên `main`, Vercel tự động build và deploy.

## Cấu trúc

- `app/` — layout, page, sitemap, robots, global CSS
- `components/` — Header, Hero, SportTabs, LiveSection, Sidebar, MatchList, NewsSection, IntroSection, Footer
- `lib/data.ts` — dữ liệu mẫu (trận đấu, tin tức, chat, thống kê)

## Bước tiếp theo gợi ý

- Kết nối API dữ liệu thể thao hợp pháp (API-Football, football-data.org) để có tỷ số thật.
- Nhúng video highlight từ kênh YouTube chính thức của giải đấu vào khu vực player.
