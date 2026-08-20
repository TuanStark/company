export interface EnterprisePillar {
  id: string;
  number: string;
  badge: string;
  title: string;
  painPoint: string;
  solution: string;
  businessImpact: string;
  deliverables: string[];
  metrics: { value: string; label: string };
  iconType: 'growth' | 'branding' | 'tech' | 'security';
}

export const enterprisePillars: EnterprisePillar[] = [
  {
    id: 'brand-authority',
    number: '01',
    badge: 'VỊ THẾ & UY TÍN DOANH NGHIỆP',
    title: 'Website Doanh Nghiệp & Tập Đoàn Dẫn Đầu',
    painPoint: 'Website cũ kỹ, dùng template đại trà khiến doanh nghiệp bị đánh giá thấp trước đối tác lớn, khách hàng VIP và các quỹ đầu tư.',
    solution: 'Chúng tôi thiết kế website độc bản với ngôn ngữ kiến trúc chuẩn xác, typography biên tập cao cấp và báo cáo tương tác trực quan, định vị doanh nghiệp ở vị thế dẫn đầu ngành.',
    businessImpact: 'Tăng 3.5x tỷ lệ chốt deal đối tác B2B, nâng tầm giá trị định giá thương hiệu khi tiếp cận quỹ đầu tư và khách hàng cấp cao.',
    deliverables: [
      'Bộ nhận diện số & Design System độc quyền',
      'Trang quan hệ nhà đầu tư (IR) & Báo cáo thường niên tương tác',
      'Hồ sơ năng lực số (Digital Company Profile) chuẩn quốc tế',
      'Tối ưu đa ngôn ngữ phục vụ thị trường toàn cầu'
    ],
    metrics: { value: '3.5x', label: 'Tăng Uy Tín Khi Đàm Phán B2B' },
    iconType: 'branding'
  },
  {
    id: 'conversion-showcase',
    number: '02',
    badge: 'TỐI ƯU CHUYỂN ĐỔI & TRÌNH DIỄN SẢN PHẨM',
    title: 'Showroom 3D & Trực Quan Hóa Sản Phẩm Đột Phá',
    painPoint: 'Khách hàng khó hình dung sản phẩm qua ảnh 2D tĩnh thông thường, dẫn đến tỷ lệ rời trang cao và tốn nhiều chi phí tư vấn bán hàng.',
    solution: 'Tích hợp trình cấu hình 3D tương tác 360°, cho phép khách hàng tự do xoay, đổi màu, xem lát cắt công nghệ và kiểm tra chi tiết linh kiện trực tiếp trên trình duyệt.',
    businessImpact: 'Tăng +140% tỷ lệ đặt hàng trước (Pre-order), giảm 60% thắc mắc kỹ thuật cho đội ngũ tư vấn viên.',
    deliverables: [
      'Trình cấu hình sản phẩm 3D thời gian thực (Realtime Configurator)',
      'Animation mô phỏng nguyên lý hoạt động và công nghệ lõi',
      'Phễu đặt lịch demo / tư vấn / đặt cọc tích hợp CRM',
      'Tương thích mượt mà trên 100% điện thoại thông minh'
    ],
    metrics: { value: '+142%', label: 'Tăng Trưởng Tỷ Lệ Chuyển Đổi' },
    iconType: 'growth'
  },
  {
    id: 'speed-seo-infrastructure',
    number: '03',
    badge: 'TỐC ĐỘ, SEO & KHẢ NĂNG CHỊU TẢI',
    title: 'Hạ Tầng Web Headless Tốc Độ <0.5s & Chuẩn SEO Top 1',
    painPoint: 'Web tải chậm trên 3 giây khiến mất 50% khách hàng tiềm năng, điểm SEO thấp bị đối thủ vượt mặt, web bị sập khi chạy chiến dịch marketing lớn.',
    solution: 'Xây dựng trên nền tảng Next.js / Cloud Edge CDN phân tán toàn cầu, đạt điểm 99+ Google Lighthouse, tối ưu cấu trúc dữ liệu schema chuẩn Google SEO.',
    businessImpact: 'Tải trang tức thì không độ trễ, thứ hạng từ khóa Google tăng vượt bậc, web vận hành bền bỉ trước hàng triệu lượt truy cập cùng lúc.',
    deliverables: [
      'Điểm số Google PageSpeed / Lighthouse 95 - 100 điểm',
      'Hạ tầng Cloud Edge CDN chống sập khi lượng truy cập tăng vọt',
      'Cấu trúc SEO Semantic HTML5 & Open Graph tối ưu mạng xã hội',
      'Thời gian phản hồi máy chủ dưới 50ms'
    ],
    metrics: { value: '0.4s', label: 'Thời Gian Tải Trang Thực Tế' },
    iconType: 'tech'
  },
  {
    id: 'easy-cms-security',
    number: '04',
    badge: 'QUẢN TRỊ LINH HOẠT & BẢO MẬT TUYỆT ĐỐI',
    title: 'Hệ Thống CMS Dễ Sử Dụng & Bàn Giao 100% Mã Nguồn',
    painPoint: 'Doanh nghiệp bị phụ thuộc vào đơn vị làm web mỗi khi muốn đổi bài viết hay hình ảnh, mã nguồn bị mã hóa không sở hữu được.',
    solution: 'Tích hợp giao diện quản trị Headless CMS trực quan kéo thả, đào tạo đội ngũ marketing tự chủ 100%, bàn giao toàn bộ mã nguồn sạch và quyền sở hữu trí tuệ.',
    businessImpact: 'Đội ngũ marketing chủ động cập nhật chiến dịch trong 5 phút, tích hợp đồng bộ dữ liệu vào HubSpot, Salesforce, GA4, Meta Pixel.',
    deliverables: [
      'Giao diện quản trị bài viết, banner, sản phẩm kéo thả dễ dàng',
      'Tích hợp công cụ đo lường chuyển đổi (Google Analytics 4, Meta Pixel)',
      'Bàn giao 100% Source Code & Bản quyền thương hiệu trọn vẹn',
      'Bảo hành kỹ thuật & Hỗ trợ vận hành 24/7'
    ],
    metrics: { value: '100%', label: 'Sở Hữu Bản Quyền Mã Nguồn' },
    iconType: 'security'
  }
];

