import React, { useRef } from 'react';
import { useInView } from 'framer-motion';

const caseStudies = [
  {
    id: 'm4x',
    number: '01',
    name: 'M4X',
    type: 'CONCEPT PROJECT',
    industry: 'Ô tô',
    style: '3D / WebGL / Cinematic',
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=85',
    context: 'Thiết kế trải nghiệm cấu hình 3D cho mẫu xe thể thao thuần điện, cho phép khách hàng tương tác trực tiếp với mô hình xe trên trình duyệt.',
    problem: 'Hiển thị mô hình xe 3D với vật liệu phản xạ chân thực trên các thiết bị có cấu hình trung bình mà vẫn duy trì 60 FPS.',
    solution: 'Xây dựng pipeline tối ưu hóa hình học đa tầng (LOD), kết hợp HDR environment mapping và custom GLSL shaders cho bề mặt sơn.',
    design: 'Phong cách tối, tương phản cao, typography lấy cảm hứng từ bảng điều khiển xe đua. Hệ thống chuyển đổi màu sơn với hiệu ứng ánh sáng dynamic.',
    tech: ['Three.js', 'React Three Fiber', 'Custom GLSL Shaders', 'GSAP'],
    goals: ['Trải nghiệm 3D mượt mà 60 FPS trên mobile', 'Tương tác xoay 360° với vật lý quán tính', 'Lighthouse Performance 95+'],
  },
  {
    id: 'aura',
    number: '02',
    name: 'AURA',
    type: 'CONCEPT PROJECT',
    industry: 'Thời trang',
    style: 'E-commerce / Art Direction',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85',
    context: 'Nền tảng thương mại điện tử cao cấp kết hợp trải nghiệm lookbook nghệ thuật với hệ thống mua hàng không độ trễ.',
    problem: 'Cân bằng giữa hình ảnh lookbook chất lượng siêu cao và tốc độ tải trang tức thì để bảo toàn trải nghiệm mua sắm.',
    solution: 'Kiến trúc Headless Commerce kết hợp Edge CDN và hiệu ứng chuyển cảnh mềm mại giữa lookbook nghệ thuật và giỏ hàng.',
    design: 'Hệ thống lưới bất đối xứng, typography thanh lịch kết hợp serif cổ điển và sans-serif hiện đại. Bảng màu trung tính ấm áp.',
    tech: ['Shopify Storefront API', 'Next.js', 'Framer Motion', 'Lenis'],
    goals: ['Trải nghiệm mua sắm liền mạch không reload', 'Xem chi tiết vải với độ phóng đại cao', 'Tối ưu tốc độ tải trang'],
  },
  {
    id: 'nova',
    number: '03',
    name: 'NOVA',
    type: 'CONCEPT PROJECT',
    industry: 'Fintech',
    style: 'Digital Product / Data',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85',
    context: 'Hệ thống thiết kế và giao diện bảng điều khiển quản trị tài chính với luồng dữ liệu thời gian thực.',
    problem: 'Trực quan hóa lượng dữ liệu khổng lồ theo thời gian thực mà không gây quá tải thị giác hay giảm hiệu năng.',
    solution: 'Design System với hơn 400 components, áp dụng canvas rendering cho biểu đồ và phân luồng trạng thái dữ liệu.',
    design: 'Dark Mode cao cấp, biểu đồ với độ tương phản tối ưu WCAG AAA. Phân cấp thông tin rõ ràng từ tổng quan đến chi tiết.',
    tech: ['Next.js', 'Canvas API', 'WebSocket', 'TypeScript'],
    goals: ['Giảm thời gian xử lý nghiệp vụ', 'Cập nhật dữ liệu real-time dưới 16ms', 'Giao diện trực quan cho dữ liệu phức tạp'],
  },
];

