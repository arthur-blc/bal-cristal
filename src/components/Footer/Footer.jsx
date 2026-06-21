import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© 2025 Le Bal de Cristal — Bordeaux</p>
      <p className={styles.sub}>Maison Cantonale, La Bastide · 19 décembre 2025</p>
    </footer>
  )
}

export default Footer