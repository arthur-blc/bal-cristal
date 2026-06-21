import { Link } from 'react-router-dom'
import styles from './Confirmation.module.css'

function Confirmation() {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.icon}>✓</div>
        <h1>Réservation confirmée !</h1>
        <p>Merci pour votre réservation au Bal de Cristal. Vous recevrez votre billet par email sous peu.</p>
        <div className={styles.details}>
          <p>📅 19 décembre 2025</p>
          <p>📍 Maison Cantonale, La Bastide</p>
          <p>🕖 Accueil à partir de 19h00</p>
        </div>
        <Link to="/" className={styles.btn}>Retour à l'accueil</Link>
      </div>
    </div>
  )
}

export default Confirmation