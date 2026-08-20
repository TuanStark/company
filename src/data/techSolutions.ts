export interface TechSolution {
  id: string;
  number: string;
  badge: string;
  title: string;
  summary: string;
  highlightBenefit: string;
  capabilities: string[];
  techUsed: string[];
  metricNumber: string;
  metricLabel: string;
}

export const techSolutionsData: TechSolution[] = [
  {
    id: 'webgl-shaders',
    number: '01',
    badge: 'ĐIỆN TOÁN 3D & SHADERS',
    title: 'Quy Trình Khử Tải WebGL & Shader Tối Ưu Hóa',
    summary: 'Chuyển đổi các mô hình 3D phức tạp thành trải nghiệm web tương tác siêu mượt mà nhờ kỹ thuật nén lưới hình học GLTF Draco, phân giải LOD tự động và shader GLSL tối ưu GPU.',
    highlightBenefit: 'Hiển thị mô hình 3D chân thực chuẩn 60 FPS mà không làm nặng máy hay tiêu tốn băng thông.',
    capabilities: [
      'PBR Shaders tái hiện kim loại, kính khúc xạ và ánh sáng vật lý',
      'Phân giải LOD tự động theo khoảng cách camera',
      'Đổ bóng Contact Shadows thời gian thực không răng cưa',
      'Tương thích mượt mà từ iPhone đến máy tính để bàn cấu hình cao'
    ],
    techUsed: ['Three.js', 'React Three Fiber', 'GLSL Custom Shaders', 'GLTF Draco', 'WebGPU Ready'],
    metricNumber: '60 FPS',
    metricLabel: 'Khung hình chuẩn tuyệt đối'
  },
  {
    id: 'kinetic-motion',
    number: '02',
    badge: 'BIÊN ĐẠO CHUYỂN ĐỘNG',
    title: 'Hệ Thống Vi Tương Tác & Animation Chuẩn Điện Ảnh',
    summary: 'Kết hợp thư viện GSAP Timeline, thuật toán vật lý lò xo (spring physics) và cuộn quán tính để mọi cú cuộn trang, di chuột và chạm tay đều mang lại cảm xúc cao cấp.',
    highlightBenefit: 'Tạo cảm giác website như một thực thể sống động, giữ chân người dùng lâu gấp 4 lần thông thường.',
    capabilities: [
      'Đồng bộ nhịp chuyển động dưới 16ms chống giật lag',
      'Chuyển cảnh giữa các trang mượt mà không load lại',
      'Con trỏ chuột thông minh biến đổi theo ngữ cảnh nội dung',
      'Hiệu ứng tiết lộ chữ Clip-path điện ảnh tinh tế'
    ],
    techUsed: ['GSAP Timeline', 'Framer Motion', 'Lenis Smooth Scroll', 'Canvas 2D Engine'],
    metricNumber: '0ms',
    metricLabel: 'Độ trễ cảm giác phản hồi'
  },
  {
    id: 'headless-speed',
    number: '03',
    badge: 'KIẾN TRÚC HEADLESS & CLOUD EDGE',
    title: 'Hạ Tầng Web Headless Tốc Độ Ánh Sáng',
    summary: 'Tách biệt hoàn toàn lớp giao diện hiển thị (Frontend) khỏi hệ thống quản trị dữ liệu (Backend) để đạt tốc độ tải trang dưới 0.4 giây và bảo mật tuyệt đối.',
    highlightBenefit: 'Website tải tức thì trên toàn thế giới, đạt điểm số tối đa trên Google Core Web Vitals.',
    capabilities: [
      'Phân phối mạng lưới Cloud Edge CDN toàn cầu',
      'Tích hợp Headless Shopify & CMS linh hoạt tuyệt đối',
      'Cơ chế Cache Warmup tự động chống sập khi lượng truy cập tăng vọt',
      'Bảo mật kiến trúc tĩnh chống tấn công máy chủ'
    ],
    techUsed: ['Next.js / React', 'TypeScript', 'Edge Workers', 'GraphQL', 'Tailored CDN'],
    metricNumber: '99+',
    metricLabel: 'Điểm Google Lighthouse'
  },
  {
    id: 'spatial-audio',
    number: '04',
    badge: 'ÂM HỌC SỐ WEBAUDIO',
    title: 'Bộ Tổng Hợp Âm Thanh Tương Tác Web Audio API',
    summary: 'Không cần tải các tệp âm thanh nặng, chúng tôi tổng hợp các tần số âm thanh vi mô trực tiếp từ chip xử lý âm thanh của trình duyệt theo thời gian thực.',
    highlightBenefit: 'Kích thích đa giác quan của khách hàng khi tương tác với các nút bấm và không gian số.',
    capabilities: [
      'Bộ dao động sóng hình sin (Sine Oscillator) êm ái',
      'Phản hồi tần số theo tốc độ di chuột và thao tác nhấp',
      'Kích thước dung lượng 0KB tải về cho phần âm thanh',
      'Tuân thủ bảo vệ trải nghiệm người dùng với nút tắt/bật thông minh'
    ],
    techUsed: ['Web Audio API', 'Waveform Synthesis', 'Dynamic Gain Envelopes'],
    metricNumber: '0 KB',
    metricLabel: 'Dung lượng tải âm thanh'
  }
];

