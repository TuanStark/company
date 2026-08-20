export interface TechLayer {
  id: string;
  number: string;
  category: string;
  name: string;
  headline: string;
  description: string;
  keyBenefits: string;
  technologies: { name: string; role: string; highlight: string }[];
  capabilities: string[];
  metrics: { label: string; value: string };
}

export const techStackData: TechLayer[] = [
  {
    id: 'frontend',
    number: '01',
    category: 'KỸ THUẬT FRONTEND CHUẨN MỰC',
    name: 'KIẾN TRÚC GIAO DIỆN & HIỆU NĂNG',
    headline: 'MÃ NGUỒN SẠCH, CHẶT CHẼ VÀ TỐI ƯU HÓA CHO TRẢI NGHIỆM MƯỢT MÀ',
    description: 'Chúng tôi xây dựng hệ thống frontend bằng React 18, Next.js 14 và TypeScript nghiêm ngặt, đảm bảo thời gian tải trang nhanh như chớp và khả năng mở rộng không giới hạn.',
    keyBenefits: 'Tăng tốc độ tải trang lên gấp 3 lần, nâng cao thứ hạng SEO và đảm bảo tính ổn định tuyệt đối.',
    technologies: [
      { name: 'Next.js 14 & React 18', role: 'Framework Lõi', highlight: 'Kết xuất máy chủ SSR siêu tốc & Streaming SSR' },
      { name: 'TypeScript', role: 'An Toàn Kiểu Dữ Liệu', highlight: '100% kiểm soát lỗi tĩnh & cấu trúc module hóa' },
      { name: 'Tailwind & Vanilla CSS', role: 'Hệ Thống Kiểu Dáng', highlight: 'Tối ưu hóa dung lượng CSS dưới 15KB' }
    ],
    capabilities: [
      'Điểm số Google Lighthouse Performance 98+',
      'Tối ưu hóa chỉ số LCP dưới 1.2 giây',
      'Đạt chuẩn tiếp cận quốc tế WCAG 2.1 AA'
    ],
    metrics: { label: 'ĐIỂM SỐ GOOGLE LIGHTHOUSE', value: '99/100' }
  },
  {
    id: 'creative',
    number: '02',
    name: 'CÔNG NGHỆ SÁNG TẠO & 3D',
    category: 'ĐỒ HỌA KHÔNG GIAN REALTIME',
    headline: 'KHAI PHÁ TOÀN DIỆN SỨC MẠNH GPU TRỰC TIẾP TRÊN TRÌNH DUYỆT',
    description: 'Ứng dụng Three.js, React Three Fiber và shader GLSL viết tay để tạo ra các mô hình 3D tương tác, vật liệu kim loại lỏng phản xạ và hiệu ứng không gian ấn tượng.',
    keyBenefits: 'Tạo ra trải nghiệm tương tác đột phá giúp sản phẩm ghi dấu ấn sâu sắc trong tâm trí khách hàng.',
    technologies: [
      { name: 'Three.js & R3F', role: 'Động Cơ 3D WebGL', highlight: 'Mô phỏng không gian ba chiều thời gian thực' },
      { name: 'Custom GLSL Shaders', role: 'Tán Xạ Quang Học', highlight: 'Hiệu ứng bề mặt sơn phản xạ và kim loại lỏng' },
      { name: 'Nén DRACO & KTX2', role: 'Nén Hình Học 3D', highlight: 'Giảm 75% dung lượng tải mô hình 3D' }
    ],
    capabilities: [
      'Khóa cứng tốc độ 60 FPS tăng tốc phần cứng',
      'Vật liệu phản xạ chuẩn vật lý PBR (Physically Based Rendering)',
      'Hỗ trợ mượt mà trên cả trình duyệt di động và máy tính'
    ],
    metrics: { label: 'TỐC ĐỘ KHUNG HÌNH KHÓA CỨNG', value: '60 FPS' }
  },
  {
    id: 'motion',
    number: '03',
    name: 'HỆ THỐNG CHUYỂN ĐỘNG & XÚC GIÁC',
    category: 'ĐỘNG LỰC HỌC TƯƠNG TÁC',
    headline: 'BIẾN MỖI THAO TÁC CỦA NGƯỜI DÙNG THÀNH TRẢI NGHIỆM XÚC CẢM CAO CẤP',
    description: 'Biên đạo chuyển cảnh mượt mà bằng GSAP ScrollTrigger và thư viện cuộn quán tính Lenis, kết hợp các thuật toán lò xo vật lý không bao giờ khựng hình.',
    keyBenefits: 'Giữ chân người dùng lâu hơn trên trang và mang lại cảm giác sang trọng, đắt giá cho thương hiệu.',
    technologies: [
      { name: 'GSAP ScrollTrigger', role: 'Biên Đạo Chuyển Cảnh', highlight: 'Đồng bộ hóa chuyển động theo trục cuộn' },
      { name: 'Lenis Smooth Scroll', role: 'Cuộn Quán Tính', highlight: 'Khử hiện tượng giật trang trên màn hình tần số quét cao' },
      { name: 'Framer Motion', role: 'Vi Tương Tác Component', highlight: 'Thuật toán lò xo quán tính Spring Physics' }
    ],
    capabilities: [
      'Độ trễ phản hồi tương tác dưới 16ms',
      'Biên đạo chuyển cảnh Scrollytelling điện ảnh',
      'Hỗ trợ tần số quét màn hình 120Hz ProMotion'
    ],
    metrics: { label: 'ĐỘ TRỄ PHẢN HỒI TƯƠNG TÁC', value: '< 16MS' }
  },
  {
    id: 'backend',
    number: '04',
    name: 'HỆ THỐNG BACKEND & DỮ LIỆU',
    category: 'HẠ TẦNG DỮ LIỆU & HEADLESS API',
    headline: 'KẾT NỐI KHÔNG ĐỘ TRỄ VỚI CÁC NỀN TẢNG THƯƠNG MẠI HÀNG ĐẦU',
    description: 'Tích hợp liền mạch với Shopify Plus GraphQL, Headless CMS Sanity/Strapi và hạ tầng API Node.js bảo mật tuyệt đối.',
    keyBenefits: 'Doanh nghiệp dễ dàng tự cập nhật nội dung và quản lý đơn hàng mà không cần phụ thuộc vào lập trình viên.',
    technologies: [
      { name: 'Shopify Storefront API', role: 'Lõi Thương Mại Số', highlight: 'Xử lý giỏ hàng và thanh toán bảo mật 100%' },
      { name: 'Sanity / Strapi CMS', role: 'Quản Trị Nội Dung', highlight: 'Cập nhật nội dung thời gian thực không cần code' },
      { name: 'Node.js & GraphQL', role: 'Tầng Dữ Liệu Tối Ưu', highlight: 'Truy vấn chính xác dữ liệu cần thiết' }
    ],
    capabilities: [
      'Thời gian phản hồi API dưới 50ms',
      'Chuẩn bảo mật dữ liệu doanh nghiệp ISO/IEC 27001',
      'Tự động hóa luồng đồng bộ dữ liệu kho hàng'
    ],
    metrics: { label: 'THỜI GIAN PHẢN HỒI API', value: '45MS' }
  },
  {
    id: 'performance',
    number: '05',
    name: 'HIỆU NĂNG & ĐIỆN TOÁN BIÊN',
    category: 'MẠNG PHÂN PHỐI TOÀN CẦU',
    headline: 'TỐI ƯU HÓA TOÀN DIỆN VỚI HẠ TẦNG SERVERLESS ĐỈNH CAO',
    description: 'Phân phối website qua mạng lưới máy chủ biên Edge CDN toàn cầu của Vercel và Cloudflare, đảm bảo khách hàng ở bất kỳ đâu cũng truy cập tức thì.',
    keyBenefits: 'Khả năng chịu tải hàng triệu lượt truy cập cùng lúc khi diễn ra chiến dịch ra mắt mà không bao giờ bị nghẽn mạng.',
    technologies: [
      { name: 'Vercel Edge Network', role: 'Phân Phối Toàn Cầu', highlight: 'Máy chủ biên đặt tại hơn 100 quốc gia' },
      { name: 'Cloudflare Enterprise', role: 'Bảo Mật & Tường Lửa', highlight: 'Chống tấn công DDoS và tối ưu hóa hình ảnh' },
      { name: 'Brotli & WebP / AVIF', role: 'Nén Dữ Liệu Tiên Tiến', highlight: 'Giảm 60% băng thông truyền tải hình ảnh' }
    ],
    capabilities: [
      'Tỷ lệ sẵn sàng uptime đạt 99.99%',
      'Tải trang ban đầu dưới 1.2 giây trên mạng 4G',
      'Tự động sao lưu và bảo mật chứng chỉ SSL đa tầng'
    ],
    metrics: { label: 'TỶ LỆ SẴN SÀNG UPTIME', value: '99.99%' }
  }
];
