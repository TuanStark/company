import React from 'react';
import { clientsData } from '../../data/clients';
import { ArrowUpRight } from 'lucide-react';

export const Clients: React.FC = () => {
  return (
    <div
      style={{
        marginTop: 'clamp(3rem, 6vw, 4.5rem)',
        borderTop: '1px solid rgba(20, 20, 22, 0.08)',
        paddingTop: '2.5rem',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '2rem' }}>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#888888',
          }}
        >
          DANH SÁCH ĐỐI TÁC & THƯƠNG HIỆU HỢP TÁC TUYỂN CHỌN
        </span>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: '#2457FF',
            fontWeight: 600,
          }}
        >
          HỢP TÁC TOÀN CẦU
        </span>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.25rem',
        }}
      >
        {clientsData.map((client) => (
          <div
            key={client.name}
            style={{
              padding: '1.5rem',
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              border: '1px solid rgba(20, 20, 22, 0.06)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1rem',
              transition: 'border-color 0.25s ease, transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className="interactive"
            data-cursor="ĐỐI TÁC"
            onMouseOver={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = '#2457FF';
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
            }}
            onMouseOut={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(20, 20, 22, 0.06)';
              (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h4
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.15rem',
                  fontWeight: 700,
                  color: '#141416',
                  letterSpacing: '0.01em',
                }}
              >
                {client.name}
              </h4>
              <ArrowUpRight size={16} color="#888888" />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#777778' }}>
              <span>{client.category}</span>
              <span>{client.location}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
