export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  headline: string;
  description: string;
  businessChallenge: string;
  deliverables: string[];
  capabilities: string[];
  relatedProjectId: string;
  relatedProjectName: string;
  previewType: 'strategy' | 'uxui' | 'webdesign' | 'development' | 'ecommerce' | 'product' | 'webgl' | 'motion';
}

export const servicesData: ServiceItem[] = [
  {
    id: 'strategy',
    number: '01',
    name: 'CHIẾN LƯỢC SỐ & ĐỊNH VỊ',
    headline: 'ĐỊNH HÌNH KIẾN TRÚC TRẢI NGHIỆM TRƯỚC KHI VIẾT DÒNG CODE ĐẦU TIÊN',
    description: 'Chúng tôi phân tích hành vi khách hàng cao cấp, xác lập mục tiêu thương mại rõ ràng và phác thảo kiến trúc thông tin chuẩn xác để trải nghiệm số của bạn đạt hiệu quả kinh doanh tối đa.',
    businessChallenge: 'Giải quyết vấn đề website thiếu định hướng, thông điệp rời rạc hoặc không chuyển đổi được khách hàng mục tiêu.',
    deliverables: [
      'Kiến Trúc Thông Tin & Bản Đồ Trải Nghiệm Khách Hàng',
      'Định Vị Thị Giác & Bản Đồ Khác Biệt Thương Hiệu',
      'Chiến Lược Chuyển Đổi & Lộ Trình Công Nghệ Khả Thi'
    ],
    capabilities: ['Chiến Lược Thương Hiệu Số', 'Kiểm Toán Trải Nghiệm UX', 'Phễu Chuyển Đổi'],
    relatedProjectId: 'aura',
    relatedProjectName: 'AURA Maison Paris',
    previewType: 'strategy'
  },
  {
    id: 'uiux',
    number: '02',
    name: 'THIẾT KẾ UX / UI CHUYÊN SÂU',
    headline: 'GIAO DIỆN TỐI GIẢN, TRỰC QUAN VÀ THỎA MÃN MỌI ĐIỂM CHẠM',
    description: 'Thiết kế hệ thống giao diện tinh xảo với tỷ lệ khoảng trắng chuẩn mực, phân cấp thông tin khoa học và hệ thống Design System module hóa dễ dàng mở rộng.',
    businessChallenge: 'Khắc phục các giao diện phần mềm rối rắm, khó sử dụng, gây ức chế và làm sụt giảm tỷ lệ giữ chân người dùng.',
    deliverables: [
      'Nguyên Mẫu Tương Tác Độ Phân Giải Cao (Interactive Prototypes)',
      'Hệ Thống Thiết Kế UI Toàn Diện (Complete Design System)',
      'Đặc Tả Quy Chuẩn Giao Diện Đạt Tiêu Chuẩn Tiếp Cận WCAG AA'
    ],
    capabilities: ['Hệ Thống Thiết Kế Design System', 'Thiết Kế Đa Thiết Bị', 'Kiểm Thử Người Dùng'],
    relatedProjectId: 'nova',
    relatedProjectName: 'NOVA Financial Technologies',
    previewType: 'uxui'
  },
  {
    id: 'web',
    number: '03',
    name: 'THIẾT KẾ & PHÁT TRIỂN WEBSITE BIỂU TƯỢNG',
    headline: 'WEBSITE KHẲNG ĐỊNH VỊ THẾ DẪN ĐẦU CỦA DOANH NGHIỆP',
    description: 'Xây dựng website chuẩn quốc tế cho các thương hiệu hàng đầu, kết hợp nghệ thuật chữ biên tập, hình ảnh sắc nét và mã nguồn Next.js / TypeScript tối ưu hóa chuẩn SEO và Core Web Vitals.',
    businessChallenge: 'Loại bỏ những website doanh nghiệp nhàm chán, dùng mẫu đại trà (template) và thiếu cá tính thương hiệu.',
    deliverables: [
      'Website Biểu Tượng Tùy Biến 100% Theo Nhận Diện Thương Hiệu',
      'Hệ Quản Trị Nội Dung CMS Không Đầu (Headless CMS) Dễ Sử Dụng',
      'Tối Ưu Hóa Tốc Độ Tải Dưới 1.2s & Điểm SEO Lighthouse 98+'
    ],
    capabilities: ['Next.js / TypeScript', 'Headless CMS', 'Chuẩn SEO Kỹ Thuật'],
    relatedProjectId: 'monolith',
    relatedProjectName: 'MONOLITH Spatial Atelier',
    previewType: 'webdesign'
  },
  {
    id: 'creative',
    number: '04',
    name: 'LẬP TRÌNH SÁNG TẠO & HIỆU ỨNG NÂNG CAO',
    headline: 'BIẾN TRANG TRÌNH DUYỆT THÀNH TÁC PHẨM NGHỆ THUẬT SỐ',
    description: 'Ứng dụng các thuật toán vật lý lò xo, cuộn trang quán tính mượt mà và biên đạo chuyển động micro-interaction bằng GSAP để mỗi thao tác của người dùng đều sống động.',
    businessChallenge: 'Giải quyết cảm giác trang web tĩnh, đơ cứng và thiếu sức hút tương tác với người dùng hiện đại.',
    deliverables: [
      'Bộ Chuyển Động Vi Tương Tác Độc Quyền (Custom Micro-Interactions)',
      'Biên Đạo Cuộn Trang Quán Tính (Lenis Smooth Scroll Engine)',
      'Hiệu Ứng Chuyển Cảnh Mượt Mà Không Cần Tải Lại Trang'
    ],
    capabilities: ['GSAP Timeline', 'Vật Lý Spring Physics', 'Haptic Feedback'],
    relatedProjectId: 'vanta',
    relatedProjectName: 'VANTA Mobility',
    previewType: 'development'
  },
  {
    id: 'ecommerce',
    number: '05',
    name: 'E-COMMERCE XA XỈ & FLAGSHIP SỐ',
    headline: 'NỀN TẢNG THƯƠNG MẠI SỐ VỚI TỶ LỆ CHUYỂN ĐỔI CAO',
    description: 'Xây dựng các cửa hàng trực tuyến cao cấp bằng kiến trúc Headless Shopify, kết hợp thẩm mỹ sàn diễn thời trang và luồng thanh toán 1-Click nhanh chóng.',
    businessChallenge: 'Giải quyết tình trạng tỷ lệ bỏ giỏ hàng cao do giao diện mua sắm chậm chạp và thiếu cảm xúc sang trọng.',
    deliverables: [
      'Cửa Hàng Thương Mại Điện Tử Headless Shopify Tùy Biến',
      'Trình Xem Chi Tiết Chất Liệu & Kích Thước Tương Tác',
      'Quy Trình Thanh Toán Siêu Tốc & Tích Hợp Đa Cổng Quốc Tế'
    ],
    capabilities: ['Shopify Storefront API', 'Thanh Toán Đa Tiền Tệ', 'Tối Ưu Hóa Phễu Giỏ Hàng'],
    relatedProjectId: 'aura',
    relatedProjectName: 'AURA Maison Paris',
    previewType: 'ecommerce'
  },
  {
    id: 'products',
    number: '06',
    name: 'SẢN PHẨM SỐ & GIAO DIỆN SAAS',
    headline: 'BIẾN HỆ THỐNG PHẦN MỀM PHỨC TẠP TRỞ NÊN TRỰC QUAN',
    description: 'Thiết kế và lập trình frontend cho các ứng dụng web chuyên nghiệp, bảng điều khiển trực quan hóa dữ liệu và nền tảng SaaS quy mô lớn.',
    businessChallenge: 'Khắc phục sự rối rắm trong dữ liệu lớn, giảm thiểu tối đa thao tác thừa của người vận hành.',
    deliverables: [
      'Giao Diện Ứng Dụng Web SPA / PWA Hiệu Năng Cao',
      'Bảng Điều Khiển Dữ Liệu Thời Gian Thực (Real-time Dashboards)',
      'Hệ Thống Phím Tắt Nâng Cao & Thư Viện Biểu Đồ Tùy Biến'
    ],
    capabilities: ['Kiến Trúc React / Next.js', 'Trực Quan Hóa Dữ Liệu', 'WebSockets'],
    relatedProjectId: 'nova',
    relatedProjectName: 'NOVA Financial Technologies',
    previewType: 'product'
  },
  {
    id: 'webgl',
    number: '07',
    name: '3D WEBGL & TRẢI NGHIỆM KHÔNG GIAN',
    headline: 'KHAI PHÁ TOÀN BỘ SỨC MẠNH ĐỒ HỌA GPU TRÊN TRÌNH DUYỆT',
    description: 'Mô phỏng sản phẩm 3D tương tác thời gian thực, vật liệu phản xạ vật lý PBR và shader hạt GLSL với tốc độ khóa cứng 60 FPS.',
    businessChallenge: 'Cho phép khách hàng tương tác trực tiếp với sản phẩm vật lý (ô tô, trang sức, kiến trúc) mà không cần đến cửa hàng.',
    deliverables: [
      'Bộ Cấu Hình 3D Sản Phẩm Thời Gian Thực (Real-time 3D Configurator)',
      'Shader GLSL Tùy Chỉnh Phản Xạ Ánh Sáng & Kim Loại Lỏng',
      'Mô Hình Tối Ưu Hóa Đa Thiết Bị Dưới 5MB Dung Lượng'
    ],
    capabilities: ['Three.js / React Three Fiber', 'GLSL Fragment Shader', 'Vật Liệu PBR'],
    relatedProjectId: 'm4x',
    relatedProjectName: 'M4X Automotive Engineering',
    previewType: 'webgl'
  },
  {
    id: 'motion',
    number: '08',
    name: 'BIÊN ĐẠO CHUYỂN ĐỘNG & TƯƠNG TÁC THỊ GIÁC',
    headline: 'ĐƯA LINH HỒN VÀO TỪNG PIXEL TRÊN MÀN HÌNH',
    description: 'Tạo nên những chuyển động thị giác tinh tế, chuyển cảnh mượt mà và âm thanh phản hồi haptic, mang lại cảm giác sống động và cuốn hút.',
    businessChallenge: 'Xóa bỏ cảm giác khô khan, biến website thành trải nghiệm cảm xúc độc đáo khiến khách hàng không thể rời mắt.',
    deliverables: [
      'Hệ Thống Chuyển Động Giao Diện Quy Chuẩn (Motion Guidelines)',
      'Video Scrollytelling Dẫn Dắt Câu Chuyện Thương Hiệu',
      'Thiết Kế Âm Thanh Không Gian Tương Tác Web Audio'
    ],
    capabilities: ['Chuyển Động Tương Tác', 'Web Audio API', 'Scrollytelling'],
    relatedProjectId: 'veil',
    relatedProjectName: 'VEIL Digital Arts Foundation',
    previewType: 'motion'
  }
];
