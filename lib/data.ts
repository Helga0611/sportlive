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
  image: string;
};

export const news: NewsItem[] = [
  { id: "n1", title: "Vòng 12 khép lại với cơn mưa bàn thắng", category: "Tin tức", date: "2026-07-29", excerpt: "Tổng cộng 18 bàn thắng được ghi trong 5 trận đấu cuối tuần qua.", image: "https://picsum.photos/seed/sport1/640/360" },
  { id: "n2", title: "Rồng Vàng FC công bố tân binh trẻ tuổi", category: "Chuyển nhượng", date: "2026-07-28", excerpt: "Tiền vệ 19 tuổi gia nhập với bản hợp đồng 3 năm.", image: "https://picsum.photos/seed/sport2/640/360" },
  { id: "n3", title: "Nhận định lượt trận giữa tuần: Ai sẽ bứt phá?", category: "Nhận định", date: "2026-07-28", excerpt: "Cuộc đua top 3 đang nóng hơn bao giờ hết trước giai đoạn lượt về.", image: "https://picsum.photos/seed/sport3/640/360" },
  { id: "n4", title: "BXH Vua phá lưới: Cuộc đua song mã", category: "Thống kê", date: "2026-07-27", excerpt: "Hai chân sút dẫn đầu chỉ cách nhau đúng một bàn thắng.", image: "https://picsum.photos/seed/sport4/640/360" },
  { id: "n5", title: "Hậu trường buổi tập trước derby thành phố", category: "Tin tức", date: "2026-07-26", excerpt: "Không khí căng thẳng nhưng đầy quyết tâm trước trận cầu tâm điểm.", image: "https://picsum.photos/seed/sport5/640/360" },
  { id: "n6", title: "Chấn thương và cơ hội cho dàn cầu thủ trẻ", category: "Nhận định", date: "2026-07-25", excerpt: "Lứa U21 đang được trao nhiều phút thi đấu hơn bao giờ hết.", image: "https://picsum.photos/seed/sport6/640/360" },
  { id: "n7", title: "Phong độ sân khách ấn tượng của Sao Băng United", category: "Thống kê", date: "2026-07-24", excerpt: "5 trận sân khách gần nhất: 4 thắng, 1 hoà — thành tích tốt nhất giải.", image: "https://picsum.photos/seed/sport7/640/360" },
  { id: "n8", title: "Lịch thi đấu giai đoạn lượt về chính thức công bố", category: "Tin tức", date: "2026-07-23", excerpt: "Giai đoạn lượt về khởi tranh từ giữa tháng 8 với nhiều thay đổi.", image: "https://picsum.photos/seed/sport8/640/360" },
];

export type StandingRow = {
  pos: number;
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gd: number;
  points: number;
};

export const standings: StandingRow[] = [
  { pos: 1, team: "Rồng Vàng FC", played: 12, won: 9, drawn: 2, lost: 1, gd: 18, points: 29 },
  { pos: 2, team: "Sao Băng United", played: 12, won: 8, drawn: 3, lost: 1, gd: 15, points: 27 },
  { pos: 3, team: "Ánh Dương SC", played: 12, won: 7, drawn: 2, lost: 3, gd: 9, points: 23 },
  { pos: 4, team: "Thăng Long FC", played: 12, won: 6, drawn: 3, lost: 3, gd: 6, points: 21 },
  { pos: 5, team: "Hải Đăng FC", played: 12, won: 5, drawn: 4, lost: 3, gd: 3, points: 19 },
  { pos: 6, team: "Phượng Hoàng SC", played: 12, won: 5, drawn: 2, lost: 5, gd: 0, points: 17 },
  { pos: 7, team: "Biển Xanh FC", played: 12, won: 4, drawn: 3, lost: 5, gd: -3, points: 15 },
  { pos: 8, team: "Sư Tử Đỏ", played: 12, won: 3, drawn: 5, lost: 4, gd: -4, points: 14 },
  { pos: 9, team: "Đại Bàng Xanh", played: 12, won: 3, drawn: 4, lost: 5, gd: -6, points: 13 },
  { pos: 10, team: "Núi Lửa United", played: 12, won: 3, drawn: 2, lost: 7, gd: -9, points: 11 },
  { pos: 11, team: "Bạch Mã FC", played: 12, won: 2, drawn: 3, lost: 7, gd: -12, points: 9 },
  { pos: 12, team: "Gió Bấc FC", played: 12, won: 1, drawn: 3, lost: 8, gd: -17, points: 6 },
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
