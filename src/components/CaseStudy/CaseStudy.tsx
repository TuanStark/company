import React, { useRef } from 'react';
import { useInView } from 'framer-motion';
import {
  ArrowUpRight,
  ShieldCheck,
  Cpu,
  Layers,
  Activity,
  Check,
  Minus,
  Globe2,
} from 'lucide-react';

interface MetricLedger {
  metric: string;
  legacy: string;
  delivered: string;
  note: string;
}

interface CaseStudyData {
  id: string;
  code: string;
  name: string;
  nameJP: string;
  fullName: string;
  year: string;
  industry: string;
  role: string;
  image: string;
  url: string;
  accent: string;
  badge: string;
  headline: string;
  context: string;
  legacyProblem: string;
  solutionArchitecture: string;
  deliverables: string[];
  techStack: string[];
  ledger: MetricLedger[];
}

const enterpriseCaseStudies: CaseStudyData[] = [
  {
    id: 'ana',
    code: 'JA-AV-01',
    name: 'ANA',
    nameJP: '全日本空輸',
    fullName: 'All Nippon Airways Co., Ltd.',
    year: '2023 — HIỆN TẠI',
    industry: 'Hàng không Quốc tế / Vận tải',
    role: 'Lead Frontend Architecture & Booking UI/UX',
    image: '/images/case-studies/ana-cover.jpg',
    url: 'https://www.ana.co.jp/',
    accent: '#2979FF',
    badge: 'TẬP ĐOÀN HÀNG KHÔNG 5★',
    headline: 'Tái cấu trúc hệ thống đặt vé toàn cầu phục vụ 50+ triệu hành khách',
    context:
      'All Nippon Airways là hãng hàng không lớn nhất Nhật Bản. Dự án tập trung giải quyết bài toán giao diện đặt vé trực tuyến và cổng dịch vụ khách hàng đa ngôn ngữ, xử lý khối lượng truy cập khổng lồ trong các đợt cao điểm du lịch.',
    legacyProblem:
      'Hệ thống cũ phân mảnh luồng đặt vé nội địa và quốc tế, thời gian phản hồi tra cứu giá vé bị nghẽn (>2.8s), tỷ lệ rời bỏ (drop-off) tại bước thanh toán di động cao.',
    solutionArchitecture:
      'Thiết kế lại toàn bộ luồng booking tinh gọn 3 bước. Triển khai kiến trúc Frontend module hóa kết hợp WebSocket đồng bộ trạng thái ghế ngồi theo thời gian thực và Edge Caching phân tán.',
    deliverables: [
      'Giao diện tra cứu chuyến bay đa chặng & so sánh giá vé ma trận',
      'Sơ đồ máy bay tương tác trực quan chọn chỗ ngồi 360°',
      'Luồng thanh toán & Check-in di động không độ trễ',
      'Design System chuẩn hóa 300+ components tuân thủ WCAG 2.1 AA',
    ],
    techStack: ['React', 'TypeScript', 'WebSocket API', 'Edge CDN', 'i18n Engine', 'Framer Motion'],
    ledger: [
      { metric: 'Thời gian tra cứu vé', legacy: '2.8s', delivered: '0.65s', note: 'Tối ưu 4.3x qua Edge Cache' },
      { metric: 'Tỷ lệ hoàn tất đặt vé Mobile', legacy: '42.1%', delivered: '61.8%', note: '+19.7% Conversion' },
      { metric: 'Khả năng chịu tải đồng thời', legacy: '12k req/s', delivered: '85k req/s', note: 'Zero Downtime mùa lễ hội' },
      { metric: 'Hỗ trợ đa ngôn ngữ', legacy: 'Phân mảnh', delivered: 'JP / EN / CN / KR', note: 'Đồng bộ 100% Core System' },
    ],
  },
  {
    id: 'nagatanien',
    code: 'JA-FD-02',
    name: 'NAGATANIEN',
    nameJP: '永谷園',
    fullName: 'Nagatanien Co., Ltd.',
    year: '2022 — HIỆN TẠI',
    industry: 'Thực phẩm Truyền thống / FMCG',
    role: 'Global Brand Experience & Digital Product Showcase',
    image: '/images/case-studies/nagatanien-cover.jpg',
    url: 'https://www.nagatanien.com',
    accent: '#E53935',
    badge: 'DI SẢN 70+ NĂM LỊCH SỬ',
    headline: 'Số hóa trải nghiệm thương hiệu di sản & Ma trận 200+ sản phẩm quốc dân',
    context:
      'Thương hiệu thực phẩm biểu tượng của Nhật Bản thành lập từ 1953, nổi tiếng với Ochazuke và Miso Soup. Dự án xây dựng cổng thương hiệu toàn cầu, kết hợp giá trị truyền thống với ngôn ngữ thiết kế số hiện đại.',
    legacyProblem:
      'Trang web trước đây mang cấu trúc danh mục dạng bảng tài liệu khô cứng, hình ảnh sản phẩm thiếu chiều sâu thị giác và chưa tối ưu trải nghiệm cho khách hàng quốc tế trên thiết bị di động.',
    solutionArchitecture:
      'Ứng dụng triết lý khoảng trắng (Ma — 間) của nghệ thuật thị giác Nhật Bản kết hợp Scroll Animation có kiểm soát. Pipeline xử lý hình ảnh tối ưu lossless đa định dạng giúp hiển thị chi tiết nguyên liệu sắc nét.',
    deliverables: [
      'Showcase ma trận 200+ dòng sản phẩm với bộ lọc ẩm thực thông minh',
      'Dòng thời gian tương tác lịch sử thương hiệu từ năm 1953 đến nay',
      'Khu vực đối tác ẩm thực chuyên sâu NAFSAS & Video tư liệu',
      'Trải nghiệm lướt mượt mà chuẩn 60 FPS trên mọi thiết bị di động',
    ],
    techStack: ['HTML5 Semantic', 'Modern JavaScript', 'CSS3 Token Architecture', 'Lenis Scroll', 'Lossless WebP Pipeline'],
    ledger: [
      { metric: 'Thời gian lưu lại trang (Avg Time)', legacy: '45s', delivered: '2m 38s', note: '+250% Tương tác nội dung' },
      { metric: 'Điểm hiệu năng Lighthouse', legacy: '58 / 100', delivered: '98 / 100', note: 'Tải trang dưới 1.1s' },
      { metric: 'Lưu lượng truy cập quốc tế', legacy: '8.4%', delivered: '29.6%', note: 'Mở rộng thị trường US & SEA' },
      { metric: 'Tốc độ khung hình animation', legacy: '~24 FPS', delivered: '60 FPS Steady', note: 'Tối ưu GPU Hardware Acceleration' },
    ],
  },
  {
    id: 'sendenkaigi',
    code: 'JA-MD-03',
    name: 'SENDENKAIGI',
    nameJP: '宣伝会議',
    fullName: 'KAIGI GROUP (株式会社宣伝会議)',
    year: '2023 — HIỆN TẠI',
    industry: 'Truyền thông / Xuất bản & Giáo dục',
    role: 'Headless Media Platform & Content Architecture',
    image: '/images/case-studies/sendenkaigi-cover.jpg',
    url: 'https://www.sendenkaigi.com',
    accent: '#00897B',
    badge: 'TẬP ĐOÀN TRUYỀN THÔNG #1 JP',
    headline: 'Nền tảng xuất bản tri thức số & Hệ sinh thái đào tạo Marketing Tokyo',
    context:
      'Sendenkaigi là tổ chức truyền thông và đào tạo tiếp thị uy tín bậc nhất Nhật Bản từ năm 1954, đơn vị chủ quản tạp chí Brain, Sendenkaigi và giải thưởng Sendenkaigi Award danh giá.',
    legacyProblem:
      'Hệ thống CMS nguyên khối cồng kềnh với hơn 100,000 bài viết phân mảnh giữa các ấn phẩm, tốc độ tải trang chậm ảnh hưởng nghiêm trọng đến thứ hạng tìm kiếm (SEO) và tỷ lệ đăng ký khóa học.',
    solutionArchitecture:
      'Chuyển đổi toàn diện sang kiến trúc Headless Media sử dụng Next.js kết hợp microCMS. Áp dụng Incremental Static Regeneration (ISR) cho phép xuất bản bài viết tức thì mà vẫn giữ tốc độ phản hồi trang tĩnh cực nhanh.',
    deliverables: [
      'Cổng thông tin chuyên ngành đa phân hệ: Marketing, Creative, Môi trường',
      'Hệ thống tìm kiếm, lọc và phân loại dữ liệu báo chí theo chủ đề AI/Martech',
      'Luồng đăng ký hội thảo & khóa đào tạo chuyên gia 1-Click Checkout',
      'Tối ưu hóa toàn diện Core Web Vitals cho hàng chục ngàn URL bài viết',
    ],
    techStack: ['Next.js', 'microCMS Headless', 'TypeScript', 'Tailwind CSS', 'Algolia Search', 'Edge Network'],
    ledger: [
      { metric: 'Tăng trưởng Organic Traffic', legacy: 'Đi ngang', delivered: '+68.4%', note: 'Tối ưu cấu trúc dữ liệu SEO' },
      { metric: 'Thời gian xuất bản bài viết', legacy: '15 - 30 phút', delivered: '< 2 giây', note: 'Next.js ISR Realtime Cache' },
      { metric: 'Lượt đăng ký khóa đào tạo', legacy: 'Benchmark cũ', delivered: '+34.2%', note: 'Tối ưu UI Form & Checkout' },
      { metric: 'First Contentful Paint (FCP)', legacy: '3.2s', delivered: '0.7s', note: 'Đáp ứng chuẩn Core Web Vitals Xanh' },
    ],
  },
];

