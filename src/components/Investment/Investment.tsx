import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, ArrowUpRight, Clock, ShieldCheck, Zap, KeyRound, Headphones } from 'lucide-react';
import { sound } from '../../utils/sound';

interface PricingTier {
  id: string;
  number: string;
  name: string;
  badge: string;
  isPopular?: boolean;
  price: string;
  priceUnit: string;
  timeframe: string;
  features: string[];
  ctaText: string;
}

const pricingTiers: PricingTier[] = [
  {
    id: 'landing-page',
    number: '01',
    name: 'LANDING PAGE',
    badge: 'BÁN HÀNG & ADS',
    price: '1.888.000',
    priceUnit: 'đ',
    timeframe: '3 — 5 ngày',
    features: [
      '01 Trang bán hàng chuẩn tối ưu chuyển đổi',
      'Hiển thị mượt mà trên điện thoại & máy tính',
      'Nút gọi nhanh, Chat Zalo & Form nhận khách',
      'Bàn giao mã nguồn & Hướng dẫn sử dụng',
    ],
    ctaText: 'Đăng Ký Gói Này',
  },
  {
    id: 'business',
    number: '02',
    name: 'WEB DOANH NGHIỆP',
    badge: 'PHỔ BIẾN NHẤT ⭐',
    isPopular: true,
    price: '5.000.000',
    priceUnit: 'đ',
    timeframe: '7 — 15 ngày',
    features: [
      'Đa trang: Giới thiệu công ty, Dịch vụ & Dự án',
      'Hệ thống tự đăng bài viết & hình ảnh dễ dàng',
      'Chuẩn SEO lên top Google & Tải trang siêu tốc',
      'Tích hợp Google Maps, Form báo giá, Chat Zalo',
      'Bảo hành kỹ thuật 5 năm & sở hữu 100% mã nguồn',
    ],
    ctaText: 'Đăng Ký Gói Này',
  },
  {
    id: 'ecommerce',
    number: '03',
    name: 'WEB BÁN HÀNG',
    badge: 'E-COMMERCE',
    price: '10.000.000',
    priceUnit: 'đ',
    timeframe: '15 — 25 ngày',
    features: [
      'Giỏ hàng & Đặt hàng tự động 24/7',
      'Thanh toán online (Quét mã QR tự động, VNPay, Momo)',
      'Quản lý sản phẩm, tồn kho & mã giảm giá',
      'Tự động gửi thông báo đơn hàng qua Email / Zalo',
    ],
    ctaText: 'Đăng Ký Gói Này',
  },
  {
    id: 'custom-app',
    number: '04',
    name: 'WEB APP THEO YÊU CẦU',
    badge: 'CUSTOM',
    price: 'BÁO GIÁ RIÊNG',
    priceUnit: '',
    timeframe: 'Theo thỏa thuận',
    features: [
      'Lập trình tính năng theo nghiệp vụ riêng',
      'Hệ thống quản lý, tài khoản & phân quyền',
      'Kết nối với phần mềm & dữ liệu sẵn có của bạn',
      'Bảo hành trọn đời & hỗ trợ nâng cấp liên tục',
    ],
    ctaText: 'Nhận Báo Giá',
  },
];

const guarantees = [
  { icon: <ShieldCheck size={16} color="var(--color-accent)" />, title: 'Bảo hành 5 năm & trọn đời' },
  { icon: <Zap size={16} color="var(--color-accent)" />, title: 'Tốc độ siêu tốc (Lighthouse 95+)' },
  { icon: <KeyRound size={16} color="var(--color-accent)" />, title: 'Sở hữu 100% mã nguồn' },
  { icon: <Headphones size={16} color="var(--color-accent)" />, title: 'Hỗ trợ kỹ thuật 24/7' },
];

