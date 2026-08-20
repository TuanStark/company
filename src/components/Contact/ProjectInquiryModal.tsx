import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle2 } from 'lucide-react';
import { sound } from '../../utils/sound';

interface ProjectInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectInquiryModal: React.FC<ProjectInquiryModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'THIẾT KẾ WEB & 3D WEBGL',
    budget: '300tr - 600tr',
    timeline: '2 - 3 Tháng',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playClick();
    setIsSubmitted(true);
  };

  const services = [
    'THIẾT KẾ WEB & 3D WEBGL',
    'LẬP TRÌNH SÁNG TẠO & GSAP',
    'E-COMMERCE THỜI TRANG XA XỈ',
    'SẢN PHẨM SỐ & GIAO DIỆN SAAS',
    'THỬ NGHIỆM LAB & NGUYÊN MẪU',
  ];

  const budgets = ['200tr - 400tr', '400tr - 800tr', '800tr - 1.5 Tỷ', 'Trên 1.5 Tỷ'];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(17, 17, 17, 0.85)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          zIndex: 9970,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 'clamp(1rem, 3vw, 2.5rem)',
          overflowY: 'auto',
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            sound.playClick();
            onClose();
          }
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{
            width: '100%',
            maxWidth: '740px',
            backgroundColor: '#171717',
            color: '#F3F3EF',
            borderRadius: '24px',
            border: '1px solid rgba(243, 243, 239, 0.15)',
            boxShadow: '0 30px 80px rgba(0, 0, 0, 0.5)',
            overflow: 'hidden',
            margin: 'auto',
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: '2rem 2.5rem',
              borderBottom: '1px solid rgba(243, 243, 239, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: '#2457FF',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                }}
              >
                PHIẾU KHỞI ĐỘNG DỰ ÁN
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.85rem',
                  fontWeight: 700,
                  marginTop: '4px',
                }}
              >
                Chia Sẻ Về Tầm Nhìn Của Bạn.
              </h2>
            </div>

            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: 'rgba(243, 243, 239, 0.1)',
                border: 'none',
                color: '#F3F3EF',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              className="interactive"
              data-cursor="ĐÓNG"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body */}
          <div style={{ padding: '2.5rem' }}>
            {isSubmitted ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', damping: 12 }}
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    backgroundColor: '#2457FF',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.5rem auto',
                  }}
                >
                  <CheckCircle2 size={36} />
                </motion.div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2rem',
                    fontWeight: 700,
                    marginBottom: '0.75rem',
                  }}
                >
                  Đã Tiếp Nhận Thông Tin.
                </h3>
                <p style={{ color: '#888888', maxWidth: '440px', margin: '0 auto 2rem auto', lineHeight: 1.6 }}>
                  Cảm ơn bạn đã liên hệ với S.T.A.R.K. Đội ngũ đối tác sáng tạo của chúng tôi sẽ đánh giá yêu cầu dự án và phản hồi trong vòng 24 giờ làm việc.
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    onClose();
                  }}
                  className="btn-primary interactive"
                >
                  QUAY LẠI TRANG CHỦ
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                
                {/* Name & Email */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
                  <div>
                    <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#888888', display: 'block', marginBottom: '8px' }}>
                      HỌ VÀ TÊN *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Nguyễn Thành Nam"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        backgroundColor: '#111111',
                        border: '1px solid rgba(243, 243, 239, 0.15)',
                        borderRadius: '10px',
                        color: '#F3F3EF',
                        fontFamily: 'inherit',
                        fontSize: '0.9375rem',
                        outline: 'none',
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#888888', display: 'block', marginBottom: '8px' }}>
                      EMAIL CÔNG VIỆC *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="nam@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        backgroundColor: '#111111',
                        border: '1px solid rgba(243, 243, 239, 0.15)',
                        borderRadius: '10px',
                        color: '#F3F3EF',
                        fontFamily: 'inherit',
                        fontSize: '0.9375rem',
                        outline: 'none',
                      }}
                    />
                  </div>
                </div>

                {/* Primary Scope */}
                <div>
                  <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#888888', display: 'block', marginBottom: '8px' }}>
                    LĨNH VỰC TRỌNG TÂM QUAN TÂM
                  </label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {services.map((srv) => (
                      <button
                        type="button"
                        key={srv}
                        onClick={() => {
                          sound.playHover();
                          setFormData({ ...formData, service: srv });
                        }}
                        style={{
                          padding: '8px 14px',
                          borderRadius: '100px',
                          border: formData.service === srv ? '1px solid #2457FF' : '1px solid rgba(243, 243, 239, 0.12)',
                          backgroundColor: formData.service === srv ? 'rgba(36, 87, 255, 0.15)' : 'transparent',
                          color: formData.service === srv ? '#2457FF' : '#AAAAAA',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.7rem',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        {srv}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Estimated Budget */}
                <div>
                  <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#888888', display: 'block', marginBottom: '8px' }}>
                    NGÂN SÁCH DỰ KIẾN ĐẦU TƯ
                  </label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {budgets.map((b) => (
                      <button
                        type="button"
                        key={b}
                        onClick={() => {
                          sound.playHover();
                          setFormData({ ...formData, budget: b });
                        }}
                        style={{
                          padding: '8px 16px',
                          borderRadius: '100px',
                          border: formData.budget === b ? '1px solid #2457FF' : '1px solid rgba(243, 243, 239, 0.12)',
                          backgroundColor: formData.budget === b ? '#2457FF' : 'transparent',
                          color: formData.budget === b ? '#FFFFFF' : '#AAAAAA',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.75rem',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Project Details */}
                <div>
                  <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#888888', display: 'block', marginBottom: '8px' }}>
                    MÔ TẢ MỤC TIÊU & PHẠM VI DỰ ÁN
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Mô tả ngắn gọn về những gì bạn muốn xây dựng, mốc thời gian mong muốn và tham vọng kỹ thuật hoặc thẩm mỹ đặc thù..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      backgroundColor: '#111111',
                      border: '1px solid rgba(243, 243, 239, 0.15)',
                      borderRadius: '10px',
                      color: '#F3F3EF',
                      fontFamily: 'inherit',
                      fontSize: '0.9375rem',
                      outline: 'none',
                      resize: 'vertical',
                    }}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary interactive"
                  data-cursor="GỬI YÊU CẦU"
                  style={{
                    backgroundColor: '#2457FF',
                    color: '#FFFFFF',
                    alignSelf: 'flex-start',
                    padding: '14px 32px',
                  }}
                >
                  <span>GỬI YÊU CẦU DỰ ÁN</span>
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
