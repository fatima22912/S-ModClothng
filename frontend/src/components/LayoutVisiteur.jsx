import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import BoutonWhatsApp from './BoutonWhatsApp.jsx';

export default function LayoutVisiteur() {
  const { pathname } = useLocation();
  const surAccueil = pathname === '/';

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      {!surAccueil && <Footer />}
      <BoutonWhatsApp />
    </div>
  );
}
