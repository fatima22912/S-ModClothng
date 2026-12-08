const ETINCELLES = [
  { gauche: '8%', taille: 10, delai: '0.4s', duree: '9s' },
  { gauche: '22%', taille: 16, delai: '2s', duree: '7.5s' },
  { gauche: '37%', taille: 8, delai: '0.9s', duree: '10s' },
  { gauche: '52%', taille: 14, delai: '3.4s', duree: '8s' },
  { gauche: '68%', taille: 9, delai: '1.6s', duree: '9.5s' },
  { gauche: '82%', taille: 15, delai: '2.8s', duree: '7s' },
  { gauche: '93%', taille: 10, delai: '0.2s', duree: '8.5s' },
];

/** Fines étincelles dorées en va-et-vient, pendant du CoeursFlottants pour l'univers bijoux. */
export default function EtincellesFlottantes({ className = '' }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {ETINCELLES.map((e, index) => (
        <span
          key={index}
          className="absolute bottom-0 text-or animate-float-heart"
          style={{
            left: e.gauche,
            fontSize: e.taille,
            animationDelay: e.delai,
            animationDuration: e.duree,
          }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}
