import React, { useState, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import { projectsData, Project } from '../../data/projects';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { sound } from '../../utils/sound';
import { ArrowRight, Layers } from 'lucide-react';

export const Portfolio: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('ALL');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showAllProjects, setShowAllProjects] = useState<boolean>(false);

  const filterCategories = [
    { id: 'ALL', label: 'TẤT CẢ TÁC PHẨM (10)' },
    { id: '3D / WEBGL', label: '3D & WEBGL' },
    { id: 'THƯƠNG MẠI ĐIỆN TỬ', label: 'E-COMMERCE' },
    { id: 'THIẾT KẾ WEB', label: 'THIẾT KẾ WEB' },
    { id: 'SẢN PHẨM SỐ', label: 'SẢN PHẨM SỐ' },
    { id: 'TRẢI NGHIỆM THƯƠNG HIỆU', label: 'TRẢI NGHIỆM THƯƠNG HIỆU' },
    { id: 'THỬ NGHIỆM SÁNG TẠO', label: 'THỬ NGHIỆM' },
  ];

  const filteredProjects = useMemo(() => {
    let list = projectsData;
    if (activeFilter !== 'ALL') {
      list = list.filter((p) => p.categoryTag === activeFilter);
    }
    if (!showAllProjects && activeFilter === 'ALL') {
      return list.filter((p) => p.isFeaturedOnHome);
    }
    return list;
  }, [activeFilter, showAllProjects]);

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
            marginBottom: 'clamp(2.5rem, 5vw, 4rem)',
            borderBottom: '1px solid rgba(20, 20, 22, 0.08)',
            paddingBottom: '2rem',
          }}
        >
          <div>
            <span className="section-tag">04 — DỰ ÁN TUYỂN CHỌN // HỒ SƠ NĂNG LỰC</span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.4rem, 5.5vw, 4.8rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.02,
                color: '#141416',
                textTransform: 'uppercase',
              }}
            >
              TÁC PHẨM ĐIỂN HÌNH.
              <br />
              <span style={{ color: '#2457FF' }}>CHẾ TÁC VỚI ĐỘ CHUẨN XÁC.</span>
            </h2>
          </div>

          <div style={{ maxWidth: '440px' }}>
            <p
              style={{
                color: '#444448',
                fontSize: '1rem',
                lineHeight: 1.6,
                fontWeight: 500,
                margin: 0,
              }}
            >
              Một tập hợp các dự án được chế tác riêng biệt cho các thương hiệu dẫn đầu. Mỗi tác phẩm là sự kết hợp chuẩn mực giữa thiết kế biên tập, chuyển động điện ảnh và kỹ thuật phần mềm 60 FPS.
            </p>
          </div>
        </div>

        {/* Filter Categories Ribbon */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            marginBottom: '3rem',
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
                  padding: '8px 18px',
                  borderRadius: '100px',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.8125rem',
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
                    (e.currentTarget as HTMLElement).style.borderColor = '#2457FF';
                    (e.currentTarget as HTMLElement).style.color = '#2457FF';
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

        {/* Editorial Project Compositions List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(2.5rem, 5vw, 4rem)' }}>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenCaseStudy={(p) => {
                  sound.playClick();
                  setSelectedProject(p);
                }}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* View All 10 Projects Expansion Button */}
        {activeFilter === 'ALL' && (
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
                padding: '16px 36px',
                fontSize: '0.875rem',
                fontWeight: 700,
                letterSpacing: '0.04em',
                boxShadow: '0 4px 15px rgba(0,0,0,0.03)',
              }}
            >
              <Layers size={16} color="#2457FF" />
              <span>
                {showAllProjects ? 'CHỈ HIỂN THỊ 5 DỰ ÁN TIÊU BIỂU' : 'XEM TOÀN BỘ 10 TÁC PHẨM ĐIỂN HÌNH'}
              </span>
              <ArrowRight size={15} />
            </button>
          </div>
        )}

      </div>

      {/* Case Study Full Dossier Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNextProject={(nextId) => {
          sound.playClick();
          const next = projectsData.find((p) => p.id === nextId);
          if (next) setSelectedProject(next);
        }}
      />
    </section>
  );
};
