import React, { useState, useMemo, useRef } from 'react';
import { AnimatePresence, useInView } from 'framer-motion';
import { Project, projectsData } from '../../data/projects';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { sound } from '../../utils/sound';
import { ArrowRight, Layers, Search } from 'lucide-react';

export const Portfolio: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showAllProjects, setShowAllProjects] = useState<boolean>(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { amount: 0.3 });
  const isGridInView = useInView(gridRef, { amount: 0.1 });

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
        
        {/* Section Header — Word-by-word stagger reveal (unique to Portfolio) */}
        <div
          ref={headerRef}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '2rem',
            marginBottom: 'clamp(2.5rem, 4vw, 3.5rem)',
            paddingBottom: '2rem',
          }}
        >
          <div>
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
              {['DỰ', 'ÁN', 'ĐÃ', 'TRIỂN', 'KHAI'].map((word, i) => (
                <span
                  key={word}
                  style={{
                    display: 'inline-block',
                    opacity: isHeaderInView ? 1 : 0,
                    transform: isHeaderInView ? 'translateY(0)' : 'translateY(100%)',
                    transition: `opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${0.05 + i * 0.07}s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.05 + i * 0.07}s`,
                    marginRight: '0.3em',
                  }}
                >{word}</span>
              ))}
              <br />
              {['&', 'KHO', 'GIAO', 'DIỆN', 'ĐỘC', 'BẢN.'].map((word, i) => (
                <span
                  key={word}
                  style={{
                    display: 'inline-block',
                    color: word === '&' ? '#141416' : 'var(--color-accent)',
                    opacity: isHeaderInView ? 1 : 0,
                    transform: isHeaderInView ? 'translateY(0)' : 'translateY(100%)',
                    transition: `opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${0.4 + i * 0.07}s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.4 + i * 0.07}s`,
                    marginRight: '0.3em',
                  }}
                >{word}</span>
              ))}
            </h2>
          </div>

          <div
            style={{
              maxWidth: '480px',
              opacity: isHeaderInView ? 1 : 0,
              filter: isHeaderInView ? 'blur(0px)' : 'blur(6px)',
              transform: isHeaderInView ? 'translateY(0)' : 'translateY(15px)',
              transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s, filter 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
            }}
          >
            <p
              style={{
                color: '#444448',
                fontSize: '1rem',
                lineHeight: 1.65,
                fontWeight: 400,
                margin: 0,
              }}
            >
              Các tác phẩm tiêu biểu được thiết kế và kỹ thuật hóa theo chuẩn mực quốc tế. Trải nghiệm trực tiếp các giải pháp 3D, Web App và Brand Experience.
            </p>
          </div>
        </div>

        {/* Animated divider */}
        <div
          style={{
            height: '1px',
            backgroundColor: 'rgba(20, 20, 22, 0.08)',
            marginBottom: '2rem',
            width: isHeaderInView ? '100%' : '0%',
            transition: 'width 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
          }}
        />

        {/* Filter Categories Ribbon & Quick Search Toolbar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            marginBottom: '2.5rem',
            opacity: isHeaderInView ? 1 : 0,
            transform: isHeaderInView ? 'translateY(0)' : 'translateY(15px)',
            transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.4s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.4s',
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

        {/* Multi-Column Project Grid Layout — Staggered scale entrance */}
        {filteredProjects.length === 0 ? (
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '10px',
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
            ref={gridRef}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 310px), 1fr))',
              gap: 'clamp(1rem, 2.5vw, 1.75rem)',
              alignItems: 'stretch',
            }}
          >
            <style>{`
              .portfolio-card-first {
                grid-column: span 1;
              }
              @media (min-width: 1024px) {
                .portfolio-card-first {
                  grid-column: span 2;
                }
              }
            `}</style>
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <div
                  key={project.id}
                  className={idx === 0 ? 'portfolio-card-first' : undefined}
                  style={{
                    opacity: isGridInView ? 1 : 0,
                    transform: isGridInView ? 'translateY(0)' : 'translateY(50px)',
                    transition: `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.06 + (idx % 3) * 0.12 + Math.floor(idx / 3) * 0.08}s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${0.06 + (idx % 3) * 0.12 + Math.floor(idx / 3) * 0.08}s`,
                  }}
                >
                  <ProjectCard
                    project={project}
                    onSelectProject={(p) => setSelectedProject(p)}
                    onInquireProject={() => {
                      window.open('https://zalo.me/0845663357', '_blank');
                    }}
                  />
                </div>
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

        {/* Project Detail Case Study Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onNextProject={(nextId) => {
            const next = projectsData.find((p) => p.id === nextId);
            if (next) setSelectedProject(next);
          }}
        />

      </div>
    </section>
  );
};

