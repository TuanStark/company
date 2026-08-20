export interface Client {
  name: string;
  category: string;
  location: string;
  year: string;
}

export const clientsData: Client[] = [
  { name: 'BMW MOTORSPORT', category: 'Ô Tô & Đổi Mới Kỹ Thuật Số', location: 'Munich, Đức', year: '2026' },
  { name: 'MAISON AURA', category: 'Thời Trang Xa Xỉ Haute Couture', location: 'Paris, Pháp', year: '2025' },
  { name: 'ARC DEVELOPMENTS', category: 'Bất Động Sản Cao Cấp', location: 'London, Vương Quốc Anh', year: '2025' },
  { name: 'NOVA QUANTUM', category: 'Trí Tuệ Nhân Tạo & Hạ Tầng Điện Toán', location: 'San Francisco, Hoa Kỳ', year: '2026' },
  { name: 'MONOLITH ATELIER', category: 'Kiến Trúc Đương Đại & Văn Hóa', location: 'Tokyo, Nhật Bản', year: '2025' },
  { name: 'NEXUS ENTERPRISE', category: 'Nền Tảng Phần Mềm B2B', location: 'Singapore / Toàn Cầu', year: '2026' },
];
