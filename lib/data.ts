export type Match = {
  id: string;
  league: string;
  home: string;
  away: string;
  homeScore?: number;
  awayScore?: number;
  time: string;
  status: "live" | "upcoming" | "finished";
  minute?: string;
};

export const featuredMatch: Match = {
  id: "m1",
  league: "V-League Demo",
  home: "Rồng Vàng FC",
  away: "Sao Băng United",
  homeScore: 1,
  awayScore: 2,
  time: "19:15",
  status: "live",
  minute: "67'",
};

export const matches: Match[] = [
  featuredMatch,
  { id: "m2", league: "V-League Demo", home: "Hải Đăng FC", away: "Phượng Hoàng SC", homeScore: 0, awayScore: 0, time: "19:15", status: "live", minute: "23'" },
  { id: "m3", league: "Cúp Quốc Gia Demo", home: "Thăng Long FC", away: "Biển Xanh FC", time: "21:00", status: "upcoming" },
  { id: "m4", league: "Cúp Quốc Gia Demo", home: "Núi Lửa United", away: "Gió Bấc FC", time: "21:00", status: "upcoming" },
  { id: "m5", league: "V-League Demo", home: "Ánh Dương SC", away: "Bạch Mã FC", homeScore: 3, awayScore: 1, time: "17:00", status: "finished" },
  { id: "m6", league: "V-League Demo", home: "Sư Tử Đỏ", away: "Đại Bàng Xanh", homeScore: 2, awayScore: 2, time: "17:00", status: "finished" },
];

export type NewsItem = {
  id: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
};

export const news: NewsItem[] = [
  { id: "n1", title: "Vòng 12 khép lại với cơn mưa bàn thắng", category: "Tin tức", date: "2026-07-29", excerpt: "Tổng cộng 18 bàn thắng được ghi trong 5 trận đấu cuối tuần qua." },
  { id: "n2", title: "Rồng Vàng FC công bố tân binh trẻ tuổi", category: "Chuyển nhượng", date: "2026-07-28", excerpt: "Tiền vệ 19 tuổi gia nhập với bản hợp đồng 3 năm." },
  { id: "n3", title: "Nhận định lượt trận giữa tuần: Ai sẽ bứt phá?", category: "Nhận định", date: "2026-07-28", excerpt: "Cuộc đua top 3 đang nóng hơn bao giờ hết trước giai đoạn lượt về." },
  { id: "n4", title: "BXH Vua phá lưới: Cuộc đua song mã", category: "Thống kê", date: "2026-07-27", excerpt: "Hai chân sút dẫn đầu chỉ cách nhau đúng một bàn thắng." },
];

export const chatMessages = [
  { id: "c1", user: "minh_fan", text: "Trận này hay quá anh em ơi!" },
  { id: "c2", user: "thuha99", text: "Đội khách đá pressing tốt thật" },
  { id: "c3", user: "bongda_vn", text: "Chờ hiệp 2 xem có lật kèo không" },
  { id: "c4", user: "lan_anh", text: "Thủ môn hôm nay cản phá xuất sắc" },
  { id: "c5", user: "quang_teo", text: "10 phút cuối rồi, căng thẳng ghê" },
];

export const stats = {
  possession: { home: 42, away: 58 },
  shots: { home: 9, away: 14 },
  shotsOnTarget: { home: 4, away: 6 },
  corners: { home: 3, away: 7 },
  fouls: { home: 11, away: 8 },
  yellowCards: { home: 2, away: 1 },
};
