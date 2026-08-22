import React, { useRef } from 'react';
import { useInView } from 'framer-motion';

const values = [
  {
    title: 'THIẾT KẾ CÓ LÝ DO',
    desc: 'Mọi quyết định thị giác đều tồn tại vì một mục đích nhận thức cụ thể. Chúng tôi loại bỏ hoàn toàn các chi tiết trang trí thừa thãi.',
  },
  {
    title: 'CODE LÀ CHẤT LIỆU',
    desc: 'Chúng tôi coi mã nguồn như một chất liệu chế tác — uốn nắn từng đường cong, ánh sáng và chuyển động với sự tỉ mỉ của người thợ thủ công.',
  },
  {
    title: 'TRƯỜNG TỒN HƠN TRÀO LƯU',
    desc: 'Chúng tôi ưu tiên bố cục bền vững và tỷ lệ kiến trúc chắc chắn thay vì chạy theo những trào lưu hình ảnh nhất thời.',
  },
  {
    title: 'MINH BẠCH TOÀN PHẦN',
    desc: 'Khách hàng luôn nắm rõ tiến độ, chất lượng và chi phí ở mọi giai đoạn. Không có bất ngờ ngoài ý muốn.',
  },
  {
    title: 'SỞ HỮU 100%',
    desc: 'Khách hàng nhận toàn bộ mã nguồn, tài liệu thiết kế và hướng dẫn bàn giao chi tiết sau khi dự án hoàn thành.',
  },
];

export const Studio: React.FC = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { amount: 0.3 });
  const isGridInView = useInView(gridRef, { amount: 0.1 });

  return (
    <section
      id="studio"
      style={{
        paddingTop: 'var(--section-py)',
        paddingBottom: 'var(--section-py)',
        backgroundColor: 'var(--color-bg)',
        borderTop: '1px solid var(--color-border)',
      }}
    >
      <div className="stark-container">
        {/* Header — Clip reveal heading + blur dissolve description */}
        <div
          ref={headerRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.5rem',
            alignItems: 'start',
            marginBottom: 'clamp(3rem, 5vw, 4.5rem)',
          }}
        >
          <div>
            <h2
              className={`clip-reveal${isHeaderInView ? ' is-visible' : ''}`}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.2rem, 4.5vw, 4rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
                color: 'var(--color-text-main)',
                textTransform: 'uppercase',
              }}
            >
              THIẾT KẾ VỚI MỤC ĐÍCH.
              <br />
              <span style={{ color: 'var(--color-accent)' }}>CÔNG NGHỆ VỚI LÝ DO.</span>
            </h2>
          </div>

          <div
            style={{
              opacity: isHeaderInView ? 1 : 0,
              filter: isHeaderInView ? 'blur(0px)' : 'blur(6px)',
              transform: isHeaderInView ? 'translateY(0)' : 'translateY(15px)',
              transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s, filter 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
            }}
          >
            <p
              style={{
                fontSize: 'clamp(1rem, 1.4vw, 1.15rem)',
                color: 'var(--color-text-main)',
                lineHeight: 1.65,
                fontWeight: 500,
                marginBottom: '1rem',
              }}
            >
              S.T.A.R.K là studio thiết kế số và phát triển sáng tạo độc lập, chuyên
              kiến tạo những trải nghiệm số nơi chiến lược, mỹ học thị giác và kỹ
              thuật công nghệ hòa làm một.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9375rem', lineHeight: 1.65 }}>
              Chúng tôi tin rằng những trải nghiệm số mạnh mẽ nhất chỉ xuất hiện khi
              mọi quyết định thiết kế đều dựa trên lý do xác đáng và quá trình thực
              thi kỹ thuật gắn liền với mục tiêu thương mại rõ ràng.
            </p>
          </div>
        </div>

        {/* Values Grid — 3D perspective entrance */}
        <div
          ref={gridRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {values.map((v, idx) => (
            <div
              key={v.title}
              style={{
                backgroundColor: 'var(--color-card)',
                borderRadius: '20px',
                padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                border: '1px solid var(--color-border)',
                opacity: isGridInView ? 1 : 0,
                transform: isGridInView
                  ? 'perspective(1000px) rotateY(0deg) translateZ(0)'
                  : 'perspective(1000px) rotateY(5deg) translateZ(-20px)',
                transition: `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + idx * 0.08}s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + idx * 0.08}s, border-color 0.3s ease`,
              }}
              onMouseOver={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-accent)';
              }}
              onMouseOut={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(20, 20, 22, 0.08)';
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: 'var(--color-accent)',
                  fontWeight: 700,
                }}
              >
                0{idx + 1}
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.15rem',
                  fontWeight: 700,
                  margin: '0.75rem 0',
                  color: 'var(--color-text-main)',
                }}
              >
                {v.title}
              </h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', lineHeight: 1.6, margin: 0 }}>
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
