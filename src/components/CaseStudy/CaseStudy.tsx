import React, { useRef } from 'react';
import { useInView } from 'framer-motion';

const caseStudies = [
  {
    id: 'ana',
    number: '01',
    name: 'ANA',
    fullName: 'All Nippon Airways',
    nameJP: '全日本空輸',
    tagline: 'Hãng hàng không lớn nhất Nhật Bản',
    type: 'ENTERPRISE CLIENT',
    industry: 'Hàng không',
    style: 'Enterprise Platform / Booking System',
    image: '/images/case-studies/ana-cover.jpg',
    url: 'https://www.ana.co.jp/',
    accentColor: '#003893',
    metrics: [
      { value: '50M+', label: 'Hành khách / năm' },
      { value: '82', label: 'Điểm đến quốc tế' },
      { value: '4★', label: 'Skytrax Rating' },
    ],
    context: 'Thiết kế lại hệ thống đặt vé trực tuyến và portal dịch vụ cho All Nippon Airways — hãng hàng không lớn nhất Nhật Bản với hàng triệu lượt truy cập mỗi ngày.',
    problem: 'Hệ thống booking cần phục vụ đa ngôn ngữ, đa thiết bị, hiển thị trạng thái chuyến bay real-time, đồng thời duy trì hiệu năng ổn định với traffic cao điểm mùa du lịch.',
    solution: 'Kiến trúc frontend module hóa, tối ưu responsive cho mobile/tablet, tích hợp WebSocket cho cập nhật trạng thái chuyến bay thời gian thực, và hệ thống cache thông minh.',
    scope: 'Thiết kế UX/UI hệ thống đặt vé, quản lý chuyến bay, chương trình khách hàng thân thiết ANA Mileage Club',
    tech: ['React', 'TypeScript', 'WebSocket', 'i18n', 'Responsive Design'],
  },
  {
    id: 'nagatanien',
    number: '02',
    name: 'NAGATANIEN',
    fullName: 'Nagatanien Co., Ltd.',
    nameJP: '永谷園',
    tagline: 'Thương hiệu thực phẩm 70+ năm lịch sử',
    type: 'ENTERPRISE CLIENT',
    industry: 'Thực phẩm',
    style: 'Brand Experience / Product Showcase',
    image: '/images/case-studies/nagatanien-cover.jpg',
    url: 'https://www.nagatanien.com',
    accentColor: '#C8102E',
    metrics: [
      { value: '1953', label: 'Năm thành lập' },
      { value: '70+', label: 'Năm lịch sử' },
      { value: 'Global', label: 'Thị trường' },
    ],
    context: 'Xây dựng website global cho Nagatanien — thương hiệu thực phẩm truyền thống Nhật Bản, nổi tiếng với Ochazuke, Furikake và Miso Soup.',
    problem: 'Truyền tải được tinh thần "味ひとすじ" (Aji-Hitosuji — trọn vẹn hương vị) qua giao diện số, kết hợp giá trị truyền thống với trải nghiệm web hiện đại.',
    solution: 'Thiết kế tối giản với scroll animation mượt mà, hệ thống showcase sản phẩm bằng hình ảnh chất lượng siêu cao, kết hợp video storytelling.',
    scope: 'Website thương hiệu global, showcase sản phẩm, lịch sử thương hiệu, hệ thống NAFSAS',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Scroll Animation', 'Responsive Design'],
  },
  {
    id: 'sendenkaigi',
    number: '03',
    name: 'SENDENKAIGI',
    fullName: 'KAIGI GROUP',
    nameJP: '宣伝会議',
    tagline: 'Tập đoàn truyền thông & marketing #1 Nhật Bản',
    type: 'ENTERPRISE CLIENT',
    industry: 'Truyền thông & Marketing',
    style: 'Content Platform / CMS',
    image: '/images/case-studies/sendenkaigi-cover.jpg',
    url: 'https://www.sendenkaigi.com',
    accentColor: '#007383',
    metrics: [
      { value: '1954', label: 'Năm thành lập' },
      { value: '5+', label: 'Tạp chí chuyên ngành' },
      { value: '10K+', label: 'Học viên / năm' },
    ],
    context: 'Phát triển nền tảng nội dung đa lĩnh vực cho KAIGI GROUP (Sendenkaigi) — tập đoàn truyền thông & giáo dục marketing hàng đầu Nhật Bản từ năm 1954.',
    problem: 'Tổ chức và hiển thị lượng nội dung khổng lồ (tạp chí, khóa học, sự kiện, tuyển dụng) cho nhiều lĩnh vực khác nhau mà vẫn giữ trải nghiệm đọc mạch lạc.',
    solution: 'Kiến trúc Next.js kết hợp headless CMS (microCMS), hệ thống tab navigation đa domain, card-based content layout với lazy loading.',
    scope: 'Nền tảng nội dung đa domain, tích hợp CMS, hệ thống khóa học & sự kiện',
    tech: ['Next.js', 'microCMS', 'TypeScript', 'CSS Modules', 'SEO Optimization'],
  },
];

