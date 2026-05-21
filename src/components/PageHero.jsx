import SectionLabel from './SectionLabel';

export default function PageHero({ label, title, desc }) {
  return (
    <section style={{ paddingTop: 130, paddingBottom: 60, paddingLeft: 60, paddingRight: 60, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -150, right: -150, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,200,150,.07) 0%, transparent 70%)' }} />
      <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center', position: 'relative' }}>
        <SectionLabel center>{label}</SectionLabel>
        <h1 className="syne" style={{ fontSize: 'clamp(2.2rem, 4.6vw, 4rem)', fontWeight: 800, lineHeight: 1.05, letterSpacing: '-.025em', marginTop: 14, marginBottom: 18 }}>{title}</h1>
        <p style={{ fontSize: '1.02rem', color: 'var(--muted)', lineHeight: 1.75, fontWeight: 300, maxWidth: 560, margin: '0 auto' }}>{desc}</p>
      </div>
    </section>
  );
}