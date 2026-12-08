import { createContext, useContext, useState } from 'react';

const EspaceContext = createContext(null);
const CLE_STOCKAGE = 'smod_espace';

function chargerEspace() {
  try {
    const valeur = localStorage.getItem(CLE_STOCKAGE);
    return valeur === 'bijoux' ? 'bijoux' : 'vetements';
  } catch {
    return 'vetements';
  }
}

export function EspaceProvider({ children }) {
  const [espace, setEspace] = useState(chargerEspace);

  function definirEspace(nouvelEspace) {
    setEspace(nouvelEspace);
    try {
      localStorage.setItem(CLE_STOCKAGE, nouvelEspace);
    } catch {
      // stockage indisponible (navigation privée...) : on continue sans persister
    }
  }

  return <EspaceContext.Provider value={{ espace, definirEspace }}>{children}</EspaceContext.Provider>;
}

export function useEspace() {
  const contexte = useContext(EspaceContext);
  if (!contexte) {
    throw new Error("useEspace doit être utilisé à l'intérieur de EspaceProvider");
  }
  return contexte;
}
