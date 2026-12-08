import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { usePanier } from '../context/PanierContext.jsx';
import { useEspace } from '../context/EspaceContext.jsx';
import { useTheme } from '../theme.js';
import logo from '../assets/logo.jpg';

export default function Navbar() {
  const { nombreArticles } = usePanier();
  const { espace } = useEspace();
  const theme = useTheme(espace);
  const [menuOuvert, setMenuOuvert] = useState(false);

  const base = `/${espace}`;
  const liens = [
    { to: base, label: 'Accueil', fin: true },
    { to: `${base}/catalogue`, label: 'Catalogue' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 shadow-sm backdrop-blur ${
        espace === 'bijoux' ? 'bg-noir-bijou/95' : 'bg-white/95'
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <NavLink to={base} className="flex items-center">
          {espace === 'bijoux' ? <MarqueBijoux /> : (
            <img src={logo} alt={theme.nom} className="h-12 w-auto object-contain sm:h-14" />
          )}
        </NavLink>

        <nav className="hidden items-center gap-2 md:flex">
          {liens.map((lien) => (
            <NavLink
              key={lien.to}
              to={lien.to}
              end={lien.fin}
              className={({ isActive }) =>
                `rounded-full px-4 py-1.5 font-display font-medium tracking-wide transition ${
                  isActive ? theme.navActif : theme.navSurvol
                }`
              }
            >
              {lien.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <IconePanier espace={espace} theme={theme} nombreArticles={nombreArticles} />

          <button
            className="flex flex-col gap-1.5 md:hidden"
            onClick={() => setMenuOuvert((v) => !v)}
            aria-label="Ouvrir le menu"
          >
            <span className={`h-0.5 w-6 ${espace === 'bijoux' ? 'bg-or-light' : 'bg-rose-dark'}`} />
            <span className={`h-0.5 w-6 ${espace === 'bijoux' ? 'bg-or-light' : 'bg-rose-dark'}`} />
            <span className={`h-0.5 w-6 ${espace === 'bijoux' ? 'bg-or-light' : 'bg-rose-dark'}`} />
          </button>
        </div>
      </div>

      {menuOuvert && (
        <nav
          className={`flex flex-col gap-1 border-t px-4 pb-4 md:hidden ${
            espace === 'bijoux' ? 'border-white/10 bg-noir-bijou' : 'border-rose-light bg-white'
          }`}
        >
          {liens.map((lien) => (
            <NavLink
              key={lien.to}
              to={lien.to}
              end={lien.fin}
              onClick={() => setMenuOuvert(false)}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 font-display font-medium tracking-wide transition ${
                  isActive ? theme.navActif : theme.navSurvol
                }`
              }
            >
              {lien.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}

function MarqueBijoux() {
  return (
    <div className="flex flex-col leading-none">
      <span className="font-display text-2xl tracking-[0.08em] text-or-light">S'Mod</span>
      <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.45em] text-or">Jewelry</span>
    </div>
  );
}

function IconePanier({ espace, theme, nombreArticles }) {
  const iconeCouleur = espace === 'bijoux' ? 'text-or-light' : 'text-gray-700';
  const survolFond = espace === 'bijoux' ? 'hover:bg-white/10' : 'hover:bg-rose-light';
  const survolIcone = espace === 'bijoux' ? 'group-hover:text-or' : 'group-hover:text-rose';

  return (
    <NavLink
      to="/panier"
      aria-label="Voir mon panier"
      className={({ isActive }) =>
        `group relative flex h-10 w-10 items-center justify-center rounded-full transition ${survolFond} ${
          isActive && espace === 'bijoux' ? 'bg-white/10' : isActive ? 'bg-rose-light' : ''
        }`
      }
    >
      <svg
        viewBox="0 0 24 24"
        className={`h-6 w-6 transition group-hover:scale-110 ${iconeCouleur} ${survolIcone}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h2l2.4 12.4a1 1 0 001 .8h9.2a1 1 0 001-.8L20 8H6" />
        <circle cx="9.5" cy="20" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="17" cy="20" r="1.4" fill="currentColor" stroke="none" />
      </svg>
      {nombreArticles > 0 && (
        <span
          className={`absolute -right-0.5 -top-0.5 flex h-5 min-w-5 animate-pop-in items-center justify-center rounded-full px-1 text-[11px] font-bold text-white ${theme.badge}`}
        >
          {nombreArticles}
        </span>
      )}
    </NavLink>
  );
}
