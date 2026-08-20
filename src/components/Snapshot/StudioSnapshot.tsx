import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Layers, Cpu, Compass, CheckCircle2 } from 'lucide-react';

export const StudioSnapshot: React.FC = () => {
  const metrics = [
    {
      value: '10+',
      label: 'TÁC PHẨM TUYỂN CHỌN',
      sublabel: 'Dự án thực thi 3D WebGL, E-Commerce, Sản phẩm số & Không gian kiến trúc',
      tag: 'BẰNG CHỨNG NĂNG LỰC',
      icon: <Layers size={18} color="#2457FF" />,
    },
    {
      value: '04',
      label: 'LĨNH VỰC CỐT LÕI',
      sublabel: 'Thiết kế thị giác, Trải nghiệm tương tác, Kỹ thuật phần mềm & Thương mại số',
      tag: 'NĂNG LỰC TOÀN DIỆN',
      icon: <Compass size={18} color="#2457FF" />,
    },
    {
      value: '01',
      label: 'TRIẾT LÝ HỢP NHẤT',
      sublabel: 'THIẾT KẾ + CÔNG NGHỆ + TƯƠNG TÁC trong sự gắn kết tuyệt đối',
      tag: 'NGUYÊN TẮC CỐT LÕI',
      icon: <Sparkles size={18} color="#2457FF" />,
    },
    {
      value: '60 FPS',
      label: 'TĂNG TỐC PHẦN CỨNG',
      sublabel: 'Khóa cứng tốc độ khung hình qua shader GLSL tùy chỉnh và luồng xử lý GPU',
      tag: 'CHUẨN MỰC KỸ THUẬT',
      icon: <Cpu size={18} color="#2457FF" />,
    },
  ];

  const conceptualProofs = [
    {
      discipline: 'CHIẾN LƯỢC & KIẾN TRÚC THÔNG TIN',
      points: ['Kiến Trúc Trải Nghiệm Chuẩn Xác', 'Định Hướng Mục Tiêu Kinh Doanh Rõ Ràng', 'Mạch Kể Chuyện Dẫn Dắt Tự Nhiên'],
    },
    {
      discipline: 'NGHỆ THUẬT & BIÊN TẬP THỊ GIÁC',
      points: ['Hệ Thống Nghệ Thuật Chữ Khắt Khe', 'Tỷ Lệ Phân Cấp Khoảng Trắng Tinh Tế', 'Chỉ Đạo Nghệ Thuật Độc Quyền Cho Thương Hiệu'],
    },
    {
      discipline: 'KỸ THUẬT LẬP TRÌNH SÁNG TẠO',
      points: ['Pipeline WebGL & Shader 3D Tùy Biến', 'Biên Đạo Cuộn Trang Dưới 16ms Khung Hình', '100% Kiến Trúc Mã Nguồn Sạch & Tối Ưu'],
    },
  ];

  return (
    <section
      id="snapshot"
      style={{
        paddingTop: 'clamp(4.5rem, 9vh, 6.5rem)',
        paddingBottom: 'clamp(4.5rem, 9vh, 6.5rem)',
        backgroundColor: '#F3F3EF',
        position: 'relative',
        borderTop: '1px solid rgba(20, 20, 22, 0.08)',
      }}
    >
      <div className="stark-container">
        
        {/* Section Header */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '2rem',
            marginBottom: 'clamp(2.5rem, 4vw, 3.5rem)',
            borderBottom: '1px solid rgba(20, 20, 22, 0.08)',
            paddingBottom: '1.5rem',
          }}
        >
          <div>
            <span className="section-tag">03 — TỔNG QUAN STUDIO // BẰNG CHỨNG NĂNG LỰC</span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
                color: '#141416',
                textTransform: 'uppercase',
              }}
            >
              BẰNG CHỨNG CHUẨN MỰC.
              <br />
              <span style={{ color: '#2457FF' }}>CHẤT LƯỢNG ĐO LƯỜNG ĐƯỢC.</span>
            </h2>
          </div>

          <div style={{ maxWidth: '440px' }}>
            <p style={{ color: '#555558', fontSize: '0.9375rem', lineHeight: 1.6, fontWeight: 500 }}>
              S.T.A.R.K vận hành dựa trên các tiêu chuẩn kỹ thuật phần mềm khắt khe và tính chuẩn xác trong mỹ học biên tập. Mỗi sản phẩm được tạo ra là một minh chứng sống động cho năng lực thực thi.
            </p>
          </div>
        </div>

        {/* 4 Proof Metric Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.25rem',
            marginBottom: '2rem',
          }}
        >
          {metrics.map((m, idx) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '18px',
                padding: '2rem',
                border: '1px solid rgba(20, 20, 22, 0.08)',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.02)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.25rem',
                transition: 'border-color 0.3s ease, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              onMouseOver={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = '#2457FF';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(20, 20, 22, 0.08)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.675rem',
                      color: '#2457FF',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                    }}
                  >
                    {m.tag}
                  </span>
                  {m.icon}
                </div>

                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(2.4rem, 4vw, 3.2rem)',
                    fontWeight: 800,
                    lineHeight: 1,
                    letterSpacing: '-0.03em',
                    color: '#141416',
                    marginBottom: '0.5rem',
                  }}
                >
                  {m.value}
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    letterSpacing: '0.02em',
                    color: '#141416',
                    marginBottom: '0.35rem',
                  }}
                >
                  {m.label}
                </h3>

                <p
                  style={{
                    fontSize: '0.8125rem',
                    color: '#666668',
                    lineHeight: 1.5,
                    margin: 0,
                  }}
                >
                  {m.sublabel}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Conceptual Discipline Matrix */}
        <div
          style={{
            backgroundColor: '#E8E8E3',
            borderRadius: '20px',
            padding: 'clamp(1.5rem, 3vw, 2.25rem)',
            border: '1px solid rgba(20, 20, 22, 0.08)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.75rem',
          }}
        >
          {conceptualProofs.map((group, gIdx) => (
            <div key={gIdx} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: '#2457FF',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                }}
              >
                0{gIdx + 1} // {group.discipline}
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {group.points.map((pt, pIdx) => (
                  <div key={pIdx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.825rem', color: '#2A2A2E' }}>
                    <CheckCircle2 size={14} color="#2457FF" style={{ flexShrink: 0 }} />
                    <span style={{ fontWeight: 500 }}>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