export const Investment: React.FC = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { amount: 0.3 });
  const isGridInView = useInView(gridRef, { amount: 0.1 });

  const handleSelectTier = (_tier: PricingTier) => {
    sound.playClick();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="investment"
      style={{
        paddingTop: 'var(--section-py)',
        paddingBottom: 'var(--section-py)',
        backgroundColor: 'var(--color-bg)',
        borderTop: '1px solid var(--color-border)',
        position: 'relative',
      }}
    >
      <div className="stark-container">
        
        {/* Section Header — Clip reveal */}
        <div
          ref={headerRef}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '2rem',
            marginBottom: 'clamp(2.5rem, 5vw, 4rem)',
            borderBottom: '1px solid var(--color-border)',
            paddingBottom: '2rem',
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.2rem, 4.5vw, 4rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
                color: 'var(--color-text-main)',
                textTransform: 'uppercase',
                clipPath: isHeaderInView ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
                transition: 'clip-path 1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s',
              }}
            >
              MỨC ĐẦU TƯ DỊCH VỤ.
              <br />
              <span style={{ color: 'var(--color-accent)' }}>MINH BẠCH & TOÀN DIỆN.</span>
            </h2>
          </div>

          <div style={{ maxWidth: '440px' }}>
            <p
              style={{
                color: 'var(--color-text-muted)',
                fontSize: '0.95rem',
                lineHeight: 1.65,
                fontWeight: 500,
                margin: 0,
              }}
            >
              Minh bạch chi phí, cam kết không phát sinh, bàn giao nhanh từ 3-5 ngày. Bảo hành kỹ thuật 5 năm & trọn đời đối với lỗi phát sinh.
            </p>
          </div>
        </div>

        {/* 4-Column Pricing Cards Grid — 3D perspective entrance */}
        <div
          ref={gridRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem',
            alignItems: 'stretch',
            marginBottom: '2rem',
          }}
        >
          {pricingTiers.map((tier, idx) => {
            const isPopular = tier.isPopular;
            return (
              <motion.div
                key={tier.id}
                style={{
                  backgroundColor: isPopular ? '#FFFFFF' : 'var(--color-card)',
                  borderRadius: '12px',
                  padding: '1.75rem 1.4rem',
                  border: isPopular ? '2px solid var(--color-accent)' : '1px solid var(--color-border)',
                  boxShadow: isPopular
                    ? '0 16px 36px rgba(49, 92, 255, 0.12)'
                    : '0 4px 16px rgba(0, 0, 0, 0.02)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  opacity: isGridInView ? 1 : 0,
                  transform: isGridInView
                    ? 'translateX(0) rotate(0deg) translateY(0)'
                    : `translateX(${(idx - 1.5) * -60}px) rotate(${(idx - 1.5) * -3}deg) translateY(20px)`,
                  transition: `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${0.15 + idx * 0.1}s, transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.15 + idx * 0.1}s, box-shadow 0.3s ease, border-color 0.3s ease`,
                }}
                whileHover={{
                  translateY: -4,
                  boxShadow: isPopular
                    ? '0 20px 45px rgba(49, 92, 255, 0.18)'
                    : '0 10px 25px rgba(0, 0, 0, 0.06)',
                }}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '-12px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      backgroundColor: 'var(--color-accent)',
                      color: '#FFFFFF',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.625rem',
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      padding: '3px 12px',
                      borderRadius: '100px',
                      boxShadow: '0 4px 10px rgba(49, 92, 255, 0.35)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <span>PHỔ BIẾN NHẤT</span>
                  </div>
                )}

                <div>
                  {/* Card Header: Number & Badge */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        color: 'var(--color-accent)',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                      }}
                    >
                      {tier.number}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.625rem',
                        fontWeight: 600,
                        color: isPopular ? 'var(--color-accent)' : 'var(--color-text-muted)',
                        backgroundColor: isPopular ? 'rgba(49, 92, 255, 0.08)' : 'var(--color-bg)',
                        padding: '2px 8px',
                        borderRadius: '100px',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {tier.badge}
                    </span>
                  </div>

                  {/* Tier Title */}
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.2rem',
                      fontWeight: 700,
                      letterSpacing: '-0.01em',
                      color: 'var(--color-text-main)',
                      margin: '0 0 1rem 0',
                    }}
                  >
                    {tier.name}
                  </h3>

                  {/* Price Box */}
                  <div
                    style={{
                      padding: '0.85rem 1rem',
                      backgroundColor: isPopular ? 'rgba(49, 92, 255, 0.05)' : 'var(--color-bg)',
                      borderRadius: '14px',
                      marginBottom: '1.25rem',
                      border: '1px solid var(--color-border)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '3px' }}>
                      {tier.price === 'BÁO GIÁ RIÊNG' ? (
                        <span
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '1.35rem',
                            fontWeight: 700,
                            color: 'var(--color-accent)',
                            lineHeight: 1.1,
                          }}
                        >
                          BÁO GIÁ RIÊNG
                        </span>
                      ) : (
                        <>
                          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>từ</span>
                          <span
                            style={{
                              fontFamily: 'var(--font-display)',
                              fontSize: '1.75rem',
                              fontWeight: 700,
                              color: isPopular ? 'var(--color-accent)' : 'var(--color-text-main)',
                              lineHeight: 1,
                            }}
                          >
                            {tier.price}
                          </span>
                          <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', fontWeight: 700 }}>đ</span>
                        </>
                      )}
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.675rem',
                        color: 'var(--color-text-muted)',
                        marginTop: '4px',
                      }}
                    >
                      <Clock size={11} color="var(--color-accent)" />
                      <span>Bàn giao: <strong>{tier.timeframe}</strong></span>
                    </div>
                  </div>

                  {/* Features List (Rút gọn, trực quan, khách nhìn là hiểu) */}
                  <div
                    style={{
                      borderTop: '1px solid var(--color-border)',
                      paddingTop: '1rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '9px',
                      marginBottom: '1.5rem',
                    }}
                  >
                    {tier.features.map((feature, fIdx) => (
                      <div
                        key={fIdx}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '7px',
                          fontSize: '0.8125rem',
                          lineHeight: 1.4,
                          color: 'var(--color-text-main)',
                        }}
                      >
                        <div
                          style={{
                            width: '14px',
                            height: '14px',
                            borderRadius: '50%',
                            backgroundColor: isPopular ? 'var(--color-accent)' : 'rgba(49, 92, 255, 0.12)',
                            color: isPopular ? '#FFFFFF' : 'var(--color-accent)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            marginTop: '2px',
                          }}
                        >
                          <Check size={9} strokeWidth={3} />
                        </div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA Button */}
                <button
                  onClick={() => handleSelectTier(tier)}
                  className="interactive"
                  style={{
                    width: '100%',
                    padding: '11px 16px',
                    borderRadius: '100px',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    backgroundColor: isPopular ? 'var(--color-accent)' : 'var(--color-text-main)',
                    color: '#FFFFFF',
                    border: 'none',
                    boxShadow: isPopular ? '0 6px 18px rgba(49, 92, 255, 0.3)' : 'none',
                    transition: 'all 0.25s ease',
                  }}
                  onMouseOver={(e) => {
                    if (!isPopular) {
                      (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--color-accent)';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (!isPopular) {
                      (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--color-text-main)';
                    }
                  }}
                >
                  <span>{tier.ctaText}</span>
                  <ArrowUpRight size={14} />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Guarantees & Commitments */}
        <div
          style={{
            backgroundColor: 'var(--color-card)',
            borderRadius: '18px',
            padding: '1.25rem 1.5rem',
            border: '1px solid var(--color-border)',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1rem',
            alignItems: 'center',
          }}
        >
          {guarantees.map((item, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '0.8125rem',
                fontWeight: 600,
                color: 'var(--color-text-main)',
                fontFamily: 'var(--font-body)',
              }}
            >
              <div
                style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(49, 92, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </div>
              <span>{item.title}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
