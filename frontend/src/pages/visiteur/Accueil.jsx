import { Link, useNavigate } from 'react-router-dom';
import { useEspace } from '../../context/EspaceContext.jsx';
import CoeursFlottants from '../../components/CoeursFlottants.jsx';
import logoClothing from '../../assets/logo.jpg';
import logoBijoux from '../../assets/logo-bijoux.jpg';

// Fondu partagé par les deux échos flous : une bande centrée sur la jonction
// des deux logos, invisible loin de la couture, pleine au milieu.
const MASQUE_FONDU = 'linear-gradient(to bottom, transparent 10%, black 42%, black 58%, transparent 90%)';

export default function Accueil() {
  const navigate = useNavigate();
  const { definirEspace } = useEspace();

  function choisir(espace) {
    definirEspace(espace);
    navigate(`/${espace}/catalogue`);
  }

  return (
    <div>
      <section className="relative h-[56vh] overflow-hidden sm:h-[62vh]">
        {/* Dégradé de fond qui relie la couleur du logo vêtements à celle du logo bijoux */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, #ffffff 0%, #ffffff 38%, #d27a8a 62%, #d27a8a 100%)' }}
        />

        {/* Échos flous des deux logos, concentrés sur la couture : pas de ligne de séparation */}
        <img
          src={logoClothing}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-70 blur-3xl"
          style={{ maskImage: MASQUE_FONDU, WebkitMaskImage: MASQUE_FONDU }}
        />
        <img
          src={logoBijoux}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-70 blur-3xl"
          style={{ maskImage: MASQUE_FONDU, WebkitMaskImage: MASQUE_FONDU }}
        />

        {/* Logo S'Mod Clothing, net, en haut */}
        <div className="absolute inset-x-0 top-0 flex h-1/2 items-center justify-center pb-5">
          <img
            src={logoClothing}
            alt="S'Mod Clothing"
            className="max-h-[65%] max-w-[60%] object-contain drop-shadow-sm sm:max-w-[45%]"
          />
        </div>

        {/* Logo S'Mod Jewelry, net, en bas */}
        <div className="absolute inset-x-0 bottom-0 flex h-1/2 items-center justify-center pt-5">
          <img
            src={logoBijoux}
            alt="S'Mod Jewelry"
            className="max-h-[58%] max-w-[42%] rounded-2xl object-contain shadow-md sm:max-w-[30%]"
          />
        </div>
      </section>

      <section className="relative overflow-hidden bg-rose-light py-16">
        <CoeursFlottants />
        <div className="container-page relative flex flex-col items-center gap-8 text-center">
          <h1 className="animate-fade-in-up font-display text-3xl font-bold text-rose-dark sm:text-4xl md:text-5xl">
            Deux univers, une seule maison
          </h1>
          <p className="max-w-2xl animate-fade-in-up text-lg text-gray-700 [animation-delay:150ms]">
            Des tenues élégantes et des bijoux fins pour femme.
          </p>
          <div className="flex animate-fade-in-up flex-col gap-4 [animation-delay:300ms] sm:w-80">
            <button onClick={() => choisir('vetements')} className="btn-rose w-full">
              S'Mod Clothing
            </button>
            <button onClick={() => choisir('bijoux')} className="btn-rose-outline w-full">
              S'Mod Jewelry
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