/* ──────────────── Individual Case Study Row ──────────────── */

const CaseStudyRow: React.FC<{ data: CaseStudyData; index: number }> = ({ data }) => {
  const separatorRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  const isSeparatorInView = useInView(separatorRef, { amount: 0.5 });
  const isMetaInView = useInView(metaRef, { amount: 0.3 });
  const isTitleInView = useInView(titleRef, { amount: 0.4 });
  const isMediaInView = useInView(mediaRef, { amount: 0.2 });
  const isLeftInView = useInView(leftColRef, { amount: 0.15 });
  const isRightInView = useInView(rightColRef, { amount: 0.15 });

  return (
    <article>
      {/* ───── Separator Line — draws itself from left to right ───── */}
      <div
        ref={separatorRef}
        style={{
          height: '1px',
          backgroundColor: 'rgba(255, 255, 255, 0.15)',
          transformOrigin: 'left center',
          transform: isSeparatorInView ? 'scaleX(1)' : 'scaleX(0)',
          transition: 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />

      <div style={{ paddingTop: 'clamp(2.5rem, 5vw, 4rem)', paddingBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>
        {/* ───── Top Metadata Index Bar — each field staggers in independently ───── */}
        <div
          ref={metaRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '1.5rem',
            paddingBottom: '1.75rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            marginBottom: '2.5rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
          }}
        >
          {[
            { label: 'MÃ DỰ ÁN', value: data.code, color: data.accent, weight: 700 },
            { label: 'KHÁCH HÀNG', value: data.fullName, color: '#F4F3EF', weight: 600 },
            { label: 'LĨNH VỰC', value: data.industry, color: '#F4F3EF', weight: 400 },
            { label: 'THỜI GIAN', value: data.year, color: '#F4F3EF', weight: 400 },
          ].map((field, i) => (
            <div
              key={field.label}
              style={{
                opacity: isMetaInView ? 1 : 0,
                transform: isMetaInView ? 'translateY(0)' : 'translateY(12px)',
                transition: `opacity 0.5s ease ${i * 0.08}s, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.08}s`,
              }}
            >
              <span style={{ color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{field.label}</span>
              <span style={{ color: field.color, fontWeight: field.weight }}>{field.value}</span>
            </div>
          ))}

          <div
            style={{
              textAlign: 'right',
              opacity: isMetaInView ? 1 : 0,
              transform: isMetaInView ? 'translateY(0)' : 'translateY(12px)',
              transition: 'opacity 0.5s ease 0.32s, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.32s',
            }}
          >
            <span style={{ color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>TRẠNG THÁI</span>
            <span style={{ color: '#00E676', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#00E676' }} />
              LIVE PRODUCTION
            </span>
          </div>
        </div>

        {/* ───── Title — clip-path mask reveal left to right ───── */}
        <div ref={titleRef} style={{ marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '1.25rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
            {/* Company name — clip-path horizontal wipe */}
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)',
                fontWeight: 800,
                letterSpacing: '-0.04em',
                lineHeight: 0.95,
                margin: 0,
                color: '#F4F3EF',
                clipPath: isTitleInView ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
                transition: 'clip-path 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {data.name}
            </h3>

            {/* Kanji — fades in after name reveals */}
            <span
              style={{
                fontFamily: "'Noto Serif JP', 'Cinzel', serif",
                fontSize: 'clamp(1.2rem, 2.2vw, 1.8rem)',
                fontWeight: 700,
                color: 'rgba(255, 255, 255, 0.45)',
                letterSpacing: '0.08em',
                opacity: isTitleInView ? 1 : 0,
                transform: isTitleInView ? 'translateY(0)' : 'translateY(8px)',
                transition: 'opacity 0.6s ease 0.5s, transform 0.5s ease 0.5s',
              }}
            >
              {data.nameJP}
            </span>

            {/* Badge — slides in from right after name */}
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                padding: '4px 12px',
                borderRadius: '2px',
                border: `1px solid ${data.accent}`,
                color: data.accent,
                textTransform: 'uppercase',
                opacity: isTitleInView ? 1 : 0,
                clipPath: isTitleInView ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
                transition: 'opacity 0.4s ease 0.65s, clip-path 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.6s',
              }}
            >
              {data.badge}
            </span>
          </div>

          {/* Headline — reveals line by line from bottom */}
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(1.05rem, 1.6vw, 1.35rem)',
              fontWeight: 500,
              color: 'rgba(255, 255, 255, 0.9)',
              lineHeight: 1.45,
              maxWidth: '900px',
              margin: 0,
              opacity: isTitleInView ? 1 : 0,
              transform: isTitleInView ? 'translateY(0)' : 'translateY(15px)',
              transition: 'opacity 0.6s ease 0.35s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.35s',
            }}
          >
            {data.headline}
          </p>
        </div>

        {/* ───── Image — brand-colored curtain wipe reveal ───── */}
        <div
          ref={mediaRef}
          style={{
            position: 'relative',
            width: '100%',
            height: 'clamp(280px, 42vw, 540px)',
            overflow: 'hidden',
            marginBottom: '3rem',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            backgroundColor: '#0A0A0C',
          }}
        >
          {/* Photo — scales down subtly as it appears */}
          <img
            src={data.image}
            alt={data.fullName}
            loading="lazy"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              filter: 'contrast(1.05)',
              transform: isMediaInView ? 'scale(1)' : 'scale(1.08)',
              transition: 'transform 1.4s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />

          {/* Brand-colored curtain overlay — slides away to reveal photo */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: data.accent,
              transformOrigin: 'right center',
              transform: isMediaInView ? 'scaleX(0)' : 'scaleX(1)',
              transition: 'transform 0.9s cubic-bezier(0.77, 0, 0.175, 1) 0.1s',
              zIndex: 2,
            }}
          />

          {/* Subtle Dark Vignette */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(10, 10, 12, 0.85) 0%, rgba(10, 10, 12, 0.1) 40%, transparent 80%)',
              zIndex: 1,
            }}
          />

          {/* Bottom Bar Info */}
          <div
            style={{
              position: 'absolute',
              bottom: '20px',
              left: '24px',
              right: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              zIndex: 3,
              opacity: isMediaInView ? 1 : 0,
              transition: 'opacity 0.5s ease 0.8s',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#F4F3EF' }}>
              <Globe2 size={14} style={{ color: data.accent }} />
              <span>VAI TRÒ: {data.role}</span>
            </div>

            <a
              href={data.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: '#F4F3EF',
                textDecoration: 'none',
                backgroundColor: 'rgba(0, 0, 0, 0.75)',
                padding: '8px 16px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                fontWeight: 700,
                letterSpacing: '0.05em',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = data.accent;
                e.currentTarget.style.borderColor = data.accent;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.75)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
              }}
            >
              <span>TRUY CẬP WEBSITE CHÍNH THỨC</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        {/* ───── Two-Column Editorial Breakdown ───── */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 'clamp(2.5rem, 5vw, 4.5rem)',
            marginBottom: '3rem',
          }}
        >
          {/* Left Column — each block cascades with stagger */}
          <div ref={leftColRef}>
            {/* Context */}
            <div
              style={{
                marginBottom: '2rem',
                opacity: isLeftInView ? 1 : 0,
                transform: isLeftInView ? 'translateY(0)' : 'translateY(18px)',
                transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  color: data.accent,
                  letterSpacing: '0.12em',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '0.75rem',
                  textTransform: 'uppercase',
                }}
              >
                <ShieldCheck size={14} />
                01. Bối Cảnh & Phạm Vi Đảm Nhiệm
              </span>
              <p style={{ color: 'rgba(244, 243, 239, 0.8)', fontSize: '0.95rem', lineHeight: 1.75, margin: 0 }}>
                {data.context}
              </p>
            </div>

            {/* Legacy Challenge */}
            <div
              style={{
                marginBottom: '2rem',
                opacity: isLeftInView ? 1 : 0,
                transform: isLeftInView ? 'translateY(0)' : 'translateY(18px)',
                transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.12s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.12s',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  color: 'rgba(255, 255, 255, 0.5)',
                  letterSpacing: '0.12em',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '0.75rem',
                  textTransform: 'uppercase',
                }}
              >
                <Minus size={14} style={{ color: '#FF5252' }} />
                Thách Thức Kỹ Thuật Trước Đó
              </span>
              <p style={{ color: 'rgba(244, 243, 239, 0.7)', fontSize: '0.9rem', lineHeight: 1.7, margin: 0 }}>
                {data.legacyProblem}
              </p>
            </div>

            {/* Deliverables — each item cascades in one by one */}
            <div
              style={{
                opacity: isLeftInView ? 1 : 0,
                transition: 'opacity 0.4s ease 0.2s',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  color: 'rgba(255, 255, 255, 0.5)',
                  letterSpacing: '0.12em',
                  display: 'block',
                  marginBottom: '0.75rem',
                  textTransform: 'uppercase',
                }}
              >
                Hạng Mục Bàn Giao Thực Tế (Deliverables)
              </span>
              <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none' }}>
                {data.deliverables.map((item, i) => (
                  <li
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px',
                      color: 'rgba(244, 243, 239, 0.85)',
                      fontSize: '0.88rem',
                      lineHeight: 1.6,
                      marginBottom: '8px',
                      opacity: isLeftInView ? 1 : 0,
                      transform: isLeftInView ? 'translateX(0)' : 'translateX(-15px)',
                      transition: `opacity 0.4s ease ${0.3 + i * 0.08}s, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${0.3 + i * 0.08}s`,
                    }}
                  >
                    <Check size={14} style={{ color: data.accent, marginTop: '4px', flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column */}
          <div ref={rightColRef}>
            {/* Architecture */}
            <div
              style={{
                marginBottom: '2rem',
                opacity: isRightInView ? 1 : 0,
                transform: isRightInView ? 'translateY(0)' : 'translateY(18px)',
                transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.06s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.06s',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  color: data.accent,
                  letterSpacing: '0.12em',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '0.75rem',
                  textTransform: 'uppercase',
                }}
              >
                <Cpu size={14} />
                02. Kiến Trúc Kỹ Thuật Đã Triển Khai
              </span>
              <p style={{ color: 'rgba(244, 243, 239, 0.8)', fontSize: '0.95rem', lineHeight: 1.75, margin: '0 0 1.25rem 0' }}>
                {data.solutionArchitecture}
              </p>

              {/* Tech stack pills — pop in one by one */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {data.techStack.map((tech, i) => (
                  <span
                    key={i}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      padding: '4px 10px',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      backgroundColor: 'rgba(255, 255, 255, 0.03)',
                      color: '#F4F3EF',
                      opacity: isRightInView ? 1 : 0,
                      transform: isRightInView ? 'scale(1)' : 'scale(0.85)',
                      transition: `opacity 0.3s ease ${0.2 + i * 0.05}s, transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.2 + i * 0.05}s`,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Metrics Ledger Table — header + each row cascades in */}
            <div
              style={{
                opacity: isRightInView ? 1 : 0,
                transition: 'opacity 0.4s ease 0.15s',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  color: 'rgba(255, 255, 255, 0.5)',
                  letterSpacing: '0.12em',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '0.75rem',
                  textTransform: 'uppercase',
                }}
              >
                <Activity size={14} style={{ color: '#00E676' }} />
                03. Bảng Đo Lường Hiệu Năng & Kết Quả Thực Tế
              </span>

              <div style={{ border: '1px solid rgba(255, 255, 255, 0.12)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>
                  <thead>
                    <tr style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', borderBottom: '1px solid rgba(255, 255, 255, 0.12)' }}>
                      <th style={{ padding: '10px 14px', color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>CHỈ SỐ</th>
                      <th style={{ padding: '10px 14px', color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>CŨ</th>
                      <th style={{ padding: '10px 14px', color: data.accent, fontWeight: 700 }}>ĐÃ ĐẠT ĐƯỢC</th>
                      <th style={{ padding: '10px 14px', color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>GHI CHÚ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.ledger.map((row, i) => (
                      <tr
                        key={i}
                        style={{
                          borderBottom: i < data.ledger.length - 1 ? '1px solid rgba(255, 255, 255, 0.06)' : 'none',
                          opacity: isRightInView ? 1 : 0,
                          transform: isRightInView ? 'translateY(0)' : 'translateY(10px)',
                          transition: `opacity 0.4s ease ${0.35 + i * 0.1}s, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${0.35 + i * 0.1}s`,
                        }}
                      >
                        <td style={{ padding: '12px 14px', color: '#F4F3EF', fontWeight: 600 }}>{row.metric}</td>
                        <td style={{ padding: '12px 14px', color: 'rgba(255,255,255,0.4)' }}>{row.legacy}</td>
                        <td style={{ padding: '12px 14px', color: '#00E676', fontWeight: 700 }}>{row.delivered}</td>
                        <td style={{ padding: '12px 14px', color: 'rgba(255,255,255,0.6)' }}>{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

/* ──────────────── Main Section ──────────────── */

export const CaseStudy: React.FC = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { amount: 0.3 });

  return (
    <section
      id="case-study"
      style={{
        paddingTop: 'var(--section-py)',
        paddingBottom: 'var(--section-py)',
        backgroundColor: 'var(--color-dark)',
        color: '#F4F3EF',
        borderTop: '1px solid var(--color-border-dark)',
      }}
    >
      <div className="stark-container">
        {/* ───── Section Header ───── */}
        <div ref={headerRef} style={{ marginBottom: 'clamp(3.5rem, 6vw, 5.5rem)' }}>
          {/* Technical Section Index Pill */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              letterSpacing: '0.15em',
              color: 'var(--color-accent)',
              marginBottom: '1.5rem',
              opacity: isHeaderInView ? 1 : 0,
              transform: isHeaderInView ? 'translateY(0)' : 'translateY(12px)',
              transition: 'opacity 0.5s ease, transform 0.5s ease',
            }}
          >
            <Layers size={14} />
            <span>ENTERPRISE CASE STUDIES // JAPAN ARCHIVE</span>
          </div>

          {/* Large Editorial Headline */}
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.2rem, 4.8vw, 4.2rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: '#F4F3EF',
              textTransform: 'uppercase',
              margin: '0 0 1.5rem 0',
            }}
          >
            {'DẤU ẤN KỸ THUẬT & TRẢI NGHIỆM'.split('').map((char, i) => (
              <span
                key={`l1-${i}`}
                style={{
                  display: 'inline-block',
                  opacity: isHeaderInView ? 1 : 0,
                  transform: isHeaderInView ? 'rotate(0deg) translateY(0)' : `rotate(${(i % 2 === 0 ? -1 : 1) * 4}deg) translateY(15px)`,
                  transition: `opacity 0.4s ease ${0.02 + i * 0.015}s, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${0.02 + i * 0.015}s`,
                  minWidth: char === ' ' ? '0.3em' : undefined,
                }}
              >
                {char}
              </span>
            ))}
            <br />
            {'TẠI CÁC TẬP ĐOÀN NHẬT BẢN.'.split('').map((char, i) => (
              <span
                key={`l2-${i}`}
                style={{
                  display: 'inline-block',
                  color: 'var(--color-accent)',
                  opacity: isHeaderInView ? 1 : 0,
                  transform: isHeaderInView ? 'rotate(0deg) translateY(0)' : `rotate(${(i % 2 === 0 ? 1 : -1) * 3}deg) translateY(10px)`,
                  transition: `opacity 0.4s ease ${0.3 + i * 0.012}s, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${0.3 + i * 0.012}s`,
                  minWidth: char === ' ' ? '0.3em' : undefined,
                }}
              >
                {char}
              </span>
            ))}
          </h2>

          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(1rem, 1.4vw, 1.2rem)',
              color: 'rgba(255, 255, 255, 0.6)',
              maxWidth: '720px',
              lineHeight: 1.7,
              margin: 0,
              opacity: isHeaderInView ? 1 : 0,
              transition: 'opacity 0.6s ease 0.6s',
            }}
          >
            Hồ sơ năng lực thực tế qua 3 dự án số hóa cốt lõi tại thị trường Nhật Bản — khẳng định chiều sâu kiến trúc phần mềm, tư duy thiết kế hệ thống và cam kết hiệu năng cao nhất.
          </p>
        </div>

        {/* ───── Enterprise Case Study Rows ───── */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {enterpriseCaseStudies.map((item, idx) => (
            <CaseStudyRow key={item.id} data={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
