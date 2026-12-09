import { Link } from 'react-router-dom';

export default function LiensLegaux({ className = '' }) {
  return (
    <nav className={`liens-legaux ${className}`.trim()} aria-label="Informations sur le site">
      <Link to="/conditions-utilisation">Conditions d’utilisation</Link>
      <span aria-hidden="true">·</span>
      <Link to="/confidentialite">Confidentialité</Link>
      <span aria-hidden="true">·</span>
      <Link to="/mentions-legales">Mentions légales</Link>
    </nav>
  );
}