/* ──────────────── Single Case Study Card ──────────────── */

const CaseStudyCard: React.FC<{ cs: typeof caseStudies[0]; idx: number }> = ({ cs, idx }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { amount: 0.15, once: true });

  return (
    <article
      ref={cardRef}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'translateY(0)' : 'translateY(60px)',
        transition: `opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${idx * 0.12}s, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${idx * 0.12}s`,
      }}
    >
      {/* ───── Hero Image with Overlay ───── */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: 'clamp(320px, 45vw, 520px)',
          borderRadius: '20px',
          overflow: 'hidden',
          cursor: 'pointer',
          border: '1px solid rgba(255, 255, 255, 0.06)',
        }}
        onClick={() => window.open(cs.url, '_blank')}
      >
        <img
          src={cs.image}
          alt={cs.name}
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.04)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
        />
        {/* Gradient overlays */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10, 10, 12, 0.95) 0%, rgba(10, 10, 12, 0.4) 40%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(135deg, ${cs.accentColor}22 0%, transparent 50%)`, pointerEvents: 'none' }} />

        {/* Number watermark */}
        <span
          style={{
            position: 'absolute',
            top: 'clamp(16px, 3vw, 32px)',
            right: 'clamp(16px, 3vw, 32px)',
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(4rem, 10vw, 8rem)',
            fontWeight: 900,
            color: 'rgba(255, 255, 255, 0.06)',
            lineHeight: 1,
            userSelect: 'none',
            pointerEvents: 'none',
          }}
        >
          {cs.number}
        </span>

        {/* Content over image */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: 'clamp(24px, 4vw, 48px)',
            pointerEvents: 'none',
          }}
        >
          {/* Type badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', flexWrap: 'wrap' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6rem',
                fontWeight: 800,
                letterSpacing: '0.15em',
                padding: '5px 14px',
                borderRadius: '100px',
                backgroundColor: `${cs.accentColor}33`,
                color: '#fff',
                border: `1px solid ${cs.accentColor}66`,
              }}
            >
              {cs.type}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.08em' }}>
              {cs.industry} — {cs.style}
            </span>
          </div>

          {/* Company name — BIG */}
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              fontWeight: 900,
              letterSpacing: '-0.04em',
              lineHeight: 0.95,
              margin: 0,
              color: '#fff',
            }}
          >
            {cs.name}
          </h3>

          {/* Japanese name + Full name */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginTop: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'clamp(0.85rem, 1.5vw, 1.1rem)', color: 'rgba(255,255,255,0.7)', fontWeight: 600, letterSpacing: '0.05em' }}>
              {cs.nameJP}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)' }}>
              {cs.fullName}
            </span>
          </div>

          {/* Tagline — the significance statement */}
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(0.9rem, 1.8vw, 1.2rem)',
              fontWeight: 600,
              color: cs.accentColor,
              margin: '16px 0 0 0',
              letterSpacing: '-0.01em',
              filter: 'brightness(1.6)',
            }}
          >
            {cs.tagline}
          </p>
        </div>
      </div>

      {/* ───── Metrics Strip ───── */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${cs.metrics.length}, 1fr)`,
          gap: '1px',
          margin: '2px 0',
          borderRadius: '0 0 16px 16px',
          overflow: 'hidden',
        }}
      >
        {cs.metrics.map((m) => (
          <div
            key={m.label}
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              padding: 'clamp(16px, 2vw, 24px) clamp(16px, 3vw, 32px)',
              textAlign: 'center',
              borderTop: `2px solid ${cs.accentColor}44`,
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                fontWeight: 900,
                color: '#F4F3EF',
                letterSpacing: '-0.03em',
                lineHeight: 1,
              }}
            >
              {m.value}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6rem',
                color: 'rgba(255, 255, 255, 0.4)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginTop: '8px',
                fontWeight: 600,
              }}
            >
              {m.label}
            </div>
          </div>
        ))}
      </div>

      {/* ───── Content: Scope + Detail ───── */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 'clamp(24px, 4vw, 48px)',
          padding: 'clamp(24px, 4vw, 40px) 0',
        }}
      >
        {/* Left: Scope + Tech */}
        <div>
          <div style={{ marginBottom: '2rem' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.15em', display: 'block', marginBottom: '10px', fontWeight: 700 }}>
              PHẠM VI CÔNG VIỆC
            </span>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.88rem', lineHeight: 1.7, margin: 0 }}>
              {cs.scope}
            </p>
          </div>
          <div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.15em', display: 'block', marginBottom: '10px', fontWeight: 700 }}>
              CÔNG NGHỆ
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {cs.tech.map((t) => (
                <span
                  key={t}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6rem',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    color: 'rgba(255, 255, 255, 0.55)',
                    fontWeight: 600,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Challenge + Solution */}
        <div>
          <div style={{ marginBottom: '1.5rem' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.15em', display: 'block', marginBottom: '10px', fontWeight: 700 }}>
              THÁCH THỨC
            </span>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.88rem', lineHeight: 1.7, margin: 0 }}>
              {cs.problem}
            </p>
          </div>
          <div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.15em', display: 'block', marginBottom: '10px', fontWeight: 700 }}>
              GIẢI PHÁP
            </span>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.88rem', lineHeight: 1.7, margin: 0 }}>
              {cs.solution}
            </p>
          </div>
        </div>
      </div>

      {/* ───── CTA Link ───── */}
      <a
        href={cs.url}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.7rem',
          fontWeight: 700,
          color: '#F4F3EF',
          padding: '12px 28px',
          borderRadius: '100px',
          border: `1px solid ${cs.accentColor}55`,
          textDecoration: 'none',
          letterSpacing: '0.1em',
          transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
          backgroundColor: `${cs.accentColor}15`,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = `${cs.accentColor}44`;
          e.currentTarget.style.borderColor = cs.accentColor;
          e.currentTarget.style.transform = 'translateX(4px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = `${cs.accentColor}15`;
          e.currentTarget.style.borderColor = `${cs.accentColor}55`;
          e.currentTarget.style.transform = 'translateX(0)';
        }}
      >
        XEM DỰ ÁN TRỰC TIẾP
        <span style={{ fontSize: '1rem', transition: 'transform 0.3s ease' }}>↗</span>
      </a>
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
        <div ref={headerRef} style={{ marginBottom: 'clamp(4rem, 7vw, 6rem)' }}>
          {/* Overline */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              marginBottom: '20px',
              opacity: isHeaderInView ? 1 : 0,
              transform: isHeaderInView ? 'translateY(0)' : 'translateY(12px)',
              transition: 'opacity 0.5s ease, transform 0.5s ease',
            }}
          >
            <div style={{ width: '48px', height: '1px', backgroundColor: 'var(--color-accent)' }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.2em', color: 'var(--color-accent)', fontWeight: 700 }}>
              KHÁCH HÀNG DOANH NGHIỆP
            </span>
          </div>

          {/* Title */}
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: '#F4F3EF',
              textTransform: 'uppercase',
              margin: 0,
            }}
          >
            {'CHÚNG TÔI ĐỒNG HÀNH'.split('').map((char, i) => (
              <span
                key={`l1-${i}`}
                style={{
                  display: 'inline-block',
                  opacity: isHeaderInView ? 1 : 0,
                  transform: isHeaderInView ? 'rotate(0deg) translateY(0)' : `rotate(${(i % 2 === 0 ? -1 : 1) * 6}deg) translateY(20px)`,
                  transition: `opacity 0.4s ease ${0.02 + i * 0.02}s, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.02 + i * 0.02}s`,
                  minWidth: char === ' ' ? '0.3em' : undefined,
                }}
              >{char}</span>
            ))}
            <br />
            {'CÙNG DOANH NGHIỆP LỚN.'.split('').map((char, i) => (
              <span
                key={`l2-${i}`}
                style={{
                  display: 'inline-block',
                  color: 'var(--color-accent)',
                  opacity: isHeaderInView ? 1 : 0,
                  transform: isHeaderInView ? 'rotate(0deg) translateY(0)' : `rotate(${(i % 2 === 0 ? 1 : -1) * 5}deg) translateY(15px)`,
                  transition: `opacity 0.4s ease ${0.4 + i * 0.015}s, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.4 + i * 0.015}s`,
                  minWidth: char === ' ' ? '0.3em' : undefined,
                }}
              >{char}</span>
            ))}
          </h2>

          {/* Subtitle */}
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)',
              color: 'rgba(255,255,255,0.45)',
              maxWidth: '600px',
              lineHeight: 1.7,
              margin: '24px 0 0 0',
              opacity: isHeaderInView ? 1 : 0,
              transition: 'opacity 0.6s ease 0.8s',
            }}
          >
            Thiết kế & phát triển nền tảng số cho các thương hiệu hàng đầu Nhật Bản — từ hàng không đến thực phẩm, truyền thông.
          </p>
        </div>

        {/* ───── Case Study Cards ───── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(5rem, 8vw, 7rem)' }}>
          {caseStudies.map((cs, idx) => (
            <CaseStudyCard key={cs.id} cs={cs} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
