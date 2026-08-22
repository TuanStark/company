import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { sound } from '../../utils/sound';

const tiers = [
  {
    name: 'LANDING / CAMPAIGN',
    desc: 'Dành cho các chiến dịch hoặc website tập trung vào một mục tiêu cụ thể.',
    scope: ['1 trang chính', 'Responsive', 'Motion cơ bản', 'SEO on-page'],
  },
  {
    name: 'WEBSITE DOANH NGHIỆP',
    desc: 'Dành cho thương hiệu cần một nền tảng số chuyên nghiệp và toàn diện.',
    scope: ['Đa trang', 'CMS quản trị', 'Thiết kế riêng biệt', 'Tối ưu hiệu năng'],
  },
  {
    name: 'DIGITAL PRODUCT',
    desc: 'Dành cho sản phẩm và hệ thống có yêu cầu phức tạp về tính năng.',
    scope: ['UX/UI Research', 'Design System', 'Frontend + Backend', 'API Integration'],
  },
  {
    name: 'CUSTOM EXPERIENCE',
    desc: 'Dành cho những dự án đặc biệt — 3D, WebGL hoặc tương tác nâng cao.',
    scope: ['3D / WebGL', 'Shader tùy chỉnh', 'Motion phức tạp', 'Creative Development'],
  },
];

export const Investment: React.FC = () => {
  return (
    <section
      id="investment"
      style={{
        paddingTop: 'var(--section-py)',
        paddingBottom: 'var(--section-py)',
        backgroundColor: 'var(--color-bg)',
        borderTop: '1px solid var(--color-border)',
      }}
    >
      <div className="stark-container">
        {/* Header */}
        <div style={{ marginBottom: 'clamp(3rem, 5vw, 4.5rem)' }}>
          <span className="section-tag">09 — MỨC ĐẦU TƯ</span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4.2vw, 3.4rem)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
              color: 'var(--color-text-main)',
              textTransform: 'uppercase',
              marginTop: '0.5rem',
              marginBottom: '1.25rem',
            }}
          >
            MỖI DỰ ÁN ĐỀU CÓ
            <br />
            <span style={{ color: 'var(--color-accent)' }}>MỘT QUY MÔ KHÁC NHAU.</span>
          </h2>
          <p
            style={{
              fontSize: '1rem',
              color: 'var(--color-text-muted)',
              lineHeight: 1.6,
              maxWidth: '600px',
            }}
          >
            Mức đầu tư phụ thuộc vào phạm vi, độ phức tạp và yêu cầu riêng
            của từng dự án. Liên hệ để nhận tư vấn chi tiết.
          </p>
        </div>

        {/* Tiers Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem',
            marginBottom: '3rem',
          }}
        >
          {tiers.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              style={{
                backgroundColor: 'var(--color-card)',
                borderRadius: '20px',
                padding: 'clamp(1.75rem, 3vw, 2.5rem)',
                border: '1px solid var(--color-border)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.5rem',
                transition: 'border-color 0.3s ease, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              onMouseOver={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-accent)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
              }}
              onMouseOut={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(20, 20, 22, 0.08)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              }}
            >
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    color: 'var(--color-accent)',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                  }}
                >
                  0{idx + 1}
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.3rem',
                    fontWeight: 700,
                    letterSpacing: '-0.01em',
                    marginTop: '0.75rem',
                    marginBottom: '0.75rem',
                    color: 'var(--color-text-main)',
                  }}
                >
                  {tier.name}
                </h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', lineHeight: 1.55, margin: 0 }}>
                  {tier.desc}
                </p>
              </div>

              {/* Scope Items */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '6px',
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--color-border)',
                }}
              >
                {tier.scope.map((s) => (
                  <span
                    key={s}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.65rem',
                      padding: '4px 10px',
                      borderRadius: '100px',
                      backgroundColor: 'var(--color-bg)',
                      color: 'var(--color-text-muted)',
                      fontWeight: 600,
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => {
              sound.playClick();
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-primary interactive"
            style={{ padding: '16px 36px', fontSize: '0.9375rem' }}
          >
            <span>NHẬN TƯ VẤN DỰ ÁN</span>
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};
