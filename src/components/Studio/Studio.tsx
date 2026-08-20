import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clients } from './Clients';
import { sound } from '../../utils/sound';

export const Studio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'about' | 'philosophy' | 'approach' | 'people'>('about');

  return (
    <section
      id="studio"
      style={{
        paddingTop: 'clamp(5.5rem, 11vh, 8.5rem)',
        paddingBottom: 'clamp(5.5rem, 11vh, 8.5rem)',
        backgroundColor: '#F3F3EF',
        position: 'relative',
        borderTop: '1px solid rgba(20, 20, 22, 0.08)',
      }}
    >
      <div className="stark-container">
        
        {/* Section Header */}
        <div style={{ marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>
          <span className="section-tag">10 — STUDIO // BẢN SẮC & TRIẾT LÝ SÁNG TẠO</span>
          
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '2.5rem',
              alignItems: 'start',
              marginTop: '1rem',
            }}
          >
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.3rem, 5vw, 4.4rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.04,
                color: '#141416',
                textTransform: 'uppercase',
              }}
            >
              THIẾT KẾ CÓ CHỦ ĐÍCH.
              <br />
              CÔNG NGHỆ CÓ
              <br />
              <span style={{ color: '#2457FF' }}>MỤC TIÊU RÕ RÀNG.</span>
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <p
                style={{
                  fontSize: 'clamp(1.05rem, 1.5vw, 1.25rem)',
                  color: '#2A2A2E',
                  lineHeight: 1.55,
                  fontWeight: 500,
                }}
              >
                S.T.A.R.K là studio thiết kế số và phát triển sáng tạo độc lập, chuyên kiến tạo những trải nghiệm số mang tính biểu tượng nơi chiến lược, mỹ học thị giác và kỹ thuật công nghệ hòa làm một.
              </p>
              <p style={{ color: '#555558', fontSize: '0.9375rem', lineHeight: 1.65 }}>
                Chúng tôi tin rằng những trải nghiệm số mạnh mẽ nhất chỉ xuất hiện khi mọi quyết định thiết kế đều dựa trên lý do xác đáng và quá trình thực thi kỹ thuật gắn liền với mục tiêu thương mại rõ ràng.
              </p>

              {/* Studio Key Attributes */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1rem',
                  paddingTop: '1.25rem',
                  borderTop: '1px solid rgba(20, 20, 22, 0.08)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                }}
              >
                <div>
                  <span style={{ color: '#888888', display: 'block', fontSize: '0.65rem' }}>MÔ HÌNH VẬN HÀNH</span>
                  <strong>ATELIER ĐỘC LẬP</strong>
                </div>
                <div>
                  <span style={{ color: '#888888', display: 'block', fontSize: '0.65rem' }}>QUY MÔ PHỤC VỤ</span>
                  <strong>ĐỐI TÁC TOÀN CẦU</strong>
                </div>
                <div>
                  <span style={{ color: '#888888', display: 'block', fontSize: '0.65rem' }}>TRỌNG TÂM DỰ ÁN</span>
                  <strong>TRẢI NGHIỆM SỐ BIỂU TƯỢNG</strong>
                </div>
                <div>
                  <span style={{ color: '#888888', display: 'block', fontSize: '0.65rem' }}>TIÊU CHUẨN KỸ THUẬT</span>
                  <strong>60 FPS TĂNG TỐC PHẦN CỨNG</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Studio Section Tabs: ABOUT / PHILOSOPHY / APPROACH / PEOPLE */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            marginBottom: '2rem',
            borderBottom: '1px solid rgba(20, 20, 22, 0.08)',
            paddingBottom: '1rem',
          }}
        >
          {[
            { id: 'about', label: 'VỀ ATELIER S.T.A.R.K' },
            { id: 'philosophy', label: 'TRIẾT LÝ CỐT LÕI' },
            { id: 'approach', label: 'PHƯƠNG PHÁP TIẾP CẬN' },
            { id: 'people', label: 'ĐỘI NGŨ CHUYÊN GIA' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                sound.playClick();
                setActiveTab(tab.id as 'about' | 'philosophy' | 'approach' | 'people');
              }}
              className="interactive"
              data-cursor="GÓC NHÌN"
              style={{
                padding: '8px 18px',
                borderRadius: '100px',
                fontFamily: 'var(--font-body)',
                fontSize: '0.8125rem',
                fontWeight: 600,
                cursor: 'pointer',
                border: activeTab === tab.id ? '1px solid #141416' : '1px solid rgba(20, 20, 22, 0.1)',
                backgroundColor: activeTab === tab.id ? '#141416' : 'transparent',
                color: activeTab === tab.id ? '#F3F3EF' : '#555558',
                transition: 'all 0.2s ease',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: About Content */}
        {activeTab === 'about' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.75rem',
            }}
          >
            {[
              {
                num: '01',
                title: 'MÔ HÌNH HỢP TÁC TUYỂN CHỌN',
                desc: 'Chúng tôi chủ động giới hạn số lượng dự án tiếp nhận trong năm để đảm bảo mỗi khách hàng đều nhận được sự chăm sóc trực tiếp từ các giám đốc sáng tạo và kỹ sư trưởng.',
              },
              {
                num: '02',
                title: 'HỢP NHẤT LIÊN NGÀNH KHÔNG RÀO CẢN',
                desc: 'Chuyên gia chiến lược của chúng tôi biết viết code, và kỹ sư lập trình hiểu sâu sắc về nghệ thuật chữ. Không có tầng lớp quan liêu ngăn cách giữa bản vẽ và sản phẩm thực.',
              },
              {
                num: '03',
                title: 'CHUẨN MỰC THỰC THI QUỐC TẾ',
                desc: 'Mọi sản phẩm bàn giao đều được kiểm tra đối sánh với các tiêu chuẩn thiết kế và hiệu năng quốc tế khắt khe nhất, giúp khách hàng vượt lên trên các đối thủ toàn cầu.',
              },
            ].map((item) => (
              <div
                key={item.num}
                style={{
                  padding: '2.25rem',
                  backgroundColor: '#FFFFFF',
                  borderRadius: '20px',
                  border: '1px solid rgba(20, 20, 22, 0.08)',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#2457FF', fontWeight: 700 }}>
                  {item.num}
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 800, margin: '0.75rem 0' }}>
                  {item.title}
                </h3>
                <p style={{ color: '#555558', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </motion.div>
        )}

        {/* Tab 2: Philosophy Content */}
        {activeTab === 'philosophy' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.75rem',
            }}
          >
            {[
              {
                num: '01',
                title: 'HÌNH THỨC PHỤC VỤ CÔNG NĂNG',
                desc: 'Mọi tỷ lệ phân cấp chữ, khoảng trắng và đường phân cách đều tồn tại vì một lý do nhận thức cụ thể. Chúng tôi loại bỏ hoàn toàn các chi tiết trang trí thừa thãi vô nghĩa.',
              },
              {
                num: '02',
                title: 'XEM MÃ NGUỒN LÀ CHẤT LIỆU CHẾ TÁC',
                desc: 'Chúng tôi coi code như một chất liệu điêu khắc—uốn nắn từng shader ánh sáng, đường cong lò xo và cấu trúc DOM với sự tỉ mỉ của những người thợ thủ công lành nghề.',
              },
              {
                num: '03',
                title: 'SỰ TRƯỜNG TỒN QUAN TRỌNG HƠN TRÀO LƯU',
                desc: 'Chúng tôi ưu tiên các bố cục biên tập tinh tế, độ tương phản sắc sảo và tỷ lệ kiến trúc bền vững thay vì chạy theo những trào lưu hình ảnh nhất thời nhanh chóng lỗi thời.',
              },
            ].map((item) => (
              <div
                key={item.num}
                style={{
                  padding: '2.25rem',
                  backgroundColor: '#FFFFFF',
                  borderRadius: '20px',
                  border: '1px solid rgba(20, 20, 22, 0.08)',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#2457FF', fontWeight: 700 }}>
                  {item.num}
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 800, margin: '0.75rem 0' }}>
                  {item.title}
                </h3>
                <p style={{ color: '#555558', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </motion.div>
        )}

        {/* Tab 3: Approach Content */}
        {activeTab === 'approach' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {[
              {
                title: 'ƯU TIÊN KIẾN TRÚC THÔNG TIN',
                desc: 'Chúng tôi xây dựng mạch kể chuyện và làm rõ phễu thương mại trước khi bắt tay vào thiết kế thị giác hoặc chuyển động.',
              },
              {
                title: 'NGUYÊN MẪU TƯƠNG TÁC SỐNG',
                desc: 'Chúng tôi dựng các nguyên mẫu trực tiếp trên trình duyệt sớm để kiểm thử cảm giác xúc giác, vật lý lò xo trên thiết bị thực tế.',
              },
              {
                title: 'KIỂM TOÁN HIỆU NĂNG LIÊN TỤC',
                desc: 'Hệ thống tự động kiểm tra hiệu năng chạy theo từng lần commit mã nguồn để đảm bảo chuẩn 60 FPS và Google Lighthouse 99+.',
              },
              {
                title: 'SỞ HỮU TOÀN BỘ TÀI NGUYÊN',
                desc: 'Khách hàng nhận 100% mã nguồn sạch chuẩn doanh nghiệp, tài liệu thiết kế và hướng dẫn bàn giao chi tiết sau khi ra mắt.',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                style={{
                  padding: '1.75rem',
                  backgroundColor: '#FFFFFF',
                  borderRadius: '18px',
                  border: '1px solid rgba(20, 20, 22, 0.08)',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#2457FF', fontWeight: 700 }}>
                  0{idx + 1}
                </span>
                <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 800, margin: '0.5rem 0' }}>
                  {item.title}
                </h4>
                <p style={{ color: '#666668', fontSize: '0.85rem', lineHeight: 1.5, margin: 0 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </motion.div>
        )}

        {/* Tab 4: People / Collective Content */}
        {activeTab === 'people' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {[
              {
                role: 'CHỈ ĐẠO NGHỆ THUẬT & SÁNG TẠO',
                focus: 'Nhận Diện Thị Giác, Hệ Thống Typography & Mỹ Học Không Gian',
                manifesto: 'Kiến tạo những vũ trụ hình ảnh độc bản, nơi mỗi chi tiết đều khẳng định quyền lực của thương hiệu.',
              },
              {
                role: 'THIẾT KẾ TRẢI NGHIỆM & CHUYỂN ĐỘNG',
                focus: 'Kiến Trúc Tương Tác, Phản Hồi Xúc Giác & Nhịp Điệu Dẫn Dắt',
                manifesto: 'Biến giao diện số thành một môi trường sống động, linh hoạt và phản hồi tự nhiên theo từng cử chỉ.',
              },
              {
                role: 'CÔNG NGHỆ SÁNG TẠO & 3D WEBGL',
                focus: 'Three.js, Shader GLSL Tùy Chỉnh & Vật Lý Không Gian 3D',
                manifesto: 'Khai thác tối đa năng lực kết xuất đồ họa của GPU ngay trên trình duyệt web.',
              },
              {
                role: 'KỸ THUẬT FRONTEND & HỆ THỐNG',
                focus: 'TypeScript, Kiến Trúc Next.js, API & Tối Ưu Hóa Core Web Vitals',
                manifesto: 'Xây dựng phần mềm an toàn kiểu dữ liệu, bền vững, không độ trễ và tải trang tức thì.',
              },
            ].map((col, idx) => (
              <div
                key={idx}
                style={{
                  padding: '2rem',
                  backgroundColor: '#FFFFFF',
                  borderRadius: '18px',
                  border: '1px solid rgba(20, 20, 22, 0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.25rem',
                }}
              >
                <div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#2457FF', fontWeight: 700 }}>
                    CHUYÊN MÔN // 0{idx + 1}
                  </span>
                  <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 800, margin: '0.4rem 0 0.75rem 0' }}>
                    {col.role}
                  </h4>
                  <p style={{ color: '#222226', fontSize: '0.85rem', fontWeight: 600, lineHeight: 1.4, marginBottom: '0.75rem' }}>
                    {col.focus}
                  </p>
                  <p style={{ color: '#666668', fontSize: '0.825rem', lineHeight: 1.5, margin: 0 }}>
                    {col.manifesto}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Selected Clients Credibility */}
        <Clients />

      </div>
    </section>
  );
};
