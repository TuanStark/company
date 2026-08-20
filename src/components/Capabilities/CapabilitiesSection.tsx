import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sound } from '../../utils/sound';
import { Palette, Compass, Cpu, Globe, CheckCircle2 } from 'lucide-react';

interface CapabilityGroup {
  id: string;
  number: string;
  name: string;
  headline: string;
  description: string;
  icon: React.ReactNode;
  disciplines: { title: string; desc: string }[];
  technicalStandards: string[];
}

const capabilityGroups: CapabilityGroup[] = [
  {
    id: 'design',
    number: '01',
    name: 'THIẾT KẾ (DESIGN)',
    headline: 'MỸ HỌC BIÊN TẬP VÀ ĐỒ HỌA THỊ GIÁC ĐỈNH CAO',
    description: 'Chúng tôi xây dựng hệ thống nhận diện số và ngôn ngữ thị giác giúp thương hiệu toát lên vẻ sang trọng, độc bản và trường tồn với thời gian.',
    icon: <Palette size={22} color="#2457FF" />,
    disciplines: [
      { title: 'Chỉ Đạo Nghệ Thuật Số (Art Direction)', desc: 'Xây dựng concept thị giác độc bản cho từng chiến dịch và sản phẩm số.' },
      { title: 'Hệ Thống Thiết Kế UI/UX (Design Systems)', desc: 'Quy chuẩn hóa toàn bộ token màu sắc, nghệ thuật chữ và component module.' },
      { title: 'Nghệ Thuật Chữ & Typography Tùy Biến', desc: 'Lựa chọn và tinh chỉnh tỷ lệ chữ hoàn hảo cho cả tiếng Việt và quốc tế.' },
      { title: 'Không Gian & Tỷ Lệ Biên Tập', desc: 'Bố cục tạp chí thời trang cao cấp trên giao diện số đáp ứng mọi màn hình.' },
    ],
    technicalStandards: ['Đạt Chuẩn Tiếp Cận WCAG 2.1 AA', 'Tỷ Lệ Lưới Fibonacci & Tỷ Lệ Vàng', 'Token Thiết Kế JSON Tự Động Hóa'],
  },
  {
    id: 'experience',
    number: '02',
    name: 'TRẢI NGHIỆM (EXPERIENCE)',
    headline: 'BIÊN ĐẠO CHUYỂN ĐỘNG & TƯƠNG TÁC ĐA GIÁC QUAN',
    description: 'Biến mỗi lần rê chuột, chạm ngón tay hay cuộn trang thành những trải nghiệm xúc giác sống động, mượt mà và đầy cảm hứng.',
    icon: <Compass size={22} color="#2457FF" />,
    disciplines: [
      { title: 'Kiến Trúc Thông Tin & Hành Trình Khách Hàng', desc: 'Định hình luồng điều hướng mạch lạc, dẫn dắt người dùng tự nhiên đến quyết định mua hàng.' },
      { title: 'Biên Đạo Chuyển Động GSAP Timeline', desc: 'Chuyển cảnh vi tương tác mượt mà không độ trễ giữa các phân đoạn nội dung.' },
      { title: 'Vật Lý Động Lực Học Quán Tính (Spring Physics)', desc: 'Mô phỏng trọng lực và quán tính tự nhiên cho các thành phần giao diện.' },
      { title: 'Thiết Kế Âm Thanh Tương Tác Web Audio', desc: 'Phản hồi âm thanh haptic tinh tế nâng cao trải nghiệm xúc cảm cao cấp.' },
    ],
    technicalStandards: ['Thời Gian Phản Hồi Dưới 16ms Khung Hình', 'Cuộn Trang Quán Tính Lenis Smooth Scroll', 'Tối Ưu Chuyển Cảnh View Transitions'],
  },
  {
    id: 'engineering',
    number: '03',
    name: 'KỸ THUẬT (ENGINEERING)',
    headline: 'LẬP TRÌNH FRONTEND CHUẨN MỰC & ĐỒ HỌA 3D WEBGL',
    description: 'Xây dựng mã nguồn sạch, type-safe bằng TypeScript, kết hợp sức mạnh kết xuất đồ họa 3D WebGL và shader GLSL tối ưu hóa cho GPU.',
    icon: <Cpu size={22} color="#2457FF" />,
    disciplines: [
      { title: '3D WebGL & Shader GLSL Tùy Biến', desc: 'Mô phỏng sản phẩm 3D thời gian thực với vật liệu phản xạ PBR và ánh sáng chân thực.' },
      { title: 'Kiến Trúc Next.js 14 & React 18', desc: 'Xây dựng ứng dụng web hiện đại với khả năng kết xuất phía máy chủ (SSR) siêu tốc.' },
      { title: 'Kiểm Toán & Tối Ưu Hóa Core Web Vitals', desc: 'Đạt điểm số 98+ trên Google Lighthouse, đảm bảo thời gian tải trang dưới 1.2 giây.' },
      { title: 'Hạ Tầng Điện Toán Đám Mây & Edge CDN', desc: 'Phân phối tài nguyên toàn cầu với độ trễ thấp nhất và bảo mật tuyệt đối.' },
    ],
    technicalStandards: ['Tốc Độ 60 FPS Khóa Cứng Trên GPU', '100% Type-Safe Với TypeScript Chặt Chẽ', 'Mô Hình 3D Nén Dưới 5MB Bằng DRACO'],
  },
  {
    id: 'digital',
    number: '04',
    name: 'SẢN PHẨM SỐ (DIGITAL)',
    headline: 'GIẢI PHÁP THƯƠNG MẠI SỐ & NỀN TẢNG SAAS CAO CẤP',
    description: 'Hiện thực hóa các mô hình kinh doanh số phức tạp thành những nền tảng thương mại điện tử và sản phẩm SaaS dễ vận hành và sinh lời bền vững.',
    icon: <Globe size={22} color="#2457FF" />,
    disciplines: [
      { title: 'Thương Mại Điện Tử Headless Shopify', desc: 'Cửa hàng trực tuyến xa xỉ với trải nghiệm mua sắm nhanh chóng và tùy biến 100% giao diện.' },
      { title: 'Nền Tảng Quản Trị & Bảng Điều Khiển SaaS', desc: 'Trực quan hóa lượng dữ liệu khổng lồ thành các biểu đồ trực quan, dễ thao tác.' },
      { title: 'Tích Hợp Cổng Thanh Toán & Dịch Vụ Quốc Tế', desc: 'Hỗ trợ đa tiền tệ, tính thuế tự động và bảo mật giao dịch theo chuẩn PCI-DSS.' },
      { title: 'Tối Ưu Hóa Tỷ Lệ Chuyển Đổi (CRO)', desc: 'Thử nghiệm A/B và tối ưu hóa từng bước trong phễu mua hàng để tối đa hóa doanh thu.' },
    ],
    technicalStandards: ['Tích Hợp Shopify Storefront API GraphQL', 'Kiến Trúc Micro-frontend Module Hóa', 'Hỗ Trợ Thanh Toán 1-Click Apple Pay / Stripe'],
  },
];

