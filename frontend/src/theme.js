// Jetons de style par univers (vêtements / bijoux), consommés par la Navbar,
// le Footer et les pages catalogue/produit pour adapter l'accent de couleur
// sans dupliquer les composants.
export const THEME = {
  vetements: {
    nom: "S'Mod Clothing",
    tagline: 'Boutique en ligne de vêtements pour femmes',
    texte: 'text-rose-dark',
    texteClair: 'text-rose',
    groupHoverTexte: 'group-hover:text-rose-dark',
    fond: 'bg-rose',
    bordure: 'border-rose',
    pastilleActive: 'bg-rose text-white shadow-rose/30',
    pastilleInactive: 'bg-rose-light text-rose-dark hover:bg-rose/20',
    bouton: 'btn-rose',
    boutonContour: 'btn-rose-outline',
    navActif: 'bg-rose text-white shadow-sm shadow-rose/30',
    navSurvol: 'text-rose-dark hover:bg-rose-light hover:text-rose',
    badge: 'bg-rose',
    anneauSelection: 'border-rose ring-2 ring-rose ring-offset-2',
    degradeFooter: 'from-rose-dark to-[#7d0c47]',
    fondClair: 'bg-rose-light',
    optionActive: 'border-rose bg-rose text-white',
    optionHover: 'hover:border-rose',
  },
  bijoux: {
    nom: "S'Mod Clothing Jewelry",
    tagline: 'Bijoux fins et pièces précieuses',
    texte: 'text-or-dark',
    texteClair: 'text-or',
    groupHoverTexte: 'group-hover:text-or-dark',
    fond: 'bg-noir-bijou',
    bordure: 'border-or',
    pastilleActive: 'bg-noir-bijou text-or-light shadow-black/30',
    pastilleInactive: 'bg-or-light text-or-dark hover:bg-or/20',
    bouton: 'btn-or',
    boutonContour: 'btn-or-outline',
    navActif: 'bg-noir-bijou text-or-light shadow-sm shadow-black/20',
    navSurvol: 'text-or-dark hover:bg-or-light hover:text-or-dark',
    badge: 'bg-noir-bijou',
    anneauSelection: 'border-or ring-2 ring-or ring-offset-2',
    degradeFooter: 'from-noir-bijou to-black',
    fondClair: 'bg-or-light',
    optionActive: 'border-or bg-noir-bijou text-or-light',
    optionHover: 'hover:border-or',
  },
};

export function useTheme(espace) {
  return THEME[espace] ?? THEME.vetements;
}
