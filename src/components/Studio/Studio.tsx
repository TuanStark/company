import React, { useRef } from 'react';
import { useInView } from 'framer-motion';

const values = [
  {
    title: 'THIẾT KẾ CÓ MỤC ĐÍCH',
    desc: 'Mọi quyết định thiết kế phải trả lời được câu hỏi "Tại sao?". Không pixel nào được phép tồn tại mà thiếu lý do.',
    number: '01',
  },
  {
    title: 'CHẤT LƯỢNG LÀ TIÊU CHUẨN',
    desc: 'Chúng tôi không phân biệt dự án lớn hay nhỏ — mỗi sản phẩm đều được chăm chút với cùng một mức kỹ lưỡng.',
    number: '02',
  },
  {
    title: 'CÔNG NGHỆ PHỤC VỤ CON NGƯỜI',
    desc: 'Công nghệ không phải để khoe — mà để tạo ra trải nghiệm mượt mà, nhanh chóng và dễ sử dụng cho người dùng cuối.',
    number: '03',
  },
  {
    title: 'MINH BẠCH TUYỆT ĐỐI',
    desc: 'Từ quy trình, timeline đến budget — mọi thứ được truyền đạt rõ ràng. Không phí ẩn, không lời hứa suông.',
    number: '04',
  },
  {
    title: 'KHÔNG BAO GIỜ DỪNG HỌC',
    desc: 'Ngành công nghệ thay đổi hàng tuần. Đội ngũ chúng tôi dành 20% thời gian để nghiên cứu, thử nghiệm và nâng cao kỹ năng.',
    number: '05',
  },
];

export const Studio: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.15 });

  return (
    <section
      id="studio"
      ref={sectionRef}
      style={{
        paddingTop: 'var(--section-py)',
        paddingBottom: 'var(--section-py)',
        backgroundColor: 'var(--color-dark)',
        color: '#F4F3EF',
        borderTop: '1px solid var(--color-border-dark)',
        position: 'relative',
      }}
    >
      <div className="stark-container">
        {/* Heading — Stroke → Fill transition (unique to this section) */}
        <div style={{ marginBottom: 'clamp(3rem, 6vw, 5rem)' }}>
          <style>{`
            .studio-heading-stroke {
              -webkit-text-stroke: ${isInView ? '0px' : '1.5px'} #F4F3EF;
              -webkit-text-fill-color: ${isInView ? '#F4F3EF' : 'transparent'};
              transition: -webkit-text-stroke 0.8s ease 0.2s, -webkit-text-fill-color 0.8s ease 0.2s;
            }
          `}</style>
          <h2
            className="studio-heading-stroke"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.2rem, 5vw, 4.5rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              textTransform: 'uppercase',
              opacity: isInView ? 1 : 0,
              transform: isInView ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            TRIẾT LÝ
            <br />
            <span style={{ color: 'var(--color-accent)' }}>CỦA STUDIO.</span>
          </h2>
        </div>

        {/* Values — Full-width stacked rows with curtain reveal (unique to this section) */}
        <div>
          {values.map((value, idx) => (
            <div
              key={value.number}
              style={{
                borderTop: idx === 0 ? '1px solid rgba(244, 243, 239, 0.08)' : 'none',
                borderBottom: '1px solid rgba(244, 243, 239, 0.08)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Curtain wipe overlay — accent bar slides right to reveal */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: 'var(--color-accent)',
                  transformOrigin: 'right',
                  transform: isInView ? 'scaleX(0)' : 'scaleX(1)',
                  transition: `transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${0.15 + idx * 0.1}s`,
                  zIndex: 2,
                }}
              />

              {/* Content row */}
              <div
                className="interactive"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'auto 1fr auto',
                  alignItems: 'center',
                  gap: 'clamp(1.25rem, 3vw, 2.5rem)',
                  padding: 'clamp(1.25rem, 2.5vw, 1.75rem) 0',
                  opacity: isInView ? 1 : 0,
                  transition: `opacity 0.5s ease ${0.3 + idx * 0.1}s`,
                  cursor: 'default',
                }}
                onMouseOver={(e) => {
                  const title = e.currentTarget.querySelector('.studio-val-title') as HTMLElement;
                  const desc = e.currentTarget.querySelector('.studio-val-desc') as HTMLElement;
                  if (title) title.style.transform = 'translateX(-4px)';
                  if (desc) desc.style.transform = 'translateX(4px)';
                }}
                onMouseOut={(e) => {
                  const title = e.currentTarget.querySelector('.studio-val-title') as HTMLElement;
                  const desc = e.currentTarget.querySelector('.studio-val-desc') as HTMLElement;
                  if (title) title.style.transform = 'translateX(0)';
                  if (desc) desc.style.transform = 'translateX(0)';
                }}
              >
                {/* Number */}
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    color: '#64748B',
                    fontWeight: 600,
                    minWidth: '28px',
                  }}
                >
                  {value.number}
                </span>

                {/* Title + Description — parallax depth on hover */}
                <div>
                  <h3
                    className="studio-val-title"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
                      fontWeight: 700,
                      letterSpacing: '-0.02em',
                      color: '#F4F3EF',
                      marginBottom: '0.35rem',
                      transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), color 0.3s ease',
                    }}
                  >
                    {value.title}
                  </h3>
                  <p
                    className="studio-val-desc"
                    style={{
                      fontSize: '0.85rem',
                      color: '#94A3B8',
                      lineHeight: 1.55,
                      margin: 0,
                      maxWidth: '600px',
                      transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    {value.desc}
                  </p>
                </div>

                {/* Accent dot */}
                <div
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-accent)',
                    opacity: 0.5,
                    flexShrink: 0,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
