export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  categoryTag: '3D / WEBGL' | 'THƯƠNG MẠI ĐIỆN TỬ' | 'THIẾT KẾ WEB' | 'SẢN PHẨM SỐ' | 'TRẢI NGHIỆM THƯƠNG HIỆU' | 'THỬ NGHIỆM SÁNG TẠO';
  year: string;
  client: string;
  brief: string;
  description: string;
  coverImage: string;
  galleryImages?: string[];
  tags: string[];
  metrics: { label: string; value: string };
  isFeaturedOnHome?: boolean;
  editorialLayout?: 'split-left' | 'split-right' | 'full-span';
  hasInteractive3D?: boolean;
  model3DType?: 'm4x';
  caseStudy: {
    overview: string;
    challenge: string;
    approach: string;
    designHighlights: string[];
    interactionHighlights: string[];
    technicalStack: string[];
    outcomes: string[];
    testimonial?: { quote: string; author: string; role: string };
  };
}

export const projectsData: Project[] = [
  {
    id: 'm4x',
    number: '01',
    title: 'M4X — TRẢI NGHIỆM ĐỒ HỌA 3D SIÊU XE',
    category: 'TRẢI NGHIỆM SỐ / WEBGL 3D',
    categoryTag: '3D / WEBGL',
    year: '2026',
    client: 'M4X Automotive Engineering',
    brief: 'Bộ cấu hình 3D tương tác thời gian thực cho dòng siêu xe điện hiệu năng cao.',
    description: 'Trải nghiệm cấu hình 3D thời gian thực với vật liệu sơn metallic, sợi carbon vật lý PBR và tương tác mượt mà chuẩn 60 FPS trên mọi trình duyệt.',
    coverImage: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85',
    ],
    tags: ['Three.js', 'Shader GLSL Tùy Chỉnh', 'Vật Liệu PBR', 'Biên Đạo Chuyển Động GSAP'],
    metrics: { label: 'TỐC ĐỘ KHUNG HÌNH THỜI GIAN THỰC', value: '60 FPS' },
    isFeaturedOnHome: true,
    editorialLayout: 'split-left',
    hasInteractive3D: true,
    model3DType: 'm4x',
    caseStudy: {
      overview: 'M4X yêu cầu một trải nghiệm web đột phá cho mẫu siêu xe thể thao thuần điện. Mục tiêu là chuyển đổi khách hàng tiềm năng thành đơn đặt trước thông qua mô phỏng 3D thời gian thực tương tác ngay trên trình duyệt di động và máy tính mà không cần cài đặt thêm phần mềm.',
      challenge: 'Hiển thị mô hình xe độ phân giải cao với 80,000 đa giác và vật liệu phản xạ thời gian thực mà vẫn duy trì tốc độ 60 khung hình/giây trên các thiết bị di động có cấu hình trung bình.',
      approach: 'Xây dựng đường ống tối ưu hóa hình học đa tầng (LOD), kết hợp ánh xạ môi trường HDR nén cao và lập trình shader bề mặt sơn tán xạ quang học độc quyền bằng GLSL.',
      designHighlights: [
        'Hệ thống nghệ thuật chữ phân cấp lấy cảm hứng từ bảng điều khiển buồng lái xe đua',
        'Bảng màu tối tương phản cao giúp tôn vinh đường cong điêu khắc của thân xe',
        'Hệ thống chuyển đổi màu sơn với hiệu ứng quét ánh sáng dynamic phản xạ chân thực',
      ],
      interactionHighlights: [
        'Xoay quỹ đạo camera 360 độ kèm gia tốc vật lý quán tính tự nhiên',
        'Chuyển đổi góc nhìn nội thất và khí động học mượt mà qua GSAP ScrollTrigger',
        'Tùy chỉnh góc mâm xe, cánh gió khí động học và vật liệu nội thất tức thì',
      ],
      technicalStack: ['React Three Fiber', 'Three.js', 'Custom GLSL Fragment Shaders', 'GSAP', 'Next.js'],
      outcomes: [
        'Thời gian tương tác trung bình trên trang đạt 4 phút 18 giây',
        'Tỷ lệ hoàn thành cấu hình xe và gửi đơn đặt trước tăng 142%',
        'Điểm số hiệu năng Google Lighthouse đạt 98/100',
      ],
      testimonial: {
        quote: 'S.T.A.R.K đã tạo ra một kiệt tác kỹ thuật số. Khách hàng của chúng tôi hoàn toàn kinh ngạc khi thấy mẫu xe vận hành trơn tru đến từng chi tiết trên điện thoại.',
        author: 'Marcus Vance',
        role: 'Giám Đốc Trải Nghiệm Thương Hiệu, M4X Automotive',
      },
    },
  },
  {
    id: 'aura',
    number: '02',
    title: 'AURA — FLAGSHIP THƯƠNG MẠI SỐ THỜI TRANG',
    category: 'THỜI TRANG CAO CẤP / E-COMMERCE',
    categoryTag: 'THƯƠNG MẠI ĐIỆN TỬ',
    year: '2026',
    client: 'AURA Maison Paris',
    brief: 'Nền tảng thương mại điện tử xa xỉ với nhịp điệu tương tác tinh tế và trải nghiệm mua sắm không độ trễ.',
    description: 'Tái định nghĩa trải nghiệm mua sắm thời trang cao cấp trên không gian số với kiến trúc Headless Commerce, chuyển động cuộn quán tính và tỷ lệ thị giác biên tập thời thượng.',
    coverImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=85',
    ],
    tags: ['Headless Shopify', 'React / TypeScript', 'Lenis Smooth Scroll', 'Tailored Micro-Interactions'],
    metrics: { label: 'TỶ LỆ CHUYỂN ĐỔI ĐƠN HÀNG', value: '+87%' },
    isFeaturedOnHome: true,
    editorialLayout: 'split-right',
    caseStudy: {
      overview: 'Nhà mốt haute couture AURA cần chuyển đổi nền tảng trực tuyến toàn cầu để phản ánh sự tinh tế, sang trọng và chuẩn mực của các bộ sưu tập sàn diễn Paris.',
      challenge: 'Cân bằng giữa các hình ảnh lookbook chất lượng siêu cao và tốc độ tải trang tức thì dưới 1 giây để bảo toàn trải nghiệm khách hàng VIP.',
      approach: 'Triển khai kiến trúc Headless Commerce kết hợp mạng phân phối nội dung biên (Edge CDN) và hiệu ứng chuyển cảnh mềm mại giữa lookbook nghệ thuật và giỏ hàng.',
      designHighlights: [
        'Hệ thống lưới biên tập bất đối xứng tôn vinh chất liệu vải và đường may',
        'Nghệ thuật chữ thanh lịch kết hợp font serif cổ điển và sans-serif hiện đại',
        'Bảng màu trung tính ấm áp làm nổi bật trang phục',
      ],
      interactionHighlights: [
        'Xem chi tiết vải với độ phóng đại 8K không giật lag',
        'Ngăn giỏ hàng trượt mượt mà kèm âm thanh haptic tinh tế',
        'Chuyển trang mượt mà không reload (Single Page App)',
      ],
      technicalStack: ['Shopify Storefront API', 'Next.js 14', 'Framer Motion', 'Tailwind / Vanilla CSS', 'Lenis'],
      outcomes: [
        'Tỷ lệ chuyển đổi mua hàng cao cấp tăng 87%',
        'Thời gian tải trang trung bình giảm 64%',
        'Giải thưởng Site of the Day tại Awwwards',
      ],
      testimonial: {
        quote: 'Trải nghiệm mua sắm trực tuyến này mang lại cảm giác đẳng cấp đúng như khi bước vào cửa hàng Flagship của chúng tôi tại đại lộ Montaigne.',
        author: 'Camille Laurent',
        role: 'Giám Đốc Sáng Tạo, AURA Maison',
      },
    },
  },
  {
    id: 'monolith',
    number: '03',
    title: 'MONOLITH — HỒ SƠ KIẾN TRÚC & KHÔNG GIAN SỐ',
    category: 'KIẾN TRÚC / TRẢI NGHIỆM SỐ',
    categoryTag: 'THIẾT KẾ WEB',
    year: '2025',
    client: 'MONOLITH Spatial Atelier',
    brief: 'Trải nghiệm số tôn vinh ngôn ngữ kiến trúc tối giản và các công trình mang tầm biểu tượng.',
    description: 'Một không gian số mang tính tượng đài, sử dụng cấu trúc tỷ lệ vàng, tương tác cuộn ngang và chất liệu hình ảnh điện ảnh để khắc họa tầm nhìn kiến trúc bền vững.',
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85',
    ],
    tags: ['GSAP Timeline', 'Horizontal Scroll', 'Nghệ Thuật Chữ Kiến Trúc', 'Mã Nguồn Tối Ưu'],
    metrics: { label: 'THỜI GIAN LƯU TRANG TRUNG BÌNH', value: '5M 12S' },
    isFeaturedOnHome: true,
    editorialLayout: 'split-left',
    caseStudy: {
      overview: 'MONOLITH là studio kiến trúc quốc tế chuyên thực hiện các công trình bảo tàng và trung tâm văn hóa. Họ cần một website mang tính nghệ thuật tương đương với các tác phẩm kiến trúc ngoài đời thực.',
      challenge: 'Truyền tải cảm giác quy mô không gian và chiều sâu ánh sáng của các công trình thông qua màn hình máy tính 2D.',
      approach: 'Xây dựng trục cuộn chuyển đổi ngang kết hợp chiều sâu quang học (parallax đa lớp) và hệ thống phân cấp typographic mang tính kiến trúc.',
      designHighlights: [
        'Hệ thống lưới kiến trúc với tỷ lệ vàng chuẩn mực',
        'Không gian âm hào phóng mang lại sự tĩnh lặng và uy nghiêm',
        'Xử lý hình ảnh kiến trúc đen trắng với độ tương phản cao',
      ],
      interactionHighlights: [
        'Chuyển động cuộn ngang mượt mà gắn kết theo cử chỉ người dùng',
        'Bản đồ mặt cắt 3D tương tác mở ra chi tiết vật liệu công trình',
        'Hiệu ứng âm thanh không gian khi di chuyển qua các sảnh trưng bày',
      ],
      technicalStack: ['React', 'GSAP ScrollTrigger', 'WebGL Background Shaders', 'TypeScript'],
      outcomes: [
        'Thu hút 12 dự án hợp tác bảo tàng quy mô lớn trong năm đầu ra mắt',
        'Được vinh danh tại FWA và Webby Awards',
      ],
    },
  },
  {
    id: 'nova',
    number: '04',
    title: 'NOVA — NỀN TẢNG ĐIỀU HÀNH TÀI CHÍNH THẾ HỆ MỚI',
    category: 'FINTECH / SẢN PHẨM SỐ',
    categoryTag: 'SẢN PHẨM SỐ',
    year: '2025',
    client: 'NOVA Financial Technologies',
    brief: 'Hệ thống thiết kế và giao diện bảng điều khiển quản trị tài chính doanh nghiệp toàn cầu.',
    description: 'Tái định nghĩa phần mềm tài chính phức tạp thành một giao diện thanh lịch, trực quan với luồng dữ liệu thời gian thực và biểu đồ tài chính động lực.',
    coverImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=1200&q=85',
    ],
    tags: ['Hệ Thống Thiết Kế UI/UX', 'Biểu Đồ Thời Gian Thực', 'Next.js', 'Tailwind CSS'],
    metrics: { label: 'TỐC ĐỘ XỬ LÝ GIAO DỊCH', value: '45MS' },
    isFeaturedOnHome: true,
    editorialLayout: 'split-right',
    caseStudy: {
      overview: 'NOVA phát triển nền tảng xử lý thanh toán xuyên biên giới dành cho các tập đoàn đa quốc gia. Họ cần một giao diện trực quan hóa hàng triệu giao dịch mỗi ngày một cách rõ ràng và an toàn tuyệt đối.',
      challenge: 'Trực quan hóa lượng dữ liệu khổng lồ theo thời gian thực mà không gây quá tải thị giác hay giảm sút hiệu năng máy trạm.',
      approach: 'Xây dựng Design System quy chuẩn với hơn 400 thành phần giao diện, áp dụng công nghệ canvas đồ họa để vẽ biểu đồ và phân luồng trạng thái dữ liệu.',
      designHighlights: [
        'Giao diện Dark Mode cao cấp giảm mỏi mắt cho người vận hành',
        'Màu sắc biểu đồ có độ tương phản tối ưu đạt chuẩn WCAG AAA',
        'Phân cấp thông tin rõ ràng từ tổng quan dòng tiền đến chi tiết từng giao dịch',
      ],
      interactionHighlights: [
        'Thu phóng biểu đồ tài chính mượt mà với độ trễ dưới 16ms',
        'Bảng phím tắt chuyên nghiệp cho người dùng tài chính nâng cao',
        'Thông báo trạng thái giao dịch thời gian thực không gây gián đoạn công việc',
      ],
      technicalStack: ['Next.js', 'Canvas API', 'WebSocket', 'TypeScript', 'Tailwind CSS'],
      outcomes: [
        'Giảm 52% thời gian xử lý nghiệp vụ đối soát tài chính của khách hàng',
        'Nâng cao chỉ số Net Promoter Score (NPS) từ 38 lên 74',
      ],
    },
  },
  {
    id: 'vanta',
    number: '05',
    title: 'VANTA — CHIẾN DỊCH RA MẮT SIÊU XE ĐIỆN TỬ',
    category: 'AUTOMOTIVE / TRẢI NGHIỆM THƯƠNG HIỆU',
    categoryTag: 'TRẢI NGHIỆM THƯƠNG HIỆU',
    year: '2025',
    client: 'VANTA Mobility',
    brief: 'Trang đích ra mắt toàn cầu kết hợp nghệ thuật điện ảnh, âm thanh không gian và 3D.',
    description: 'Một hành trình trực quan đầy mê hoặc, kết hợp video tương tác, hiệu ứng ánh sáng động và mô hình 3D tương tác sâu sắc.',
    coverImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1200&q=85',
    ],
    tags: ['Video WebGL Scrollytelling', 'Audio Spatial Engine', 'Three.js'],
    metrics: { label: 'TỔNG LƯỢT ĐĂNG KÝ RA MẮT', value: '250K+' },
    isFeaturedOnHome: true,
    editorialLayout: 'split-left',
    caseStudy: {
      overview: 'Chiến dịch ra mắt toàn cầu mẫu xe ý niệm VANTA Concept Zero trên 40 quốc gia, tạo tiếng vang truyền thông trước triển lãm Geneva Motor Show.',
      challenge: 'Đồng bộ hóa video 4K chất lượng điện ảnh với thao tác cuộn chuột của người dùng mà không bị khựng hình trên các băng thông khác nhau.',
      approach: 'Xây dựng giải thuật đệm khung hình video thông minh và chuyển tiếp liền mạch giữa cảnh quay điện ảnh và mô hình 3D tương tác.',
      designHighlights: [
        'Phong cách thị giác đen sâu thẳm huyền bí kết hợp dải neon xanh',
        'Phông chữ thể thao góc cạnh thể hiện sức mạnh cơ bắp và tốc độ',
      ],
      interactionHighlights: [
        'Biên đạo cuộn dẫn dắt người xem từ tổng thể xe đến từng chi tiết động cơ',
        'Trải nghiệm âm thanh động cơ giả lập phản hồi theo tốc độ cuộn chuột',
      ],
      technicalStack: ['WebGL', 'Custom Video Stream Buffer', 'Three.js', 'Web Audio API'],
      outcomes: [
        'Hơn 250,000 lượt đăng ký lái thử trong 72 giờ đầu tiên',
        'Được chia sẻ trên hơn 120 tạp chí công nghệ và ô tô quốc tế',
      ],
    },
  },
  {
    id: 'arc',
    number: '06',
    title: 'ARC — PHÒNG TRƯNG BÀY BẤT ĐỘNG SẢN CAO CẤP',
    category: 'BẤT ĐỘNG SẢN / TRẢI NGHIỆM SỐ',
    categoryTag: 'TRẢI NGHIỆM THƯƠNG HIỆU',
    year: '2025',
    client: 'ARC Luxury Living',
    brief: 'Nền tảng thực tế ảo 3D giới thiệu các căn hộ penthouse cao cấp bậc nhất.',
    description: 'Trải nghiệm tham quan 3D không gian kiến trúc penthouse với mô phỏng ánh sáng tự nhiên theo từng thời điểm trong ngày.',
    coverImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85',
    ],
    tags: ['Three.js', 'Raymarching', 'Bất Động Sản Xa Xỉ'],
    metrics: { label: 'TỶ LỆ KHÁCH HÀNG VIP ĐẶT LỊCH', value: '3.4X' },
    isFeaturedOnHome: false,
    caseStudy: {
      overview: 'ARC xây dựng nền tảng tư vấn số cho khách hàng mua bất động sản siêu sang tại Tokyo và Singapore.',
      challenge: 'Mô phỏng ánh sáng bình minh và hoàng hôn chân thực chiếu vào từng góc căn hộ.',
      approach: 'Tính toán góc chiếu mặt trời theo vị trí địa lý thực tế và áp dụng shader tính toán tán xạ ánh sáng.',
      designHighlights: ['Bản đồ mặt bằng tương tác', 'Thư viện vật liệu nội thất đá cẩm thạch Ý'],
      interactionHighlights: ['Chuyển đổi thời gian trong ngày tức thì', 'Xem tầm nhìn 360 độ từ ban công'],
      technicalStack: ['Three.js', 'Next.js', 'Web Audio API'],
      outcomes: ['Bán hết toàn bộ penthouse trước khi hoàn thiện xây dựng thực tế'],
    },
  },
  {
    id: 'orbit',
    number: '07',
    title: 'ORBIT — TRỰC QUAN HÓA DỮ LIỆU TRÍ TUỆ NHÂN TẠO',
    category: 'AI / CÔNG NGHỆ CAO',
    categoryTag: 'SẢN PHẨM SỐ',
    year: '2025',
    client: 'ORBIT AI Labs',
    brief: 'Trang web thương hiệu tương tác giải thích cách thức hoạt động của mạng nơ-ron AI.',
    description: 'Biểu diễn mạng lưới thần kinh nhân tạo bằng 10,000 điểm sáng vector 3D tương tác với luồng phản hồi tức thì.',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=85',
    ],
    tags: ['GPU Computing', 'WebGL Particles', 'AI Interface'],
    metrics: { label: 'SỐ LƯỢNG HẠT VECTOR ĐỒ HỌA', value: '10,000' },
    isFeaturedOnHome: false,
    caseStudy: {
      overview: 'ORBIT cần một giải pháp trực quan hóa sinh động để giải thích công nghệ AI phức tạp cho các nhà đầu tư mạo hiểm Thung lũng Silicon.',
      challenge: 'Xử lý 10,000 hạt vector 3D theo thời gian thực trên GPU.',
      approach: 'Sử dụng WebGL BufferGeometry và vertex shader để tính toán quỹ đạo hạt song song.',
      designHighlights: ['Giao diện mang tính tương lai với ánh sáng neon xanh lam'],
      interactionHighlights: ['Người dùng có thể tương tác làm biến dạng mạng nơ-ron bằng con trỏ'],
      technicalStack: ['WebGL', 'GLSL', 'React Three Fiber'],
      outcomes: ['Giúp ORBIT gọi vốn thành công 18 triệu USD vòng Series A'],
    },
  },
  {
    id: 'form',
    number: '08',
    title: 'FORM — KHÔNG GIAN NỘI THẤT NGHỆ THUẬT',
    category: 'NỘI THẤT / E-COMMERCE',
    categoryTag: 'THƯƠNG MẠI ĐIỆN TỬ',
    year: '2024',
    client: 'FORM Scandinavian Design',
    brief: 'Cửa hàng trực tuyến phong cách Bắc Âu với công cụ sắp đặt nội thất 3D vào phòng.',
    description: 'Nền tảng mua sắm đồ nội thất tối giản với tính năng xem kích thước thật và cấu hình chất liệu gỗ tự nhiên.',
    coverImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=85',
    ],
    tags: ['Headless Shopify', '3D Configurator', 'Nordic Aesthetics'],
    metrics: { label: 'TỶ LỆ GIẢM ĐỔI TRẢ HÀNG', value: '-42%' },
    isFeaturedOnHome: false,
    caseStudy: {
      overview: 'Thương hiệu nội thất Đan Mạch FORM muốn khách hàng tự tin đặt mua các sản phẩm bàn ghế gỗ thủ công kích thước lớn.',
      challenge: 'Hiển thị chính xác vân gỗ sồi và chất liệu da thuộc cao cấp trong không gian 3D.',
      approach: 'Quét 3D vật liệu thực tế bằng công nghệ photogrammetry và nén texture độ nét cao.',
      designHighlights: ['Bảng màu tối giản phong cách Scandinavian', 'Hình ảnh cận cảnh chất liệu sắc nét'],
      interactionHighlights: ['Thử nghiệm phối ghép bàn ghế trong không gian phòng khách ảo'],
      technicalStack: ['Next.js', 'Shopify Plus', 'Three.js'],
      outcomes: ['Doanh thu thương mại điện tử quốc tế tăng trưởng 120%'],
    },
  },
  {
    id: 'nexus',
    number: '09',
    title: 'NEXUS — HỆ THỐNG QUẢN TRỊ ĐIỆN TOÁN ĐÁM MÂY',
    category: 'ENTERPRISE / SẢN PHẨM SỐ',
    categoryTag: 'SẢN PHẨM SỐ',
    year: '2024',
    client: 'NEXUS Cloud Infrastructure',
    brief: 'Bộ công cụ giám sát máy chủ và trung tâm dữ liệu quy mô doanh nghiệp.',
    description: 'Hệ thống bảng điều khiển trực quan hóa cụm máy chủ toàn cầu với thời gian cập nhật microsecond và cảnh báo thông minh.',
    coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=85',
    ],
    tags: ['Enterprise Design System', 'React', 'Data Visualization'],
    metrics: { label: 'ĐỘ TRỄ HIỂN THỊ DỮ LIỆU', value: '< 10MS' },
    isFeaturedOnHome: false,
    caseStudy: {
      overview: 'Hệ thống quản trị hạ tầng máy chủ đám mây phục vụ hơn 500 tập đoàn tài chính và công nghệ.',
      challenge: 'Trực quan hóa hàng trăm nghìn máy chủ trên một bản đồ hình cầu toàn cầu thời gian thực.',
      approach: 'Xây dựng quả địa cầu 3D tương tác với luồng dữ liệu WebSocket tốc độ cao.',
      designHighlights: ['Độ tương phản cao', 'Bố cục module dạng lưới khoa học'],
      interactionHighlights: ['Chạm vào từng cụm máy chủ để xem nhiệt độ và lưu lượng tải'],
      technicalStack: ['React', 'Three.js', 'TypeScript', 'WebSockets'],
      outcomes: ['Phát hiện và xử lý sự cố hạ tầng nhanh hơn 40%'],
    },
  },
  {
    id: 'veil',
    number: '10',
    title: 'VEIL — TRIỂN LÃM NGHỆ THUẬT SỐ & ĐIÊU KHẮC',
    category: 'NGHỆ THUẬT / THỬ NGHIỆM SÁNG TẠO',
    categoryTag: 'THỬ NGHIỆM SÁNG TẠO',
    year: '2024',
    client: 'VEIL Digital Arts Foundation',
    brief: 'Không gian triển lãm nghệ thuật số tương tác với thuật toán âm thanh và hạt ánh sáng.',
    description: 'Một tác phẩm nghệ thuật kỹ thuật số sống động, thay đổi hình dạng và âm điệu theo thời tiết và chuyển động của người xem.',
    coverImage: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85',
    ],
    tags: ['Generative Art', 'GLSL Custom Shaders', 'Web Audio API'],
    metrics: { label: 'TÁC PHẨM ĐỘC BẢN ĐÃ TẠO', value: '50,000+' },
    isFeaturedOnHome: false,
    caseStudy: {
      overview: 'Dự án nghệ thuật số cộng tác giữa các nghệ sĩ thị giác và lập trình viên sáng tạo tại S.T.A.R.K Lab.',
      challenge: 'Tạo ra các hình thái điêu khắc số vô tận không bao giờ lặp lại thông qua thuật toán sinh ngẫu nhiên.',
      approach: 'Ứng dụng giải thuật hàm sóng lượng tử và nhiễu Perlin nhiều lớp.',
      designHighlights: ['Thẩm mỹ siêu thực', 'Sự biến chuyển màu sắc quang học đa chiều'],
      interactionHighlights: ['Người xem có thể tạo và lưu lại tác phẩm điêu khắc độc bản của riêng mình'],
      technicalStack: ['GLSL', 'WebGL', 'Web Audio API', 'React'],
      outcomes: ['Được trưng bày tại triển lãm Venice Biennale of Digital Arts'],
    },
  },
];
