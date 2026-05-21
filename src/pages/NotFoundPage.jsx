import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="notfound">
      <div className="notfound__blob" />
      <div className="notfound__inner">
        <div className="syne notfound__code">
          <span className="gt">4</span>0<span className="gt">4</span>
        </div>
        <h1 className="syne notfound__title">Página não encontrada</h1>
        <p className="notfound__desc">
          A página que procura não existe ou foi movida.<br />
          Verifique o endereço ou volte ao início.
        </p>
        <div className="notfound__actions">
          <Link to="/" className="btn-primary">
            <Home size={16} /> Ir para o Início
          </Link>
          <button className="btn-ghost" onClick={() => window.history.back()}>
            <ArrowLeft size={16} /> Voltar
          </button>
        </div>
      </div>
    </section>
  );
}
