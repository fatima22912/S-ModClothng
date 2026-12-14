import { useNavigate } from 'react-router-dom';
import { useEspace } from '../../context/EspaceContext.jsx';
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
    <section className="relative flex min-h-[calc(100vh-4rem)] flex-col overflow-hidden">
      {/* Dégradé de fond qui relie le blanc du logo vêtements au saumon du logo bijoux */}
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

      {/* Moitié S'Mod Clothing */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-5 px-6 py-10 text-center">
        <img src={logoClothing} alt="S'Mod Clothing" className="max-h-28 max-w-[65%] object-contain sm:max-h-36 sm:max-w-[40%]" />
        <p className="max-w-xs text-sm text-gray-700 sm:max-w-sm sm:text-base">
          Des tenues élégantes, pensées pour sublimer chaque silhouette.
        </p>
        <button onClick={() => choisir('vetements')} className="btn-rose">
          S'Mod Clothing
        </button>
      </div>

      {/* Moitié S'Mod Jewelry */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-5 px-6 py-10 text-center">
        <img
          src={logoBijoux}
          alt="S'Mod Jewelry"
          className="max-h-28 max-w-[48%] rounded-2xl object-contain shadow-md sm:max-h-36 sm:max-w-[26%]"
        />
        <p className="max-w-xs text-sm text-[#5c0f1e] sm:max-w-sm sm:text-base">
          Des bijoux fins et des pièces précieuses, pour marquer chaque instant.
        </p>
        <button onClick={() => choisir('bijoux')} className="btn-bijoux">
          S'Mod Jewelry
        </button>
      </div>
    </section>
  );
}
