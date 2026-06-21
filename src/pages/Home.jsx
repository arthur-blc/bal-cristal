import { Link } from 'react-router-dom'
import styles from './Home.module.css'

function Home() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Le Bal de Cristal</h1>
          <p className={styles.heroSub}>Une soirée de Noël élégante et inoubliable</p>
          <div className={styles.heroInfos}>
            <span>📅 19 décembre 2025</span>
            <span>🕖 19h00 - 01h00</span>
            <span>📍 Maison Cantonale, La Bastide</span>
          </div>
          <Link to="/billetterie" className={styles.heroBtn}>
            Réserver mon billet — 40€
          </Link>
          <p className={styles.heroHint}>Places limitées : 200 billets maximum</p>
        </div>
      </section>

      <section className={styles.cards}>
        <div className={styles.card}>
          <div className={styles.cardIcon}>👥</div>
          <h3>Capacité limitée</h3>
          <p>Seulement 200 places disponibles pour une soirée intime et élégante</p>
        </div>
        <div className={styles.card}>
          <div className={styles.cardIcon}>👗</div>
          <h3>Dress code</h3>
          <p>Tenue de soirée élégante aux couleurs de Noël : vert, rouge et blanc</p>
        </div>
        <div className={styles.card}>
          <div className={styles.cardIcon}>🎟️</div>
          <h3>Billetterie</h3>
          <p>Ouverture : 28 novembre 2025<br />Fermeture : 12 décembre 2025</p>
        </div>
      </section>

      <section className={styles.desc}>
        <h2>Une soirée magique vous attend</h2>
        <p>Plongez dans l'ambiance festive de Noël lors d'une soirée exceptionnelle à la Maison Cantonale. Au programme : cocktail de bienvenue, dîner raffiné, bal avec DJ, animations surprises, photobooth et tombola avec de magnifiques cadeaux à gagner.</p>
        <p>L'ouverture officielle du bal aura lieu à 21h30, suivie d'une soirée dansante jusqu'à minuit avec un moment slow spécial Noël, avant la clôture à 01h00.</p>
        <Link to="/programme" className={styles.outlineBtn}>Découvrir le programme complet</Link>
      </section>

      <section className={styles.cta}>
        <h2>Ne manquez pas cette soirée exceptionnelle</h2>
        <p>Les places sont limitées et la billetterie fermera le 12 décembre 2025.</p>
        <Link to="/billetterie" className={styles.ctaBtn}>Réserver maintenant</Link>
      </section>
    </div>
  )
}

export default Home