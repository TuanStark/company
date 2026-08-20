import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sound } from '../../utils/sound';
import { Sparkles, Eye, Cpu, Zap, Target } from 'lucide-react';

interface Differentiator {
  number: string;
  title: string;
  shortDesc: string;
  detailedAnalysis: string;
  principles: string[];
  contrastAgainstMarket: { standard: string; stark: string };
  icon: React.ReactNode;
}

const differentiators: Differentiator[] = [
  {
    number: '01',
    title: 'ĐỘ CHUẨN XÁC TRONG THIẾT KẾ',
    shortDesc: 'Mọi khoảng trắng, tỷ lệ chữ và đường gióng đều tồn tại vì một mục đích rõ ràng.',
    detailedAnalysis: 'Chúng tôi không tạo ra những giao diện trang trí ngẫu hứng hay sao chép khuôn mẫu có sẵn. Mỗi hệ thống lưới, phân cấp kích thước font và nhịp điệu không gian âm đều được tính toán theo tỷ lệ thị giác nghiêm ngặt nhằm hướng dẫn ánh mắt người dùng tới các thông điệp trọng tâm.',
    principles: ['Hệ Thống Nghệ Thuật Chữ Có Phân Cấp Khắt Khe', 'Tỷ Lệ Lưới Khoa Học & Không Gian Âm Tinh Tế', 'Tối Ưu Hóa Nhận Thức Thị Giác'],
    contrastAgainstMarket: {
      standard: 'Sắp đặt hình ảnh và chữ tùy hứng, sử dụng giao diện dựng sẵn thiếu bản sắc.',
      stark: 'Kiến trúc thị giác độc bản được xây dựng riêng, biến website thành tác phẩm mang tầm biểu tượng.',
    },
    icon: <Target size={22} color="#2457FF" />,
  },
  {
    number: '02',
    title: 'TƯƠNG TÁC CÓ Ý NGHĨA',
    shortDesc: 'Biến tương tác trên màn hình thành những phản hồi xúc giác tự nhiên và mượt mà.',
    detailedAnalysis: 'Chúng tôi loại bỏ các hiệu ứng thừa thãi làm chậm quá trình tiếp nhận thông tin của người dùng. Thay vào đó, mỗi phản hồi con trỏ, chuyển động cuộn quán tính và chuyển cảnh mượt mà đều được biên đạo như một bài vũ đạo thị giác mang lại cảm xúc cao cấp.',
    principles: ['Vật Lý Động Lực Học Quán Tính Spring Physics', 'Phản Hồi Xúc Giác & Haptic Tinh Tế', 'Chuyển Cảnh Liền Mạch Không Khựng Hình'],
    contrastAgainstMarket: {
      standard: 'Hiệu ứng nhảy nhót hỗn loạn gây rối mắt và làm gián đoạn hành vi người dùng.',
      stark: 'Biên đạo chuyển động tinh tế, trực quan, hỗ trợ tối đa việc tiếp nhận thông tin.',
    },
    icon: <Eye size={22} color="#2457FF" />,
  },
  {
    number: '03',
    title: 'KỸ THUẬT LẬP TRÌNH THỰC THỤ',
    shortDesc: 'Mã nguồn tùy biến 100%, nói không với các plugin cồng kềnh hay nền tảng kéo thả giá rẻ.',
    detailedAnalysis: 'Mọi dòng mã từ shader GLSL, cấu trúc TypeScript đến component React đều được viết tay với tiêu chuẩn kỹ thuật phần mềm cao nhất. Chúng tôi làm chủ từng byte truyền tải trên mạng và tối ưu hóa từng luồng xử lý CPU/GPU.',
    principles: ['Kiến Trúc TypeScript Chặt Chẽ & An Toàn', 'Shader 3D WebGL Viết Tay Tùy Biến', 'Không Phụ Thuộc Vào Thư Viện Cồng Kềnh'],
    contrastAgainstMarket: {
      standard: 'Dùng WordPress kéo thả, chắp vá hàng chục plugin nặng nề dễ bị hack và chậm chạp.',
      stark: 'Kiến trúc Next.js / TypeScript hiện đại, mã nguồn sạch đạt chuẩn bảo mật doanh nghiệp.',
    },
    icon: <Cpu size={22} color="#2457FF" />,
  },
  {
    number: '04',
    title: 'HIỆU NĂNG TỐI THƯỢNG',
    shortDesc: 'Khóa cứng tốc độ 60 FPS mượt mà và thời gian tải trang ban đầu dưới 1.2 giây.',
    detailedAnalysis: 'Sự xa xỉ trên không gian số không thể tồn tại nếu website bị giật lag hay tải chậm. Chúng tôi tối ưu hóa từng khung hình kết xuất và tận dụng mạng phân phối biên (Edge CDN) để đảm bảo tốc độ phản hồi tức thì trên toàn cầu.',
    principles: ['Tối Ưu Hóa Khung Hình 16ms Chuẩn 60 FPS', 'Chỉ Số Google Core Web Vitals Đạt Điểm 98+', 'Nén Hình Học 3D & Texture Tối Đa'],
    contrastAgainstMarket: {
      standard: 'Trang web 3D giật lag, tốn pin điện thoại và mất hơn 5 giây để tải nội dung.',
      stark: 'Trải nghiệm 3D mượt như ứng dụng bản địa, tải trang tức thì dưới 1.2 giây.',
    },
    icon: <Zap size={22} color="#2457FF" />,
  },
  {
    number: '05',
    title: 'TỈ MỈ ĐẾN TỪNG CHI TIẾT',
    shortDesc: 'Không chấp nhận sự thỏa hiệp. Tinh chỉnh từng vi tương tác và chuyển động nhỏ nhất.',
    detailedAnalysis: 'Sự khác biệt giữa một website thông thường và một kiệt tác số nằm ở những chi tiết mà đối thủ thường bỏ qua: cách con trỏ chuột biến đổi khi rê qua từng nút bấm, âm thanh phản hồi khi bấm phím, hay độ cong của một góc bo.',
    principles: ['Kiểm Thử Đa Thiết Bị & Đa Mật Độ Điểm Ảnh', 'Âm Thanh & Tương Tác Haptic Phản Hồi Tinh Tế', 'Đồng Nhất Nhận Diện Thương Hiệu 100%'],
    contrastAgainstMarket: {
      standard: 'Thi công cẩu thả, bỏ qua lỗi hiển thị trên các màn hình đặc thù.',
      stark: 'Kiểm toán tỉ mỉ trên hàng chục thiết bị thực tế trước khi bàn giao phát hành.',
    },
    icon: <Sparkles size={22} color="#2457FF" />,
  },
];

