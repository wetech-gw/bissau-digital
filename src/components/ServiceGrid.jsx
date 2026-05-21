import { Monitor, Smartphone, Cloud, Shield, Share2, ShoppingBag } from 'lucide-react';
import { SERVICES } from '../data/content';

const ICONS = { Monitor, Smartphone, Cloud, Shield, Share2, ShoppingBag };

export default function ServiceGrid({ limit }) {
  const list = limit ? SERVICES.slice(0, limit) : SERVICES;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18, marginTop: 40 }}>
      {list.map((s, i) => {
        const Icon = ICONS[s.icon];
        return (
          <div key={i} className="hover-lift" style={{ background: '#fff', borderRadius: 14, padding: '32px 28px', border: '1px solid rgba(0,176,224,.1)', position: 'relative' }}>
            <span className="syne" style={{ position: 'absolute', top: 24, right: 24, fontSize: '.65rem', fontWeight: 700, color: 'rgba(0,176,224,.28)', letterSpacing: '.1em' }}>{String(i + 1).padStart(2, '0')}</span>
            <div className="grad-bg" style={{ width: 48, height: 48, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', marginBottom: 20, boxShadow: '0 4px 14px rgba(0,176,224,.24)' }}>
              <Icon size={22} />
            </div>
            <div className="syne" style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 8 }}>{s.name}</div>
            <p style={{ fontSize: '.85rem', color: 'var(--muted)', lineHeight: 1.75, fontWeight: 300 }}>{s.desc}</p>
          </div>
        );
      })}
    </div>
  );
}