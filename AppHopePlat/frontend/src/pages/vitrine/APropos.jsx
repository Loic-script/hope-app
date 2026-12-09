import { Link } from 'react-router-dom';

import { useApparition } from '../../hooks/useApparition.js';

const PORTFOLIO = 'https://twinsdev.ucan-mih.com';

const DEVELOPPEURS = ['RAZAFIMAMONJY Faneva Loïc', 'RAZAFIMAMONJY Fahendrena Marco'];

const VOLETS = [
  {
    surtitre: 'Le site',
    titre: 'Faire connaître HOPE',
    texte:
      'Le site présente l’association, ses projets et ses actualités. Chacun peut y écrire à l’équipe ou faire un don en ligne, sans créer de compte.',
  },
  {
    surtitre: 'La plateforme',
    titre: 'Suivre chaque action',
    texte:
      'Administrateurs, donateurs, bénévoles et bailleurs ont chacun leur espace : dons, projets, tâches, rapports et messagerie.',
  },
  {
    surtitre: 'Vos données',
    titre: 'Protégées et à vous',
    texte: 'Les mots de passe sont chiffrés, les paiements par carte passent par Stripe, et vos données restent les vôtres.',
    lien: { vers: '/confidentialite', libelle: 'Politique de confidentialité' },
  },
];

export default function APropos() {
  const [refVolets, voletsVus] = useApparition({ seuil: 0.15 });
  const [refEquipe, equipeVue] = useApparition({ seuil: 0.2 });

  return (
    <>
      <section className="apropos-hero" aria-labelledby="apropos-titre">
        <div className="v-conteneur apropos-hero__contenu">
          <p className="apropos-hero__surtitre">À propos</p>
          <h1 className="apropos-hero__titre" id="apropos-titre">
            Le site et la plateforme HOPE
          </h1>
          <div className="contact-hero__trait apropos-hero__trait" aria-hidden="true" />
          <p className="apropos-hero__texte">
            Un même outil pour faire connaître l’association, recevoir les dons et suivre, projet par projet, ce que
            chaque soutien permet de réaliser à Madagascar.
          </p>
        </div>
      </section>

      <section className="apropos" aria-label="Présentation">
        <div className="v-conteneur">
          <ul ref={refVolets} className={`apropos__volets${voletsVus ? ' v-apparu' : ''}`}>
            {VOLETS.map((volet, rang) => (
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
            <p className="contact-carte__surtitre">Conception et développement</p>
            <h2 className="apropos-equipe__titre" id="apropos-equipe-titre">
              Réalisé par TwinsDev
            </h2>
            <p className="apropos-equipe__texte">
              La conception, le design et le développement du site et de la plateforme HOPE ont été réalisés par{' '}
              <strong>TwinsDev</strong> :
            </p>
            <ul className="apropos-equipe__noms">
              {DEVELOPPEURS.map((nom) => (
                <li key={nom}>{nom}</li>
              ))}
            </ul>
            <a
              href={PORTFOLIO}
              target="_blank"
              rel="noopener"
              className="accueil-bouton accueil-bouton--violet apropos-equipe__portfolio"
            >
              Portfolio : twinsdev.ucan-mih.com
              <span className="sr-only"> (nouvel onglet)</span>
            </a>
          </section>
        </div>
      </section>
    </>
  );
}