export interface TechStackCategory {
  categoryName: string;
  description: string;
  technologies: { name: string; tag: string; description: string }[];
}

export const techStackMatrix: TechStackCategory[] = [
  {
    categoryName: '1. GIAO DIỆN & CÔNG NGHỆ LÕI (CORE FRONTEND)',
    description: 'Nền tảng mã nguồn hiện đại, an toàn và tối ưu hiệu năng',
    technologies: [
      { name: 'React 18 & TypeScript', tag: 'CORE', description: 'Đảm bảo kiến trúc mã nguồn chặt chẽ, mở rộng quy mô dễ dàng.' },
      { name: 'Vite & Next.js', tag: 'BUILD', description: 'Đóng gói siêu tốc, tối ưu hóa kích thước tệp tin và tải trang tức thì.' },
      { name: 'Modern CSS & Tokens', tag: 'STYLING', description: 'Hệ thống token thiết kế độc quyền, kiểm soát từng pixel không phụ thuộc framework cồng kềnh.' },
    ]
  },
  {
    categoryName: '2. KHÔNG GIAN 3D & SHADERS (SPATIAL & 3D)',
    description: 'Biến trình duyệt thành không gian hiển thị đồ họa chân thực',
    technologies: [
      { name: 'Three.js & R3F', tag: '3D ENGINE', description: 'Engine đồ họa 3D chuẩn công nghiệp cho web hiện đại.' },
      { name: 'Custom GLSL Shaders', tag: 'GRAPHICS', description: 'Lập trình trực tiếp trên card đồ họa GPU để tạo hiệu ứng ánh sáng & chất liệu độc bản.' },
      { name: 'GLTF Mesh Compression', tag: '3D ASSETS', description: 'Nén mô hình 3D giảm 80% dung lượng mà giữ nguyên độ sắc nét.' },
    ]
  },
  {
    categoryName: '3. BIÊN ĐẠO CHUYỂN ĐỘNG & CUỘN (MOTION & PHYSICS)',
    description: 'Chuyển động mượt mà nâng tầm cảm xúc thương hiệu',
    technologies: [
      { name: 'GSAP Animation Suite', tag: 'MOTION', description: 'Tiêu chuẩn vàng về điều khiển dòng thời gian chuyển động phức tạp.' },
      { name: 'Framer Motion', tag: 'GESTURE', description: 'Xử lý vi tương tác, hiệu ứng xuất hiện và cử chỉ mượt mà.' },
      { name: 'Lenis Smooth Scroll', tag: 'INERTIA', description: 'Tạo cảm giác cuộn quán tính êm ái như ứng dụng native cao cấp.' },
    ]
  },
  {
    categoryName: '4. HẠ TẦNG DỮ LIỆU & ĐIỆN TOÁN BIÊN (HEADLESS & EDGE)',
    description: 'Mở rộng quy mô toàn cầu, bảo mật và tốc độ cao',
    technologies: [
      { name: 'Headless Commerce / CMS', tag: 'COMMERCE', description: 'Kết nối linh hoạt với Shopify Plus, Sanity, Strapi không giới hạn giao diện.' },
      { name: 'Global Edge CDN', tag: 'EDGE CLOUD', description: 'Phân phối nội dung gần nhất tới vị trí người dùng trên khắp thế giới.' },
      { name: 'Web Audio API Engine', tag: 'SOUND', description: 'Bộ tạo âm thanh tương tác trực tiếp không cần tệp media.' },
    ]
  }
];

export const solutionComparisons = [
  {
    feature: 'Trải nghiệm thị giác & 3D',
    standardWeb: 'Ảnh tĩnh, template có sẵn nhàm chán',
    starkSolution: '3D Realtime 60fps tương tác xoay đa góc độ, shader độc bản',
  },
  {
    feature: 'Độ mượt chuyển động',
    standardWeb: 'Chuyển trang giật cục, hiệu ứng mặc định đơn điệu',
    starkSolution: 'Biên đạo chuyển cảnh điện ảnh, cuộn quán tính êm ái',
  },
  {
    feature: 'Tốc độ tải & Điểm hiệu năng',
    standardWeb: '50-70 điểm Lighthouse, tải chậm 3-5 giây',
    starkSolution: '99+ điểm Lighthouse, tải trang dưới 0.5 giây trên toàn cầu',
  },
  {
    feature: 'Tỷ lệ ghi nhớ thương hiệu',
    standardWeb: 'Dễ bị lãng quên trong hàng nghìn web giống nhau',
    starkSolution: 'Tạo ấn tượng khó phai, định vị thương hiệu dẫn đầu phân khúc',
  },
];
