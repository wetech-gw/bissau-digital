import { useState } from 'react';
import { Smartphone, Globe, Layers, X, Tag } from 'lucide-react';
import { PROJECTS } from '../data/content';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';

export default function PortfolioPage() {
  const [filter, setFilter] = useState('todos');
  const [selected, setSelected] = useState(null);

  const filters = [
    { id: 'todos', label: 'Todos' },
    { id: 'web', label: 'Web' },
    { id: 'apps', label: 'Aplicações' },
  ];

  const filtered = filter === 'todos' ? PROJECTS : PROJECTS.filter(p => p.cat === filter);

  const getIcon = (cat, size = 26) =>
    cat === 'apps' ? <Smartphone size={size} /> :
    cat === 'web'  ? <Globe size={size} /> :
                     <Layers size={size} />;

  return (
    <>
      <PageHero
        label="Portfólio"
        title={<>Projectos que <span className="gt">já entregámos</span></>}
        desc="Uma selecção do trabalho realizado para instituições e empresas."
      />

      <section className="portfolio-section">
        <div className="portfolio-inner">

          {/* Filtros */}
          <div className="portfolio-filters">
            {filters.map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`portfolio-filter${filter === f.id ? ' portfolio-filter--active' : ''}`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="portfolio-grid">
            {filtered.map(p => (
              <div
                key={p.id}
                className="portfolio-card hover-lift"
                onClick={() => setSelected(p)}
                role="button"
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && setSelected(p)}
              >
                <div className="portfolio-card__thumb" style={{ background: `linear-gradient(135deg, ${p.color}28, ${p.color}08)` }}>
                  <div className="portfolio-card__icon" style={{ background: p.color }}>
                    {getIcon(p.cat)}
                  </div>
                  <span className="portfolio-card__cat">{p.cat}</span>
                </div>
                <div className="portfolio-card__body">
                  <h3 className="syne portfolio-card__name">{p.name}</h3>
                  <p className="portfolio-card__desc">{p.desc}</p>
                  <div className="portfolio-card__tags">
                    {p.tags.map(t => (
                      <span key={t} className="portfolio-tag">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true">
            <button className="modal__close" onClick={() => setSelected(null)} aria-label="Fechar">
              <X size={20} />
            </button>

            <div className="modal__thumb" style={{ background: `linear-gradient(135deg, ${selected.color}28, ${selected.color}08)` }}>
              <div className="modal__icon" style={{ background: selected.color }}>
                {getIcon(selected.cat, 32)}
              </div>
            </div>

            <div className="modal__body">
              <div className="modal__cat">{selected.cat}</div>
              <h2 className="syne modal__title">{selected.name}</h2>
              <p className="modal__desc">{selected.desc}</p>

              <div className="modal__section-title">
                <Tag size={14} /> Tecnologias utilizadas
              </div>
              <div className="modal__tags">
                {selected.tags.map(t => (
                  <span key={t} className="portfolio-tag portfolio-tag--lg">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <CTASection />
    </>
  );
}
