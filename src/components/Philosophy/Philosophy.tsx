import React from 'react';
import { motion } from 'framer-motion';

export const Philosophy: React.FC = () => {
  return (
    <section
      id="philosophy"
      style={{
        paddingTop: 'clamp(6rem, 14vh, 10rem)',
        paddingBottom: 'clamp(6rem, 14vh, 10rem)',
        backgroundColor: '#111111',
        color: '#F3F3EF',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Graphic Grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(243, 243, 239, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(243, 243, 239, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
          pointerEvents: 'none',
        }}
      />

      <div className="stark-container" style={{ position: 'relative', zIndex: 10 }}>
        
        {/* Section Tag */}
        <div style={{ marginBottom: '3rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#2457FF',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span style={{ width: '6px', height: '6px', backgroundColor: '#2457FF', borderRadius: '50%' }} />
            03 — TRIẾT LÝ THIẾT KẾ
          </span>
        </div>

        {/* Huge Editorial Statement */}
        <div style={{ marginBottom: '4rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.2rem, 5.8vw, 5.5rem)',
                fontWeight: 800,
                lineHeight: 1.02,
                letterSpacing: '-0.03em',
                textTransform: 'uppercase',
                color: '#F3F3EF',
              }}
            >
              CHÚNG TÔI KHÔNG THIẾT KẾ
              <br />
              <span style={{ color: '#555555' }}>ĐỂ GÂY CHÚ Ý.</span>
              <br />
              CHÚNG TÔI THIẾT KẾ
              <br />
              <span style={{ color: '#2457FF' }}>ĐỂ TẠO TÁC ĐỘNG.</span>
            </h2>
          </motion.div>
        </div>

        {/* Core Principles Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2.5rem',
            borderTop: '1px solid rgba(243, 243, 239, 0.12)',
            paddingTop: '3rem',
          }}
        >
          {[
            {
              num: '01',
              title: 'THIẾT KẾ CÓ CHỦ ĐÍCH',
              text: 'Mỗi tương tác đều phải có lý do. Chúng tôi loại bỏ các chi tiết trang trí rườm rà vô nghĩa để tôn vinh khoảng trắng có chủ đích, typography điêu khắc và phân cấp thị giác nghiêm cẩn.',
            },
            {
              num: '02',
              title: 'HÌNH ẢNH TRUYỀN TẢI THÔNG ĐIỆP',
              text: 'Mỗi hình ảnh đều phải truyền tải ý niệm. 3D thời gian thực, hiệu ứng ánh sáng shader và vi chuyển động chỉ tồn tại để làm rõ giá trị cốt lõi và đắm chìm người xem.',
            },
            {
              num: '03',
              title: 'CODE PHỤC VỤ TRẢI NGHIỆM',
              text: 'Mỗi dòng code đều phải phục vụ cảm giác người dùng. Nhịp chuyển động dưới 16ms, kiến trúc TypeScript mô-đun tinh gọn và sự mượt mà không khoan nhượng trên mọi thiết bị.',
            },
          ].map((principle, idx) => (
            <motion.div
              key={principle.num}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  color: '#2457FF',
                  fontWeight: 600,
                  display: 'block',
                  marginBottom: '1rem',
                }}
              >
                {principle.num} // NGUYÊN TẮC
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  color: '#F3F3EF',
                  marginBottom: '0.75rem',
                  letterSpacing: '0.01em',
                }}
              >
                {principle.title}
              </h3>
              <p
                style={{
                  color: '#888888',
                  fontSize: '0.9375rem',
                  lineHeight: 1.65,
                }}
              >
                {principle.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
