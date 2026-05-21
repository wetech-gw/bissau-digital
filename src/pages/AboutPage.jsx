import { MapPin, Zap, Handshake, ShieldCheck, Building2, Users, Clock } from 'lucide-react';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';
import SectionLabel from '../components/SectionLabel';

const TEAM = [
  {
    name: 'Amadu Baldé',
    role: 'CEO & Fundador',
    bio: 'Engenheiro de software com 8+ anos de experiência em projectos governamentais e privados na Guiné-Bissau.',
    initials: 'AB',
    color: '#00C896',
  },
  {
    name: 'Fátima Sanhá',
    role: 'Directora de Design',
    bio: 'Designer UX/UI especializada em interfaces adaptadas ao contexto africano e mobile-first.',
    initials: 'FS',
    color: '#1A9FFF',
  },
  {
    name: 'Braima Có',
    role: 'Lead Developer',
    bio: 'Fullstack developer com foco em aplicações offline-first e integrações com Orange Money.',
    initials: 'BC',
    color: '#FF9D00',
  },
  {
    name: 'Mariama Djalo',
    role: 'Marketing Digital',
    bio: 'Especialista em crescimento digital e estratégias de conteúdo para o mercado da África Ocidental.',
    initials: 'MD',
    color: '#00B0E0',
  },
];

const VALUES = [
  {
    icon: MapPin,
    color: '#00C896',
    title: 'Local primeiro',
    desc: 'Cada solução é pensada para a realidade da Guiné-Bissau — conectividade, língua e cultura.',
  },
  {
    icon: Zap,
    color: '#1A9FFF',
    title: 'Entrega rápida',
    desc: 'Processos ágeis que permitem lançar em semanas, não meses.',
  },
  {
    icon: Handshake,
    color: '#FF9D00',
    title: 'Parceria real',
    desc: 'Não somos fornecedores, somos parceiros. O seu sucesso é o nosso sucesso.',
  },
  {
    icon: ShieldCheck,
    color: '#00B0E0',
    title: 'Qualidade garantida',
    desc: 'Código limpo, seguro e mantido. Suporte local sempre disponível.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="Sobre nós"
        title={<>Somos da <span className="gt">Bissau</span>,<br />pensamos global</>}
        desc="Uma equipa local comprometida com a transformação tecnológica da Guiné-Bissau."
      />

      {/* História */}
      <section className="about-story">
        <div className="about-story__inner">
          <div className="about-story__text">
            <SectionLabel>A nossa história</SectionLabel>
            <h2 className="stitle">Nascemos para resolver<br />problemas reais</h2>
            <p className="about-p">
              A Bissau Digital nasceu da convicção de que a transformação digital da Guiné-Bissau
              tem de ser feita por quem conhece o terreno. Por quem sabe que o Orange Money
              é parte da vida diária, que a conectividade é variável, e que cada cliente
              precisa de uma solução adaptada.
            </p>
            <p className="about-p">
              Trabalhamos com instituições como a DGCI, organizações como a Saúde Bandim,
              e universidades — sempre com a mesma missão: criar tecnologia útil, local e moderna.
            </p>
            <div className="about-story__stats">
              <div className="about-stat">
                <span className="syne about-stat__num gt">50+</span>
                <span className="about-stat__label">Projectos entregues</span>
              </div>
              <div className="about-stat">
                <span className="syne about-stat__num gt">5+</span>
                <span className="about-stat__label">Anos de experiência</span>
              </div>
              <div className="about-stat">
                <span className="syne about-stat__num gt">20+</span>
                <span className="about-stat__label">Clientes activos</span>
              </div>
            </div>
          </div>
          <div className="about-story__visual">
            <div className="about-visual__card">
              <div className="about-visual__icon">
                <Building2 size={28} strokeWidth={1.5} />
              </div>
              <div className="syne about-visual__title">Bissau Digital</div>
              <div className="about-visual__sub">Fundada em 2019</div>
              <div className="about-visual__divider" />
              <div className="about-visual__row">
                <span className="about-visual__dot" style={{ background: '#00C896' }} />
                Bissau, Guiné-Bissau
              </div>
              <div className="about-visual__row">
                <Users size={14} style={{ color: '#1A9FFF', flexShrink: 0 }} />
                Equipa de 12 pessoas
              </div>
              <div className="about-visual__row">
                <Clock size={14} style={{ color: '#FF9D00', flexShrink: 0 }} />
                Suporte 7 dias / semana
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="about-values">
        <div className="about-values__inner">
          <SectionLabel center>Os nossos valores</SectionLabel>
          <h2 className="stitle" style={{ textAlign: 'center', maxWidth: '100%', marginBottom: 48 }}>
            O que nos guia todos os dias
          </h2>
          <div className="about-values__grid">
            {VALUES.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} className="about-value-card hover-lift">
                  <div className="about-value-card__icon" style={{ background: `${v.color}18`, border: `1px solid ${v.color}30` }}>
                    <Icon size={22} strokeWidth={1.8} style={{ color: v.color }} />
                  </div>
                  <h3 className="syne about-value-card__title">{v.title}</h3>
                  <p className="about-value-card__desc">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Equipa */}
      <section className="about-team">
        <div className="about-team__inner">
          <SectionLabel>Quem somos</SectionLabel>
          <h2 className="stitle" style={{ marginBottom: 40 }}>A equipa por trás<br />de cada projecto</h2>
          <div className="about-team__grid">
            {TEAM.map((m, i) => (
              <div key={i} className="team-card hover-lift">
                <div className="team-card__avatar" style={{ background: `linear-gradient(135deg, ${m.color}33, ${m.color}11)`, border: `2px solid ${m.color}44` }}>
                  <span className="syne team-card__initials" style={{ color: m.color }}>{m.initials}</span>
                </div>
                <h3 className="syne team-card__name">{m.name}</h3>
                <div className="team-card__role" style={{ color: m.color }}>{m.role}</div>
                <p className="team-card__bio">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
