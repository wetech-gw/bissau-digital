import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { STATS } from '../data/content';
import ServiceGrid from '../components/ServiceGrid';
import CTASection from '../components/CTASection';
import SectionLabel from '../components/SectionLabel';

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-blob hero-blob--top" />
        <div className="hero-blob hero-blob--bottom" />

        {/* Coluna esquerda — texto */}
        <div className="hero-text">
          <div className="anim-fade hero-badge">
            <span className="anim-pulse" style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--grad)', flexShrink: 0 }} />
            Agência Digital — Guiné-Bissau
          </div>
          <h1 className="syne anim-fade hero-title">
            A sua empresa,<br /><span className="gt">digital e poderosa</span><br />na Guiné-Bissau.
          </h1>
          <p className="anim-fade hero-desc">
            Criamos sites, aplicações e estratégias digitais para empresas que querem crescer.
          </p>
          <div className="anim-fade hero-cta">
            <Link to="/contacto" className="btn-primary">Começar Agora <ArrowRight size={16} /></Link>
            <Link to="/servicos" className="btn-ghost">Ver Serviços</Link>
          </div>
          <div className="anim-fade hero-stats">
            {STATS.map((s, i) => (
              <div key={i} className="hero-stat">
                <div className="syne hero-stat__num"><span className="gt">{s.num}</span></div>
                <div className="hero-stat__label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Coluna direita — imagem / visual */}
        <div className="hero-visual anim-fade">
          <div className="hero-visual__card hero-visual__card--main">
            <div className="hero-visual__icon">🌐</div>
            <div className="hero-visual__label syne">Web & Apps</div>
            <div className="hero-visual__sub">Bissau Digital</div>
          </div>
          <div className="hero-visual__card hero-visual__card--float1">
            <span className="hero-visual__dot" style={{ background: '#00C896' }} />
            <span className="syne" style={{ fontSize: '.78rem', fontWeight: 700 }}>50+ Projetos</span>
          </div>
          <div className="hero-visual__card hero-visual__card--float2">
            <span className="hero-visual__dot" style={{ background: '#1A9FFF' }} />
            <span className="syne" style={{ fontSize: '.78rem', fontWeight: 700 }}>100% Local</span>
          </div>
          <div className="hero-visual__ring hero-visual__ring--1" />
          <div className="hero-visual__ring hero-visual__ring--2" />
        </div>
      </section>

      <section className="services-section">
        <div style={{ maxWidth: 1160, margin: '0 auto' }}>
          <SectionLabel>O que fazemos</SectionLabel>
          <h2 className="stitle">Soluções digitais<br />para o seu negócio</h2>
          <ServiceGrid limit={6} />
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/servicos" className="btn-ghost">Ver Todos os Serviços <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}