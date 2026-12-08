import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api.js';
import CarteProduit from '../../components/CarteProduit.jsx';
import CoeursFlottants from '../../components/CoeursFlottants.jsx';
import EtincellesFlottantes from '../../components/EtincellesFlottantes.jsx';
import { useEspace } from '../../context/EspaceContext.jsx';
import { useTheme } from '../../theme.js';
import logo from '../../assets/logo.jpg';

const TEXTES = {
  vetements: {
    titre: 'Découvrez notre collection exclusive',
    soustitre: 'Des tenues élégantes pour femme.',
  },
  bijoux: {
    titre: 'Des bijoux pensés pour durer',
    soustitre: 'Colliers, bagues, bracelets et boucles — des pièces fines pour chaque occasion.',
  },
};

export default function AccueilEspace() {
  const { espace } = useEspace();
  const theme = useTheme(espace);
  const textes = TEXTES[espace];
  const estBijoux = espace === 'bijoux';

  const [produits, setProduits] = useState([]);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    setChargement(true);
    api
      .listerProduits({ espace })
      .then((donnees) => setProduits(donnees.slice(0, 8)))
      .catch(() => setProduits([]))
      .finally(() => setChargement(false));
  }, [espace]);

  return (
    <div>
      <section
        className={`relative flex min-h-[88vh] items-center overflow-hidden ${
          estBijoux ? 'bg-noir-bijou' : 'bg-rose-light'
        }`}
      >
        {estBijoux ? (
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'radial-gradient(#AE8A3E 1px, transparent 1px)',
              backgroundSize: '26px 26px',
            }}
          />
        ) : (
          <img
            src={logo}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-contain object-center opacity-25 blur-[2px]"
          />
        )}
        <div className={`absolute inset-0 ${estBijoux ? 'bg-noir-bijou/60' : 'bg-rose-light/70'}`} />
        {estBijoux ? <EtincellesFlottantes /> : <CoeursFlottants />}

        <div className="container-page relative flex w-full flex-col items-center gap-8 py-20 text-center">
          <h1
            className={`animate-fade-in-up font-display text-4xl font-bold sm:text-5xl md:text-6xl ${
              estBijoux ? 'text-white' : 'text-rose-dark'
            }`}
          >
            {textes.titre}
          </h1>
          <p
            className={`max-w-2xl animate-fade-in-up text-lg [animation-delay:150ms] ${
              estBijoux ? 'text-white/70' : 'text-gray-700'
            }`}
          >
            {textes.soustitre}
          </p>
          <div className="flex animate-fade-in-up flex-col gap-4 [animation-delay:300ms] sm:flex-row">
            <Link to={`/${espace}/catalogue`} className={theme.bouton}>
              Voir les produits
            </Link>
            <Link to="/contact" className={theme.boutonContour}>
              Nous contacter
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <h2 className="mb-8 text-center font-display text-2xl font-bold text-gray-900">Nos dernières pièces</h2>

        {chargement && <p className="text-center text-gray-500">Chargement des produits…</p>}

        {!chargement && produits.length === 0 && (
          <p className="text-center text-gray-500">Aucun produit disponible pour le moment.</p>
        )}

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 md:gap-6">
          {produits.map((produit, index) => (
            <CarteProduit key={produit.id} produit={produit} delai={index * 70} />
          ))}
        </div>

        {produits.length > 0 && (
          <div className="mt-10 text-center">
            <Link to={`/${espace}/catalogue`} className={theme.boutonContour}>
              Voir tout le catalogue
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
