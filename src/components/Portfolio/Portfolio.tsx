import React, { useState, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import { projectsData } from '../../data/projects';
import { ProjectCard } from './ProjectCard';
import { sound } from '../../utils/sound';
import { ArrowRight, Layers, Search } from 'lucide-react';

interface PortfolioProps {
  onOpenInquiry?: (projectTitle?: string) => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ onOpenInquiry }) => {
  const [activeFilter, setActiveFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showAllProjects, setShowAllProjects] = useState<boolean>(true);

  const filterCategories = [
    { id: 'ALL', label: 'TẤT CẢ (10)' },
    { id: '3D / WEBGL', label: '3D & WEBGL' },
    { id: 'THƯƠNG MẠI ĐIỆN TỬ', label: 'E-COMMERCE' },
    { id: 'THIẾT KẾ WEB', label: 'DOANH NGHIỆP' },
    { id: 'SẢN PHẨM SỐ', label: 'SẢN PHẨM SỐ & APP' },
    { id: 'TRẢI NGHIỆM THƯƠNG HIỆU', label: 'THƯƠNG HIỆU' },
    { id: 'THỬ NGHIỆM SÁNG TẠO', label: 'CREATIVE LAB' },
  ];

  const filteredProjects = useMemo(() => {
    let list = projectsData;

    if (activeFilter !== 'ALL') {
      list = list.filter((p) => p.categoryTag === activeFilter);
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.client.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (!showAllProjects && activeFilter === 'ALL' && searchQuery === '') {
      return list.slice(0, 6);
    }

    return list;
  }, [activeFilter, searchQuery, showAllProjects]);

  return (
    <section
      id="work"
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
            marginBottom: 'clamp(2.5rem, 4vw, 3.5rem)',
            borderBottom: '1px solid rgba(20, 20, 22, 0.08)',
            paddingBottom: '2rem',
          }}
        >
          <div>
            <span className="section-tag">05 — DỰ ÁN & KHO MẪU // THỰC THI CHUẨN MỰC</span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.2rem, 5vw, 4.2rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
                color: '#141416',
                textTransform: 'uppercase',
              }}
            >
              DỰ ÁN ĐÃ TRIỂN KHAI
              <br />
              <span style={{ color: 'var(--color-accent)' }}>& KHO GIAO DIỆN MẪU.</span>
            </h2>
          </div>

          <div style={{ maxWidth: '460px' }}>
            <p
              style={{
                color: '#444448',
                fontSize: '0.95rem',
                lineHeight: 1.65,
                fontWeight: 500,
                margin: 0,
              }}
            >
              Toàn bộ các dự án mẫu và tác phẩm tiêu biểu được thiết kế theo chuẩn nhận diện thương hiệu cao cấp. Bạn có thể xem demo, chi tiết kỹ thuật hoặc yêu cầu tư vấn mẫu giao diện phù hợp.
            </p>
          </div>
        </div>

        {/* Filter Categories Ribbon & Quick Search Toolbar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            marginBottom: '2.5rem',
          }}
        >
          {/* Categories */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '6px',
            }}
          >
            {filterCategories.map((cat) => {
              const isActive = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    sound.playClick();
                    setActiveFilter(cat.id);
                  }}
                  className="interactive"
                  data-cursor="LỌC"
                  style={{
                    padding: '7px 16px',
                    borderRadius: '100px',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.785rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    border: isActive ? '1px solid #141416' : '1px solid rgba(20, 20, 22, 0.1)',
                    backgroundColor: isActive ? '#141416' : '#FFFFFF',
                    color: isActive ? '#F3F3EF' : '#444448',
                    boxShadow: isActive ? '0 4px 12px rgba(0, 0, 0, 0.08)' : '0 2px 6px rgba(0, 0, 0, 0.02)',
                    transition: 'all 0.25s ease',
                  }}
                  onMouseOver={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-accent)';
                      (e.currentTarget as HTMLElement).style.color = 'var(--color-accent)';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLElement).style.borderColor = 'rgba(20, 20, 22, 0.1)';
                      (e.currentTarget as HTMLElement).style.color = '#444448';
                    }
                  }}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Quick Search */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#FFFFFF',
              borderRadius: '100px',
              padding: '6px 14px',
              border: '1px solid rgba(20, 20, 22, 0.1)',
              width: '100%',
              maxWidth: '260px',
            }}
          >
            <Search size={14} color="#888888" style={{ marginRight: '8px' }} />
            <input
              type="text"
              placeholder="Tìm theo từ khóa..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                border: 'none',
                outline: 'none',
                background: 'transparent',
                fontFamily: 'var(--font-body)',
                fontSize: '0.8rem',
                color: '#141416',
                width: '100%',
              }}
            />
          </div>
        </div>

        {/* Multi-Column Project Grid Layout (Easier to scan and view!) */}
        {filteredProjects.length === 0 ? (
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '20px',
              padding: '4rem 2rem',
              textAlign: 'center',
              border: '1px solid rgba(20, 20, 22, 0.08)',
            }}
          >
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: '#555558', margin: 0 }}>
              Không tìm thấy dự án phù hợp với bộ lọc hiện tại.
            </p>
            <button
              onClick={() => {
                setActiveFilter('ALL');
                setSearchQuery('');
              }}
              className="btn-secondary interactive"
              style={{ marginTop: '1rem', padding: '8px 20px', fontSize: '0.8rem' }}
            >
              Xem tất cả dự án
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
              gap: '1.75rem',
              alignItems: 'stretch',
            }}
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onInquireProject={(p) => {
                    if (onOpenInquiry) {
                      onOpenInquiry(p.title);
                    } else {
                      const el = document.getElementById('contact');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                />
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* View All / Toggle Button if filter is ALL and no search */}
        {activeFilter === 'ALL' && searchQuery === '' && (
          <div
            style={{
              marginTop: '3.5rem',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <button
              onClick={() => {
                sound.playClick();
                setShowAllProjects(!showAllProjects);
              }}
              className="btn-secondary interactive"
              data-cursor="MỞ RỘNG"
              style={{
                backgroundColor: '#FFFFFF',
                padding: '14px 32px',
                fontSize: '0.85rem',
                fontWeight: 700,
                letterSpacing: '0.04em',
                boxShadow: '0 4px 15px rgba(0,0,0,0.03)',
                borderRadius: '100px',
              }}
            >
              <Layers size={15} color="var(--color-accent)" />
              <span>
                {showAllProjects ? 'THU GỌN DANH SÁCH' : 'XEM TOÀN BỘ 10 TÁC PHẨM ĐIỂN HÌNH'}
              </span>
              <ArrowRight size={14} />
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