export const CaseStudy: React.FC = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { amount: 0.3 });
  const isCardsInView = useInView(cardsRef, { amount: 0.1 });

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
        {/* Header — Character-split mosaic (unique to CaseStudy) */}
        <div ref={headerRef} style={{ marginBottom: 'clamp(3rem, 5vw, 4.5rem)' }}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: '#F4F3EF',
              textTransform: 'uppercase',
            }}
          >
            {'CHÚNG TÔI GIẢI QUYẾT'.split('').map((char, i) => (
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
            {'BÀI TOÁN KỸ THUẬT & TRẢI NGHIỆM.'.split('').map((char, i) => (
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
        </div>

        {/* Case Studies — Accordion entrance */}
        <div ref={cardsRef} style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(3rem, 6vw, 5rem)' }}>
          {caseStudies.map((cs, idx) => (
            <article
              key={cs.id}
              style={{
                borderTop: '1px solid rgba(244, 243, 239, 0.1)',
                paddingTop: 'clamp(2rem, 4vw, 3rem)',
                opacity: isCardsInView ? 1 : 0,
                transform: isCardsInView ? 'translateY(0)' : 'translateY(40px)',
                transition: `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${0.15 + idx * 0.15}s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${0.15 + idx * 0.15}s`,
              }}
            >
              {/* Meta */}
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-accent)', fontWeight: 700 }}>
                  {cs.number}
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 700, margin: 0 }}>
                  {cs.name}
                </h3>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    padding: '4px 12px',
                    borderRadius: '100px',
                    backgroundColor: 'rgba(49, 92, 255, 0.15)',
                    color: 'var(--color-accent)',
                    fontWeight: 700,
                  }}
                >
                  {cs.type}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#888888' }}>
                  {cs.industry} — {cs.style}
                </span>
              </div>

              {/* Cover Banner */}
              <div
                style={{
                  width: '100%',
                  height: 'clamp(180px, 25vw, 280px)',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  marginBottom: '2rem',
                  position: 'relative',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                }}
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
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(10, 10, 12, 0.8) 0%, transparent 60%)',
                  }}
                />
              </div>

              {/* Content Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '2rem',
                }}
              >
                {/* Context + Problem */}
                <div>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#888888', letterSpacing: '0.1em', display: 'block', marginBottom: '0.5rem' }}>
                      BỐI CẢNH
                    </span>
                    <p style={{ color: '#CCCCCC', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>{cs.context}</p>
                  </div>
                  <div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#888888', letterSpacing: '0.1em', display: 'block', marginBottom: '0.5rem' }}>
                      VẤN ĐỀ
                    </span>
                    <p style={{ color: '#CCCCCC', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>{cs.problem}</p>
                  </div>
                </div>

                {/* Solution + Design */}
                <div>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#888888', letterSpacing: '0.1em', display: 'block', marginBottom: '0.5rem' }}>
                      GIẢI PHÁP
                    </span>
                    <p style={{ color: '#CCCCCC', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>{cs.solution}</p>
                  </div>
                  <div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#888888', letterSpacing: '0.1em', display: 'block', marginBottom: '0.5rem' }}>
                      THIẾT KẾ
                    </span>
                    <p style={{ color: '#CCCCCC', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>{cs.design}</p>
                  </div>
                </div>

                {/* Tech + Goals */}
                <div>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#888888', letterSpacing: '0.1em', display: 'block', marginBottom: '0.5rem' }}>
                      CÔNG NGHỆ
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {cs.tech.map((t) => (
                        <span
                          key={t}
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.65rem',
                            padding: '4px 10px',
                            borderRadius: '100px',
                            backgroundColor: 'rgba(255, 255, 255, 0.06)',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                            color: '#CCCCCC',
                            fontWeight: 600,
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#888888', letterSpacing: '0.1em', display: 'block', marginBottom: '0.5rem' }}>
                      MỤC TIÊU
                    </span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {cs.goals.map((g) => (
                        <div key={g} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: '#EEEEEE' }}>
                          <span style={{ color: 'var(--color-accent)', fontWeight: 700 }}>→</span>
                          <span>{g}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
