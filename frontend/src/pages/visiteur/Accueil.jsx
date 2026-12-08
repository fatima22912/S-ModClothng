import { useNavigate } from 'react-router-dom';
import { useEspace } from '../../context/EspaceContext.jsx';
import CoeursFlottants from '../../components/CoeursFlottants.jsx';
import EtincellesFlottantes from '../../components/EtincellesFlottantes.jsx';
import logo from '../../assets/logo.jpg';

export default function Accueil() {
  const navigate = useNavigate();
  const { definirEspace } = useEspace();

  function choisir(espace) {
    definirEspace(espace);
    navigate(`/${espace}`);
  }

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#0d0d0d] md:flex-row">
      <p className="absolute left-1/2 top-6 z-30 -translate-x-1/2 text-center text-[11px] font-semibold uppercase tracking-[0.5em] text-white/70 sm:top-8">
        Deux univers, une seule maison
      </p>

      {/* Monogramme central */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-30 hidden h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#0d0d0d] md:flex">
        <span className="font-display text-2xl text-white">S'</span>
      </div>
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 hidden h-28 w-px -translate-x-1/2 -translate-y-1/2 bg-white/15 md:block" />

      <VoletUnivers
        espace="vetements"
        titre="S'Mod"
        sousTitre="Clothing"
        accroche="Des tenues élégantes, pensées pour sublimer chaque silhouette."
        cta="Entrer dans la boutique"
        onChoisir={choisir}
      />
      <VoletUnivers
        espace="bijoux"
        titre="S'Mod"
        sousTitre="Jewelry"
        accroche="Des bijoux fins et des pièces précieuses, pour marquer chaque instant."
        cta="Entrer dans la bijouterie"
        onChoisir={choisir}
      />
    </div>
  );
}

function VoletUnivers({ espace, titre, sousTitre, accroche, cta, onChoisir }) {
  const estBijoux = espace === 'bijoux';

  return (
    <button
      type="button"
      onClick={() => onChoisir(espace)}
      className={`group relative flex min-h-[50vh] flex-1 flex-col items-center justify-center overflow-hidden px-8 py-16 text-center transition-all duration-700 md:min-h-screen ${
        estBijoux
          ? 'bg-gradient-to-b from-[#141211] via-[#1b1711] to-black'
          : 'bg-gradient-to-b from-rose-light via-[#fbd7ea] to-rose-light'
      }`}
    >
      {/* Texture fine : grille de points, pas de photo générique */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] transition-opacity duration-700 group-hover:opacity-[0.12]"
        style={{
          backgroundImage: `radial-gradient(${estBijoux ? '#AE8A3E' : '#A80F5C'} 1px, transparent 1px)`,
          backgroundSize: '22px 22px',
        }}
      />

      {estBijoux ? (
        <EtincellesFlottantes className="opacity-60" />
      ) : (
        <CoeursFlottants className="opacity-60" />
      )}

      {!estBijoux && (
        <img
          src={logo}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 m-auto h-[70%] w-[70%] object-contain opacity-[0.06] transition duration-700 group-hover:scale-105"
        />
      )}

      <div className="relative z-10 flex flex-col items-center">
        <span
          className={`mb-4 text-xs font-semibold uppercase tracking-[0.4em] transition-colors ${
            estBijoux ? 'text-or' : 'text-rose-dark/70'
          }`}
        >
          {estBijoux ? 'Bijouterie' : 'Prêt-à-porter'}
        </span>

        <h1
          className={`font-display text-5xl font-bold leading-[0.95] transition-transform duration-700 group-hover:scale-105 sm:text-6xl md:text-7xl ${
            estBijoux ? 'text-white' : 'text-rose-dark'
          }`}
        >
          {titre}
          <span
            className={`mt-1 block text-xl font-normal uppercase tracking-[0.35em] sm:text-2xl ${
              estBijoux ? 'text-or' : 'text-rose'
            }`}
          >
            {sousTitre}
          </span>
        </h1>

        <p
          className={`mx-auto mt-6 max-w-xs text-sm leading-relaxed sm:text-base ${
            estBijoux ? 'text-white/60' : 'text-gray-700/80'
          }`}
        >
          {accroche}
        </p>

        <span
          className={`mt-10 inline-flex items-center gap-2 border-b pb-1 text-sm font-semibold uppercase tracking-[0.25em] transition-all duration-300 group-hover:gap-4 ${
            estBijoux ? 'border-or text-or' : 'border-rose text-rose-dark'
          }`}
        >
          {cta}
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
          </svg>
        </span>
      </div>
    </button>
  );
}
