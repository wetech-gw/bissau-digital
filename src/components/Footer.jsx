import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { CONTACT_INFO } from '../data/content';
import Logo from './Logo';

const NAV = [
  { to: '/servicos', l: 'Serviços' },
  { to: '/processo', l: 'Processo' },
  { to: '/portfolio', l: 'Portfólio' },
  { to: '/sobre', l: 'Sobre' },
  { to: '/contacto', l: 'Contacto' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        {/* Marca */}
        <div className="footer__brand">
          <div className="footer__logo">
            <Logo />
            <div>
              <div className="syne footer__name">Bissau <span className="gt">Digital</span></div>
              <div className="footer__sub">by WE-TECH</div>
            </div>
          </div>
          <p className="footer__tagline">
            Transformação digital feita por quem conhece a Guiné-Bissau.
          </p>
        </div>

        {/* Links */}
        <div className="footer__col">
          <div className="footer__col-title">Paginas</div>
          <ul className="footer__nav">
            {NAV.map(x => (
              <li key={x.to}>
                <Link to={x.to} className="footer__link">{x.l}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contacto */}
        <div className="footer__col">
          <div className="footer__col-title">Contacto</div>
          <ul className="footer__nav">
            <li>
              <a href={`tel:${CONTACT_INFO.phone.replace(/ /g, '')}`} className="footer__link footer__link--icon">
                <Phone size={13} /> {CONTACT_INFO.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT_INFO.email}`} className="footer__link footer__link--icon">
                <Mail size={13} /> {CONTACT_INFO.email}
              </a>
            </li>
            <li>
              <span className="footer__link footer__link--icon" style={{ cursor: 'default' }}>
                <MapPin size={13} /> {CONTACT_INFO.location}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <span>© 2025 Bissau Digital · WE-TECH. Todos os direitos reservados.</span>
        <div className="footer__bottom-links">
          <a href={CONTACT_INFO.whatsapp} className="footer__link" target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
      </div>
    </footer>
  );
}
