import { Link, useNavigate } from 'react-router-dom';
import { useEspace } from '../../context/EspaceContext.jsx';
import CoeursFlottants from '../../components/CoeursFlottants.jsx';
import { BOUTIQUE } from '../../config.js';
import logo from '../../assets/logo.jpg';

export default function Accueil() {
  const navigate = useNavigate();
  const { definirEspace } = useEspace();

  function choisir(espace) {
    definirEspace(espace);
    navigate(`/${espace}/catalogue`);
  }

  return (
    <div>
      <section className="relative flex min-h-[88vh] items-center overflow-hidden bg-rose-light">
        <img
          src={logo}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-contain object-center opacity-25 blur-[2px]"
        />
        <div className="absolute inset-0 bg-rose-light/70" />
        <CoeursFlottants />
        <div className="container-page relative flex w-full flex-col items-center gap-8 py-20 text-center">
          <h1 className="animate-fade-in-up font-display text-4xl font-bold text-rose-dark sm:text-5xl md:text-6xl">
            Découvrez notre collection exclusive {BOUTIQUE.nom}
          </h1>
          <p className="max-w-2xl animate-fade-in-up text-lg text-gray-700 [animation-delay:150ms]">
            Des tenues élégantes et des bijoux fins pour femme.
          </p>
          <div className="flex animate-fade-in-up flex-col gap-4 [animation-delay:300ms] sm:w-80">
            <button onClick={() => choisir('vetements')} className="btn-rose w-full">
              Voir les Vêtements
            </button>
            <button onClick={() => choisir('bijoux')} className="btn-rose-outline w-full">
              Voir les Bijoux
            </button>
          </div>
          <Link
            to="/contact"
            className="animate-fade-in-up text-sm font-medium text-rose-dark underline-offset-4 hover:underline [animation-delay:400ms]"
          >
            Nous contacter
          </Link>
        </div>
      </section>
    </div>
  );
}
