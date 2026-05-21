import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CONTACT_INFO } from '../data/content';

export default function CTASection() {
  return (
    <section style={{ background: '#fff', textAlign: 'center', padding: '100px 60px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 580, height: 580, borderRadius: '50%', border: '1px solid rgba(0,176,224,.08)' }} />
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 380, height: 380, borderRadius: '50%', border: '1px solid rgba(0,200,150,.1)' }} />
      <div style={{ maxWidth: 580, margin: '0 auto', position: 'relative' }}>
        <div className="slabel" style={{ justifyContent: 'center' }}>Pronto para começar?</div>
        <h2 className="syne" style={{ fontSize: 'clamp(1.9rem, 4vw, 2.8rem)', fontWeight: 800, lineHeight: 1.1, marginTop: 14, marginBottom: 16 }}>
          Vamos construir <span className="gt">o seu próximo projecto</span> digital juntos.
        </h2>
        <p style={{ color: 'var(--muted)', marginBottom: 32 }}>Primeira consulta gratuita, sem compromisso.</p>
        <Link to="/contacto" className="btn-primary">Enviar Mensagem <ArrowRight size={16} /></Link>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap', marginTop: 28, fontSize: '.83rem' }}>
          <a href={`tel:${CONTACT_INFO.phone.replace(/ /g, '')}`} style={{ color: 'var(--blue)', textDecoration: 'none' }}>{CONTACT_INFO.phone}</a>
          <span style={{ color: 'rgba(0,176,224,.3)' }}>.</span>
          <a href={CONTACT_INFO.whatsapp} style={{ color: 'var(--blue)', textDecoration: 'none' }}>WhatsApp</a>
          <span style={{ color: 'rgba(0,176,224,.3)' }}>.</span>
          <a href={`mailto:${CONTACT_INFO.email}`} style={{ color: 'var(--blue)', textDecoration: 'none' }}>{CONTACT_INFO.email}</a>
        </div>
      </div>
    </section>
  );
}