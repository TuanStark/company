import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { sound } from '../../utils/sound';

const faqData = [
  {
    q: 'S.T.A.R.K có nhận dự án nhỏ hoặc landing page không?',
    a: 'Có. Chúng tôi nhận dự án ở mọi quy mô, từ landing page cho chiến dịch đến hệ thống website phức tạp. Mỗi dự án đều được tiếp cận với cùng mức độ chỉn chu về thiết kế và kỹ thuật.',
  },
  {
    q: 'Chi phí cho một dự án website trung bình là bao nhiêu?',
    a: 'Chi phí phụ thuộc vào quy mô, số lượng trang, tính năng và mức độ tùy biến. Chúng tôi sẽ trao đổi chi tiết về yêu cầu của bạn trước khi đưa ra báo giá cụ thể. Liên hệ để nhận tư vấn miễn phí.',
  },
  {
    q: 'Thời gian hoàn thành một dự án mất bao lâu?',
    a: 'Tùy vào quy mô: Landing page từ 1-2 tuần, website doanh nghiệp từ 4-8 tuần, digital product phức tạp từ 2-4 tháng. Chúng tôi luôn thống nhất timeline cụ thể trước khi bắt đầu.',
  },
  {
    q: 'Các dự án trên website có phải là dự án thực của khách hàng không?',
    a: 'Phần lớn các dự án trưng bày hiện tại là concept project — được thiết kế và phát triển đầy đủ để trình diễn năng lực studio. Mỗi concept project đều được đánh dấu rõ ràng.',
  },
  {
    q: 'S.T.A.R.K có cung cấp dịch vụ bảo trì sau khi bàn giao không?',
    a: 'Có. Chúng tôi cung cấp gói bảo trì và hỗ trợ kỹ thuật sau khi bàn giao, bao gồm sửa lỗi, cập nhật nội dung và tối ưu hiệu năng theo thỏa thuận.',
  },
  {
    q: 'Quy trình làm việc với S.T.A.R.K như thế nào?',
    a: 'Quy trình 6 bước: Tìm hiểu & Phân tích → Chiến lược & Kiến trúc → Thiết kế → Phát triển → Kiểm thử & Tối ưu → Bàn giao & Hỗ trợ. Khách hàng luôn nắm rõ tiến độ ở từng giai đoạn.',
  },
  {
    q: 'S.T.A.R.K sử dụng công nghệ gì?',
    a: 'Chúng tôi sử dụng React, Next.js, TypeScript cho frontend; Three.js và GLSL shaders cho 3D/WebGL; GSAP và Framer Motion cho animation; và các nền tảng headless CMS, Shopify cho e-commerce.',
  },
  {
    q: 'Tôi có sở hữu toàn bộ source code sau khi bàn giao không?',
    a: 'Có. Khách hàng sở hữu 100% mã nguồn, tài liệu thiết kế và tất cả tài nguyên liên quan sau khi thanh toán đầy đủ.',
  },
  {
    q: 'Làm thế nào để bắt đầu một dự án với S.T.A.R.K?',
    a: 'Bấm nút "BẮT ĐẦU DỰ ÁN" trên website hoặc gửi email mô tả ngắn về dự án của bạn. Chúng tôi sẽ sắp xếp một buổi trao đổi miễn phí để tìm hiểu nhu cầu và đưa ra đề xuất phù hợp.',
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    sound.playClick();
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      style={{
        paddingTop: 'var(--section-py)',
        paddingBottom: 'var(--section-py)',
        backgroundColor: 'var(--color-bg)',
        borderTop: '1px solid var(--color-border)',
      }}
    >
      <div className="stark-container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 'clamp(2.5rem, 5vw, 4.5rem)',
            alignItems: 'start',
          }}
        >
          {/* Left: Heading */}
          <div style={{ position: 'sticky', top: '100px' }}>
            <span className="section-tag">11 — CÂU HỎI</span>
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
              }}
            >
              NHỮNG CÂU HỎI
              <br />
              <span style={{ color: 'var(--color-accent)' }}>THƯỜNG GẶP.</span>
            </h2>
          </div>

          {/* Right: Accordion */}
          <div>
            {faqData.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  style={{
                    borderBottom: '1px solid var(--color-border)',
                  }}
                >
                  <button
                    onClick={() => toggleFAQ(idx)}
                    className="interactive"
                    style={{
                      width: '100%',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: 'clamp(1.25rem, 2vw, 1.5rem) 0',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 'clamp(0.9rem, 1.2vw, 1.05rem)',
                        fontWeight: 600,
                        color: isOpen ? 'var(--color-accent)' : 'var(--color-text-main)',
                        transition: 'color 0.3s ease',
                        lineHeight: 1.4,
                      }}
                    >
                      {item.q}
                    </span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ flexShrink: 0 }}
                    >
                      <ChevronDown
                        size={18}
                        color={isOpen ? 'var(--color-accent)' : 'var(--color-text-subtle)'}
                      />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        style={{ overflow: 'hidden' }}
                      >
                        <p
                          style={{
                            fontSize: '0.9rem',
                            color: 'var(--color-text-muted)',
                            lineHeight: 1.65,
                            paddingBottom: '1.5rem',
                            maxWidth: '600px',
                          }}
                        >
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
