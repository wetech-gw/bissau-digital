import { useState } from 'react';
import { Check, Mail, Phone, MessageCircle, MapPin, Send } from 'lucide-react';
import { CONTACT_INFO } from '../data/content';
import PageHero from '../components/PageHero';

const labelStyle = { display: 'block', fontSize: '.78rem', fontWeight: 600, color: 'var(--mid)', marginBottom: 7 };

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const onSubmit = (event) => {
    event.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', email: '', message: '' });
    }, 4000);
  };

  const contacts = [
    { icon: <Phone size={20} />, label: 'Telefone', value: CONTACT_INFO.phone, href: `tel:${CONTACT_INFO.phone}` },
    { icon: <MessageCircle size={20} />, label: 'WhatsApp', value: 'Conversar', href: CONTACT_INFO.whatsapp },
    { icon: <Mail size={20} />, label: 'Email', value: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}` },
    { icon: <MapPin size={20} />, label: 'Localização', value: CONTACT_INFO.location },
  ];

  return (
    <>
      <PageHero
        label="Contacto"
        title={<>Vamos <span className="gt">conversar</span></>}
        desc="Primeira consulta gratuita. Respondemos em até 24 horas."
      />
      <section className="contact-section">
        <div className="contact-grid">

          {/* Coluna esquerda — info de contacto */}
          <div className="contact-info">
            {contacts.map((c, i) => (
              c.href ? (
                <a key={i} href={c.href} className="contact-card hover-lift">
                  <div className="grad-bg contact-card__icon">{c.icon}</div>
                  <div>
                    <div className="contact-card__label">{c.label}</div>
                    <div className="syne contact-card__value">{c.value}</div>
                  </div>
                </a>
              ) : (
                <div key={i} className="contact-card hover-lift">
                  <div className="grad-bg contact-card__icon">{c.icon}</div>
                  <div>
                    <div className="contact-card__label">{c.label}</div>
                    <div className="syne contact-card__value">{c.value}</div>
                  </div>
                </div>
              )
            ))}
          </div>

          {/* Coluna direita — formulário */}
          <div className="contact-form">
            {sent ? (
              <div className="contact-form__success">
                <div className="grad-bg contact-form__check">
                  <Check size={32} />
                </div>
                <h3 className="syne" style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: 10 }}>
                  Mensagem enviada!
                </h3>
                <p style={{ color: 'var(--muted)', fontSize: '.9rem' }}>
                  Respondemos em até 24 horas.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                <h3 className="syne" style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: 24 }}>
                  Enviar mensagem
                </h3>
                <div style={{ marginBottom: 14 }}>
                  <label style={labelStyle}>Nome *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="O seu nome"
                    required
                  />
                </div>
                <div style={{ marginBottom: 14 }}>
                  <label style={labelStyle}>Email *</label>
                  <input
                    type="email"
                    className="form-input"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="email@exemplo.com"
                    required
                  />
                </div>
                <div style={{ marginBottom: 20 }}>
                  <label style={labelStyle}>Mensagem *</label>
                  <textarea
                    className="form-input"
                    rows={5}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="Conte-nos sobre o seu projecto..."
                    style={{ resize: 'vertical', fontFamily: 'inherit' }}
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center', padding: '14px' }}
                >
                  Enviar <Send size={16} />
                </button>
              </form>
            )}
          </div>

        </div>
      </section>
    </>
  );
}
