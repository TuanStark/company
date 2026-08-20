export interface ProcessStep {
  number: string;
  name: string;
  duration: string;
  headline: string;
  description: string;
  activities: string[];
  deliverables: string[];
  clientRole: string;
  outcome: string;
}

export const processStepsData: ProcessStep[] = [
  {
    number: '01',
    name: 'KHÁM PHÁ (DISCOVER)',
    duration: 'TUẦN 01 — 02',
    headline: 'THẤU HIỂU MỤC TIÊU & GIẢI MÃ BẢN SẮC THƯƠNG HIỆU',
    description: 'Chúng tôi tiến hành phỏng vấn sâu các bên liên quan, phân tích thị trường ngách và nghiên cứu hành vi khách hàng mục tiêu để xác lập nền móng chiến lược vững chắc.',
    activities: [
      'Hội Thảo Định Vị & Làm Rõ Kỳ Vọng Dự Án (Alignment Workshop)',
      'Phân Tích Đối Thủ Cạnh Tranh & Bản Đồ Cơ Hội Thị Trường',
      'Kiểm Toán Hiện Trạng Kỹ Thuật & Trải Nghiệm Khách Hàng'
    ],
    deliverables: [
      'Báo Cáo Chiến Lược Dự Án & Định Hướng Thương Hiệu (Creative Brief)',
      'Bản Đồ Hành Trình Trải Nghiệm Khách Hàng (Customer Journey)',
      'Kế Hoạch Khung Dự Án & Ma Trận Phân Bổ Nguồn Lực'
    ],
    clientRole: 'Cung cấp tài liệu định hướng thương hiệu, chân dung khách hàng và tham gia buổi hội thảo khởi động.',
    outcome: 'Đạt được sự thống nhất tuyệt đối 100% về mục tiêu kinh doanh và tiêu chí đo lường thành công trước khi bắt tay thiết kế.'
  },
  {
    number: '02',
    name: 'ĐỊNH HƯỚNG (DEFINE)',
    duration: 'TUẦN 03 — 04',
    headline: 'XÂY DỰNG KIẾN TRÚC THÔNG TIN & NGUYÊN MẪU KHUNG DÂY',
    description: 'Chuyển hóa chiến lược thành cấu trúc sơ đồ trang web, luồng điều hướng mạch lạc và các bản phác thảo khung dây (wireframes) chi tiết cho từng màn hình.',
    activities: [
      'Xây Dựng Sơ Đồ Cấu Trúc Website (Information Architecture)',
      'Thiết Kế Khung Dây Chức Năng (Interactive Low-Fi Wireframes)',
      'Lựa Chọn Ngôn Ngữ Nghệ Thuật Chữ & Bảng Màu Moodboard'
    ],
    deliverables: [
      'Sơ Đồ Kiến Trúc Thông Tin & Cấu Trúc Trang Web Toàn Diện',
      'Bộ Khung Dây Tương Tác Trực Tuyến Đầy Đủ Các Màn Hình',
      'Tài Liệu Đặc Tả Trải Nghiệm Người Dùng (UX Specification)'
    ],
    clientRole: 'Duyệt cấu trúc phân cấp thông tin và xác nhận luồng hành vi của các nhóm khách hàng trọng tâm.',
    outcome: 'Loại bỏ hoàn toàn sự mơ hồ về cấu trúc trước khi bước vào giai đoạn thiết kế đồ họa thị giác.'
  },
  {
    number: '03',
    name: 'THIẾT KẾ (DESIGN)',
    duration: 'TUẦN 05 — 07',
    headline: 'CHẾ TÁC GIAO DIỆN THỊ GIÁC ĐỈNH CAO & NGUYÊN MẪU SỐNG',
    description: 'Hiện thực hóa nhận diện thương hiệu thành các giao diện đẹp mắt, nghệ thuật chữ sang trọng kết hợp nguyên mẫu tương tác living browser prototype.',
    activities: [
      'Thiết Kế Giao Diện Độ Phân Giải Cao (High-Fidelity UI Design)',
      'Xây Dựng Hệ Thống Thiết Kế Hoàn Chỉnh (Design Tokens & Components)',
      'Biên Đạo Hiệu Ứng Vi Tương Tác & Chuyển Động Chuyển Cảnh'
    ],
    deliverables: [
      'File Thiết Kế Figma Hoàn Chỉnh Với Đầy Đủ Trạng Thái Giao Diện',
      'Hệ Thống Thiết Kế UI Module Hóa Sẵn Sàng Bàn Giao Kỹ Thuật',
      'Nguyên Mẫu Chuyển Động Trực Tiếp Trên Trình Duyệt'
    ],
    clientRole: 'Đánh giá giao diện thị giác, góp ý và phê duyệt concept chỉ đạo nghệ thuật cuối cùng.',
    outcome: 'Bộ giao diện số mang dấu ấn biểu tượng, khác biệt hoàn toàn với đối thủ và sẵn sàng cho lập trình.'
  },
  {
    number: '04',
    name: 'XÂY DỰNG (BUILD)',
    duration: 'TUẦN 08 — 10',
    headline: 'LẬP TRÌNH FRONTEND CHUẨN MỰC, 3D WEBGL & TÍCH HỢP HỆ THỐNG',
    description: 'Chuyển đổi thiết kế thành mã nguồn sạch Next.js / TypeScript, tích hợp hiệu ứng 3D Three.js, shader GLSL và hệ quản trị nội dung Headless CMS.',
    activities: [
      'Lập Trình Giao Diện Chuẩn Responsive Tối Ưu Cho Mọi Thiết Bị',
      'Phát Triển Shader GLSL, Mô Hình 3D & Chuyển Động GSAP ScrollTrigger',
      'Tích Hợp API, Hệ Quản Trị Headless CMS & Cổng Thanh Toán'
    ],
    deliverables: [
      'Môi Trường Kiểm Thử Staging Riêng Biệt Cho Khách Hàng Xem Trực Tiếp',
      'Mã Nguồn TypeScript Đạt Chuẩn Kỹ Thuật Phần Mềm Doanh Nghiệp',
      'Hệ Thống Quản Trị Nội Dung Đã Được Thiết Lập Sẵn Dữ Liệu'
    ],
    clientRole: 'Truy cập môi trường staging hàng tuần để theo dõi tiến độ thực thi thực tế của studio.',
    outcome: 'Website vận hành mượt mà, tải nhanh và khóa cứng tốc độ 60 FPS tăng tốc phần cứng.'
  },
  {
    number: '05',
    name: 'TINH CHỈNH (REFINE)',
    duration: 'TUẦN 11',
    headline: 'KIỂM THỬ ĐA THIẾT BỊ, TỐI ƯU CORE WEB VITALS & BẢO MẬT',
    description: 'Kiểm toán toàn diện trên hàng chục thiết bị thực tế, đo lường tốc độ tải trang, kiểm tra tính tương thích và bảo mật trước ngày ra mắt.',
    activities: [
      'Kiểm Thử Hiển Thị Trên Toàn Bộ Thiết Bị iOS, Android, macOS, Windows',
      'Tối Ưu Hóa Điểm Hiệu Năng Google Lighthouse & Core Web Vitals Đạt 98+',
      'Kiểm Tra Tính Năng Tiếp Cận WCAG 2.1 AA & Kiểm Toán Bảo Mật Mã Nguồn'
    ],
    deliverables: [
      'Báo Cáo Đảm Bảo Chất Lượng QA / QC Toàn Diện',
      'Báo Cáo Tối Ưu Hiệu Năng Tải Trang & SEO Kỹ Thuật',
      'Danh Sách Các Lỗi Đã Được Khắc Phục Triệt Để 100%'
    ],
    clientRole: 'Tham gia buổi nghiệm thu tính năng (UAT) và xác nhận lần cuối danh mục chức năng.',
    outcome: 'Sản phẩm hoàn hảo không lỗi, sẵn sàng tiếp nhận lưu lượng truy cập lớn từ ngày đầu tiên.'
  },
  {
    number: '06',
    name: 'PHÁT HÀNH (LAUNCH)',
    duration: 'TUẦN 12',
    headline: 'CHUYỂN GIAO TOÀN DIỆN, BẢO HÀNH & HỖ TRỢ VẬN HÀNH',
    description: 'Triển khai lên máy chủ chính thức (Production Edge CDN), hướng dẫn quản trị nội dung chi tiết và đồng hành bảo đảm vận hành trơn tru.',
    activities: [
      'Trỏ Tên Miền, Kích Hoạt Chứng Chỉ SSL & Cấu Hình Mạng Edge CDN',
      'Đào Tạo Trực Tiếp Đội Ngũ Khách Hàng Cách Quản Trị Nội Dung',
      'Bàn Giao Toàn Bộ Mã Nguồn, Tài Khoản & Quyền Sở Hữu 100%'
    ],
    deliverables: [
      'Website Chính Thức Hoạt Động Trên Toàn Cầu (Live Production)',
      'Tài Liệu Hướng Dẫn Vận Hành & Video Hướng Dẫn Chi Tiết',
      'Cam Kết Bảo Hành Kỹ Thuật 12 Tháng Đồng Hành Cùng Doanh Nghiệp'
    ],
    clientRole: 'Tiếp nhận bàn giao quyền sở hữu hệ thống và vận hành kinh doanh.',
    outcome: 'Một dự án số thành công vang dội, khẳng định đẳng cấp thương hiệu và mang lại giá trị kinh tế lâu dài.'
  }
];
