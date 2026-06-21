import styles from './InfosPratiques.module.css'

function InfosPratiques() {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Infos pratiques</h1>
        <p>Tout ce que vous devez savoir pour préparer votre soirée</p>
      </div>

      <div className={styles.grid}>
        <div className={styles.card}>
          <h2>📍 Lieu</h2>
          <p><strong>Maison Cantonale</strong><br />La Bastide, Bordeaux<br />Accessible en tram ligne A — arrêt Stalingrad</p>
        </div>

        <div className={styles.card}>
          <h2>🕖 Horaires</h2>
          <p>Accueil dès <strong>19h00</strong><br />Bal à partir de <strong>21h30</strong><br />Clôture à <strong>01h00</strong></p>
        </div>

        <div className={styles.card}>
          <h2>👗 Dress code</h2>
          <p>Tenue de soirée <strong>élégante</strong> obligatoire<br />Couleurs recommandées :<br />vert, rouge et blanc</p>
        </div>

        <div className={styles.card}>
          <h2>🎟 Billetterie</h2>
          <p>Ouverture : <strong>28 novembre 2025</strong><br />Fermeture : <strong>12 décembre 2025</strong><br />Prix : <strong>40€ par billet</strong></p>
        </div>

        <div className={styles.card}>
          <h2>🍽 Au programme</h2>
          <p>Cocktail de bienvenue<br />Buffet gastronomique<br />Animation DJ<br />Photobooth & Tombola</p>
        </div>

        <div className={styles.card}>
          <h2>ℹ️ Infos importantes</h2>
          <p>Événement <strong>200 personnes maximum</strong><br />Présentation du billet obligatoire<br />Mineurs non admis</p>
        </div>
      </div>
    </div>
  )
}

export default InfosPratiques