export interface IndustrySolution {
  title: string;
  industry: string;
  highlight: string;
  features: string[];
}

export const industrySolutionsData: IndustrySolution[] = [
  {
    industry: 'DOANH NGHIỆP CÔNG NGHỆ, SAAS & AI',
    title: 'Website Nền Tảng & Buồng Lái Sản Phẩm Đột Phá',
    highlight: 'Giải thích công nghệ phức tạp thành trải nghiệm trực quan, thu hút quỹ đầu tư và người dùng doanh nghiệp.',
    features: ['Giao diện dark mode kính mờ cao cấp', 'Mô phỏng luồng dữ liệu trực quan', 'Tích hợp đăng ký dùng thử & Onboarding']
  },
  {
    industry: 'BẤT ĐỘNG SẢN & KIẾN TRÚC CAO CẤP',
    title: 'Sa Bàn Ảo & Chuyên Khảo Không Gian Tương Tác',
    highlight: 'Cho phép khách hàng thượng lưu tham quan từng góc nhìn dự án, mặt bằng tầng và hướng nắng trước khi quyết định mua.',
    features: ['Sa bàn 3D tương tác mặt cắt dự án', 'Bản đồ tiện ích vệ tinh trực quan', 'Đặt lịch tham quan thực tế VIP']
  },
  {
    industry: 'SẢN XUẤT, Ô TÔ & THIẾT BỊ CÔNG NGHIỆP',
    title: 'Showroom 3D & Hồ Sơ Kỹ Thuật Cơ Khí',
    highlight: 'Trình diễn chi tiết độ chính xác cơ khí, thông số viễn thông và sức mạnh kỹ thuật mà đối thủ không thể sao chép.',
    features: ['Bộ cấu hình màu sơn & linh kiện 3D', 'Bản vẽ kỹ thuật tương tác', 'Tính toán báo giá đơn hàng tự động']
  },
  {
    industry: 'THỜI TRANG XA XỈ & BÁN LẺ CAO CẤP',
    title: 'Flagship Thương Mại Điện Tử Headless',
    highlight: 'Nâng tầm hành vi mua sắm thành nghi thức cảm xúc nghệ thuật, tăng giá trị đơn hàng trung bình (AOV).',
    features: ['Sensory Lookbook chuyển động mượt mà', 'Thanh toán quốc tế đa tiền tệ 1-click', 'Tải trang siêu tốc chuẩn thời trang Paris/Milan']
  }
];
