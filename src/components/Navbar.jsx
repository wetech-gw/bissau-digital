import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

export default function Navbar({ scrolled }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Fecha o menu ao mudar de página
  useEffect(() => { setOpen(false); }, [location.pathname]);

  // Bloqueia scroll do body quando menu aberto
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const links = [
    { to: '/', label: 'Início' },
    { to: '/servicos', label: 'Serviços' },
    { to: '/processo', label: 'Processo' },
    { to: '/portfolio', label: 'Portfólio' },
    { to: '/sobre', label: 'Sobre' },
  ];

  return (
    <>
      <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <Logo />
          <div>
            <div className="syne navbar__brand">
              Bissau <span className="gt">Digital</span>
            </div>
            <div className="navbar__sub">by WE-TECH</div>
          </div>
        </Link>

        {/* Links desktop */}
        <ul className="navbar__links">
          {links.map(l => (
            <li key={l.to}>
              <Link
                to={l.to}
                className={`navbar__link${location.pathname === l.to ? ' navbar__link--active' : ''}`}
              >{l.label}</Link>
            </li>
          ))}
          <li>
            <Link to="/contacto" className="btn-primary navbar__cta">Fale Connosco</Link>
          </li>
        </ul>

        {/* Botão hamburger (mobile) */}
        <button
          className="navbar__hamburger"
          onClick={() => setOpen(o => !o)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Overlay mobile */}
      <div className={`mobile-menu${open ? ' mobile-menu--open' : ''}`}>
        <ul className="mobile-menu__links">
          {links.map(l => (
            <li key={l.to}>
              <Link
                to={l.to}
                className={`mobile-menu__link${location.pathname === l.to ? ' mobile-menu__link--active' : ''}`}
                onClick={() => setOpen(false)}
              >{l.label}</Link>
            </li>
          ))}
        </ul>
        <Link to="/contacto" className="btn-primary mobile-menu__cta" onClick={() => setOpen(false)}>
          Fale Connosco
        </Link>
      </div>

      {/* Backdrop */}
      {open && <div className="mobile-menu__backdrop" onClick={() => setOpen(false)} />}
    </>
  );
}
