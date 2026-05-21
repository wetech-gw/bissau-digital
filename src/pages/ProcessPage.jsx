import { useRef, useEffect } from 'react';
import { PROCESS_STEPS } from '../data/content';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';

function RevealStep({ children, delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('revealed'); observer.unobserve(el); } },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className="reveal" style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export default function ProcessPage() {
  return (
    <>
      <PageHero
        label="Como trabalhamos"
        title={<>Do briefing ao lançamento,<br /><span className="gt">sem complicações</span></>}
        desc="Um processo claro e transparente adaptado à realidade local."
      />
      <section className="process-section">
        <div className="process-inner">
          {PROCESS_STEPS.map((s, i) => (
            <RevealStep key={i} delay={i * 80}>
              <div className="process-step hover-lift">
                <div className="grad-bg syne process-step__num">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="process-step__body">
                  <h4 className="syne process-step__title">{s.title}</h4>
                  <p className="process-step__desc">{s.desc}</p>
                </div>
                {i < PROCESS_STEPS.length - 1 && (
                  <div className="process-step__connector" />
                )}
              </div>
            </RevealStep>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}