export const CapabilitiesSection: React.FC = () => {
  const [activeGroup, setActiveGroup] = useState<CapabilityGroup>(capabilityGroups[0]);

  return (
    <section
      id="capabilities"
      style={{
        paddingTop: 'clamp(5.5rem, 11vh, 8.5rem)',
        paddingBottom: 'clamp(5.5rem, 11vh, 8.5rem)',
        backgroundColor: '#E8E8E3',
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
            marginBottom: 'clamp(3rem, 5vw, 4.5rem)',
            borderBottom: '1px solid rgba(20, 20, 22, 0.08)',
            paddingBottom: '2rem',
          }}
        >
          <div>
            <span className="section-tag">07 — BẢN ĐỒ NĂNG LỰC // 4 TRỤ CỘT CHUYÊN MÔN</span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.3rem, 5vw, 4.4rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.02,
                color: '#141416',
                textTransform: 'uppercase',
              }}
            >
              BẢN ĐỒ NĂNG LỰC
              <br />
              <span style={{ color: '#2457FF' }}>TOÀN DIỆN CỦA STUDIO.</span>
            </h2>
          </div>

          <div style={{ maxWidth: '440px' }}>
            <p style={{ color: '#444448', fontSize: '1rem', lineHeight: 1.6, fontWeight: 500, margin: 0 }}>
              Chúng tôi không chia nhỏ năng lực thành các nhóm rời rạc. 4 trụ cột chuyên môn phối hợp chặt chẽ trong từng dự án để đảm bảo chất lượng hoàn mỹ từ bản vẽ thiết kế đến mã nguồn thực thi.
            </p>
          </div>
        </div>

        {/* 4 Capability Groups Selector Tabs */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1rem',
            marginBottom: '2.5rem',
          }}
        >
          {capabilityGroups.map((group) => {
            const isSelected = activeGroup.id === group.id;
            return (
              <button
                key={group.id}
                onClick={() => {
                  sound.playClick();
                  setActiveGroup(group);
                }}
                className="interactive"
                data-cursor="NĂNG LỰC"
                style={{
                  padding: '1.5rem',
                  borderRadius: '18px',
                  backgroundColor: isSelected ? '#141416' : '#FFFFFF',
                  color: isSelected ? '#F3F3EF' : '#141416',
                  border: isSelected ? '1px solid #141416' : '1px solid rgba(20, 20, 22, 0.08)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.25rem',
                  boxShadow: isSelected ? '0 12px 30px rgba(0,0,0,0.1)' : '0 2px 8px rgba(0,0,0,0.02)',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                onMouseOver={(e) => {
                  if (!isSelected) {
                    (e.currentTarget as HTMLElement).style.borderColor = '#2457FF';
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                  }
                }}
                onMouseOut={(e) => {
                  if (!isSelected) {
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(20, 20, 22, 0.08)';
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                  }
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: isSelected ? '#2457FF' : '#888888',
                      fontWeight: 700,
                    }}
                  >
                    TRỤ CỘT // {group.number}
                  </span>
                  {group.icon}
                </div>

                <div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.25rem',
                      fontWeight: 800,
                      lineHeight: 1.2,
                      margin: 0,
                    }}
                  >
                    {group.name}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Capability Deep-Dive Viewport */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeGroup.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              padding: 'clamp(2rem, 4vw, 3.5rem)',
              border: '1px solid rgba(20, 20, 22, 0.08)',
              boxShadow: '0 20px 45px rgba(0,0,0,0.03)',
            }}
          >
            {/* Header of Active Domain */}
            <div
              style={{
                borderBottom: '1px solid rgba(20, 20, 22, 0.08)',
                paddingBottom: '1.75rem',
                marginBottom: '2rem',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: '#2457FF',
                  fontWeight: 700,
                }}
              >
                CHUYÊN MÔN SÂU // TRỤ CỘT {activeGroup.number} — {activeGroup.name}
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
                  fontWeight: 800,
                  color: '#141416',
                  marginTop: '6px',
                  marginBottom: '0.75rem',
                }}
              >
                {activeGroup.headline}
              </h3>
              <p style={{ color: '#555558', fontSize: '1rem', lineHeight: 1.6, maxWidth: '780px', margin: 0 }}>
                {activeGroup.description}
              </p>
            </div>

            {/* 4 Specific Disciplines Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '1.75rem',
                marginBottom: '2.5rem',
              }}
            >
              {activeGroup.disciplines.map((d, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '1.5rem',
                    backgroundColor: '#F3F3EF',
                    borderRadius: '16px',
                    border: '1px solid rgba(20, 20, 22, 0.06)',
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#2457FF', fontWeight: 700 }}>
                    0{idx + 1}
                  </span>
                  <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 700, margin: '0.4rem 0 0.5rem 0', color: '#141416' }}>
                    {d.title}
                  </h4>
                  <p style={{ color: '#666668', fontSize: '0.85rem', lineHeight: 1.5, margin: 0 }}>
                    {d.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Technical Standards Checklist */}
            <div
              style={{
                backgroundColor: '#141416',
                color: '#F3F3EF',
                borderRadius: '18px',
                padding: '1.5rem 2rem',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1.5rem',
              }}
            >
              <div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#AAAAAA', display: 'block', marginBottom: '2px' }}>
                  TIÊU CHUẨN KỸ THUẬT BẮT BUỘC:
                </span>
                <strong style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: '#FFFFFF' }}>
                  Cam Kết Chất Lượng Thực Thi Tại S.T.A.R.K
                </strong>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem' }}>
                {activeGroup.technicalStandards.map((std, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8125rem' }}>
                    <CheckCircle2 size={15} color="#2457FF" style={{ flexShrink: 0 }} />
                    <span style={{ color: '#E8E8E3', fontFamily: 'var(--font-mono)' }}>{std}</span>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};
