import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import PageHero from '../components/PageHero';
import ServiceGrid from '../components/ServiceGrid';
import CTASection from '../components/CTASection';
import SectionLabel from '../components/SectionLabel';

const FAQS = [
  {
    q: 'Quanto tempo demora a criar um site?',
    a: 'Um site institucional simples fica pronto em 2 a 3 semanas. Projectos mais complexos como e-commerce ou plataformas web levam entre 4 a 8 semanas, dependendo das funcionalidades.',
  },
  {
    q: 'Trabalham com clientes fora de Bissau?',
    a: 'Sim. Trabalhamos com clientes em todo o país e na diáspora. As reuniões são feitas por WhatsApp, Zoom ou presencialmente em Bissau.',
  },
  {
    q: 'Os sites funcionam com internet lenta?',
    a: 'Absolutamente. Todos os nossos projectos são optimizados para conexões lentas e dispositivos móveis de entrada, que são a realidade da maioria dos utilizadores na Guiné-Bissau.',
  },
  {
    q: 'Integram com Orange Money?',
    a: 'Sim, temos experiência com integração de pagamentos via Orange Money e outras soluções de mobile money disponíveis localmente.',
  },
  {
    q: 'O que acontece após o lançamento?',
    a: 'Oferecemos suporte contínuo, actualizações de segurança e manutenção mensal. Também formamos a sua equipa para gerir o conteúdo de forma autónoma.',
  },
  {
    q: 'Como é feito o pagamento?',
    a: 'Trabalhamos com pagamento em fases: uma entrada no início, outra a meio do projecto e o restante na entrega. Aceitamos transferência bancária, Orange Money e dinheiro.',
  },
];

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item${open ? ' faq-item--open' : ''}`}>
      <button className="faq-item__q" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <span>{q}</span>
        <ChevronDown size={18} className="faq-item__icon" />
      </button>
      <div className="faq-item__a">
        <p>{a}</p>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Serviços"
        title={<>Tudo o que precisa<br />para crescer <span className="gt">digitalmente</span></>}
        desc="Soluções completas, da estratégia ao código, da infraestrutura ao marketing."
      />

      <section className="services-page-section">
        <div className="services-page-inner">
          <ServiceGrid />
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-section">
        <div className="faq-inner">
          <SectionLabel center>Perguntas frequentes</SectionLabel>
          <h2 className="stitle faq-title">Tudo o que precisa<br />de saber antes de começar</h2>
          <div className="faq-list">
            {FAQS.map((f, i) => <FaqItem key={i} q={f.q} a={f.a} />)}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