export const WhyUs: React.FC = () => {
  const [activeDiff, setActiveDiff] = useState<Differentiator>(differentiators[0]);

  return (
    <section
      id="why-us"
      style={{
        paddingTop: 'clamp(5.5rem, 11vh, 8.5rem)',
        paddingBottom: 'clamp(5.5rem, 11vh, 8.5rem)',
        backgroundColor: '#111113',
        color: '#F3F3EF',
        position: 'relative',
        borderTop: '1px solid rgba(243, 243, 239, 0.08)',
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
            borderBottom: '1px solid rgba(243, 243, 239, 0.1)',
            paddingBottom: '2rem',
          }}
        >
          <div>
            <span className="section-tag" style={{ color: '#2457FF' }}>
              06 — SỰ KHÁC BIỆT S.T.A.R.K // TRIẾT LÝ THỰC THI
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.3rem, 5vw, 4.4rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.02,
                color: '#F3F3EF',
                textTransform: 'uppercase',
              }}
            >
              KHÔNG CHỈ ĐẸP MẮT.
              <br />
              <span style={{ color: '#2457FF' }}>ĐƯỢC TẠO RA VỚI MỤC TIÊU.</span>
            </h2>
          </div>

          <div style={{ maxWidth: '440px' }}>
            <p style={{ color: '#AAAAAE', fontSize: '1rem', lineHeight: 1.6, fontWeight: 500, margin: 0 }}>
              Chúng tôi không coi thiết kế là vật trang trí bề ngoài. Chúng tôi định nghĩa nó là công cụ giải quyết bài toán kinh doanh, tạo ra khoảng cách vượt trội so với các đối thủ trên thị trường.
            </p>
          </div>
        </div>

        {/* Interactive 5 Differentiators Explorer */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 'clamp(2rem, 4vw, 3.5rem)',
            alignItems: 'start',
          }}
        >
          {/* Left Column: 5 Differentiators List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {differentiators.map((diff) => {
              const isSelected = activeDiff.number === diff.number;
              return (
                <motion.div
                  key={diff.number}
                  onClick={() => {
                    sound.playClick();
                    setActiveDiff(diff);
                  }}
                  onMouseEnter={() => {
                    sound.playHover();
                    setActiveDiff(diff);
                  }}
                  className="interactive"
                  data-cursor="KHÁC BIỆT"
                  style={{
                    padding: '1.25rem 1.75rem',
                    borderRadius: '16px',
                    backgroundColor: isSelected ? '#1C1C20' : 'rgba(255, 255, 255, 0.03)',
                    color: '#F3F3EF',
                    border: isSelected ? '1px solid #2457FF' : '1px solid rgba(243, 243, 239, 0.08)',
                    cursor: 'pointer',
                    boxShadow: isSelected ? '0 10px 30px rgba(36, 87, 255, 0.15)' : 'none',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {diff.icon}
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.75rem',
                          color: '#2457FF',
                          fontWeight: 700,
                        }}
                      >
                        TIÊU CHUẨN // {diff.number}
                      </span>
                    </div>
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.25rem',
                      fontWeight: 800,
                      letterSpacing: '-0.01em',
                      lineHeight: 1.25,
                      marginBottom: '0.35rem',
                      color: isSelected ? '#FFFFFF' : '#E8E8E3',
                    }}
                  >
                    {diff.title}
                  </h3>

                  <p
                    style={{
                      fontSize: '0.85rem',
                      lineHeight: 1.5,
                      color: isSelected ? '#CCCCCC' : '#888888',
                      margin: 0,
                    }}
                  >
                    {diff.shortDesc}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Sticky Detailed Analysis Card */}
          <div
            style={{
              position: 'sticky',
              top: '100px',
              backgroundColor: '#18181C',
              borderRadius: '24px',
              padding: 'clamp(2rem, 3.5vw, 3rem)',
              border: '1px solid rgba(243, 243, 239, 0.12)',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.4)',
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDiff.number}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                {/* Header */}
                <div style={{ marginBottom: '1.25rem' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: '#2457FF',
                      fontWeight: 700,
                    }}
                  >
                    PHÂN TÍCH CHUYÊN SÂU // {activeDiff.number}
                  </span>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.75rem',
                      fontWeight: 800,
                      color: '#FFFFFF',
                      marginTop: '4px',
                    }}
                  >
                    {activeDiff.title}
                  </h3>
                </div>

                {/* Detailed Analysis Narrative */}
                <p style={{ color: '#CCCCCC', fontSize: '0.95rem', lineHeight: 1.65, marginBottom: '1.75rem' }}>
                  {activeDiff.detailedAnalysis}
                </p>

                {/* Core Principles */}
                <div style={{ marginBottom: '1.75rem' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      color: '#888888',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      display: 'block',
                      marginBottom: '0.75rem',
                    }}
                  >
                    NGUYÊN TẮC THỰC THI KHẮT KHE
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {activeDiff.principles.map((pr, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: '#F3F3EF' }}>
                        <span style={{ color: '#2457FF', fontWeight: 700 }}>✓</span>
                        <span>{pr}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contrast Against Market Standards */}
                <div
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    borderRadius: '16px',
                    padding: '1.25rem',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <div style={{ marginBottom: '0.75rem' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#888888', display: 'block' }}>
                      CÁCH LÀM ĐẠI TRÀ TRÊN THỊ TRƯỜNG:
                    </span>
                    <p style={{ color: '#AAAAAA', fontSize: '0.8125rem', margin: '2px 0 0 0', lineHeight: 1.45 }}>
                      {activeDiff.contrastAgainstMarket.standard}
                    </p>
                  </div>

                  <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '0.75rem' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#2457FF', fontWeight: 700, display: 'block' }}>
                      CHUẨN MỰC CHẾ TÁC TẠI S.T.A.R.K:
                    </span>
                    <p style={{ color: '#FFFFFF', fontSize: '0.85rem', fontWeight: 600, margin: '2px 0 0 0', lineHeight: 1.45 }}>
                      {activeDiff.contrastAgainstMarket.stark}
                    </p>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
};
