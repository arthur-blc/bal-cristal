import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import styles from './Header.module.css'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <NavLink to="/" className={styles.logo}>Le Bal de Cristal</NavLink>

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
          <NavLink to="/" end className={({ isActive }) => isActive ? styles.linkActive : styles.link} onClick={() => setMenuOpen(false)}>Accueil</NavLink>
          <NavLink to="/programme" className={({ isActive }) => isActive ? styles.linkActive : styles.link} onClick={() => setMenuOpen(false)}>Programme</NavLink>
          <NavLink to="/billetterie" className={({ isActive }) => isActive ? styles.linkActive : styles.link} onClick={() => setMenuOpen(false)}>Billetterie</NavLink>
          <NavLink to="/infos" className={({ isActive }) => isActive ? styles.linkActive : styles.link} onClick={() => setMenuOpen(false)}>Infos pratiques</NavLink>
          <NavLink to="/billetterie" className={styles.reserveBtn} onClick={() => setMenuOpen(false)}>Réserver</NavLink>
        </nav>

        <button className={styles.burger} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>
    </header>
  )
}

export default Header