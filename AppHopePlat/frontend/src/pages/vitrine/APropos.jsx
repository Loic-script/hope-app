import { Link } from 'react-router-dom';

import { useApparition } from '../../hooks/useApparition.js';
import { A_PROPOS } from '../../utils/pagesDuSite.js';

const { titre, chapeau, volets, realisation } = A_PROPOS;

export default function APropos() {
  const [refVolets, voletsVus] = useApparition({ seuil: 0.15 });
  const [refEquipe, equipeVue] = useApparition({ seuil: 0.2 });

  return (
    <>
      <section className="apropos-hero" aria-labelledby="apropos-titre">
        <div className="v-conteneur apropos-hero__contenu">
          <p className="apropos-hero__surtitre">À propos</p>
          <h1 className="apropos-hero__titre" id="apropos-titre">
            {titre}
          </h1>
          <div className="contact-hero__trait apropos-hero__trait" aria-hidden="true" />
          <p className="apropos-hero__texte">{chapeau}</p>
        </div>
      </section>

      <section className="apropos" aria-label="Présentation">
        <div className="v-conteneur">
          <ul ref={refVolets} className={`apropos__volets${voletsVus ? ' v-apparu' : ''}`}>
            {volets.map((volet, rang) => (
              <li key={volet.surtitre} className="contact-carte apropos__volet" style={{ '--rang': rang }}>
                <p className="contact-carte__surtitre">{volet.surtitre}</p>
                <h2 className="contact-carte__titre">{volet.titre}</h2>
                <p className="contact-carte__texte">{volet.texte}</p>
                {volet.lien && (
                  <Link to={volet.lien.vers} className="apropos__lien">
                    {volet.lien.libelle}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <section
            ref={refEquipe}
            className={`apropos-equipe${equipeVue ? ' v-apparu' : ''}`}
            aria-labelledby="apropos-equipe-titre"
          >
            <p className="contact-carte__surtitre">{realisation.surtitre}</p>
            <h2 className="apropos-equipe__titre" id="apropos-equipe-titre">
              {realisation.titre}
            </h2>
            <p className="apropos-equipe__texte">
              {realisation.texte} <strong>{realisation.auteur}</strong> :
            </p>
            <ul className="apropos-equipe__noms">
              {realisation.noms.map((nom) => (
                <li key={nom}>{nom}</li>
              ))}
            </ul>
            <a
              href={realisation.portfolio.url}
              target="_blank"
              rel="noopener"
              className="accueil-bouton accueil-bouton--violet apropos-equipe__portfolio"
            >
              Portfolio : {realisation.portfolio.libelle}
              <span className="sr-only"> (nouvel onglet)</span>
            </a>
          </section>
        </div>
      </section>
    </>
  );
}
