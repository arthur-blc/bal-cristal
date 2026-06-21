import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './Billetterie.module.css'

function Billetterie() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ prenom: '', nom: '', email: '', billets: 1 })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const total = form.billets * 40

  const validate = () => {
    const errs = {}
    if (form.prenom.length < 2) errs.prenom = 'Prénom trop court'
    if (form.nom.length < 2) errs.nom = 'Nom trop court'
    if (!form.email.includes('@')) errs.email = 'Email invalide'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      navigate('/confirmation')
    }, 1500)
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Réservez vos billets</h1>
        <p>Rejoignez-nous pour une soirée inoubliable</p>
      </div>

      <div className={styles.eventCard}>
        <div className={styles.eventItem}><span>📅</span><div><p>Date</p><strong>19 décembre 2025</strong></div></div>
        <div className={styles.eventItem}><span>🕖</span><div><p>Horaires</p><strong>19h00 - 01h00</strong></div></div>
        <div className={styles.eventItem}><span>📍</span><div><p>Lieu</p><strong>Maison Cantonale</strong></div></div>
      </div>

      <div className={styles.grid}>
        <form className={styles.form} onSubmit={handleSubmit}>
          <h2>🎟 Informations de réservation</h2>

          <div className={styles.row}>
            <div className={styles.field}>
              <label>Prénom *</label>
              <input
                type="text"
                placeholder="Votre prénom"
                value={form.prenom}
                onChange={e => setForm({ ...form, prenom: e.target.value })}
                className={errors.prenom ? styles.inputError : ''}
              />
              {errors.prenom && <span className={styles.error}>{errors.prenom}</span>}
            </div>
            <div className={styles.field}>
              <label>Nom *</label>
              <input
                type="text"
                placeholder="Votre nom"
                value={form.nom}
                onChange={e => setForm({ ...form, nom: e.target.value })}
                className={errors.nom ? styles.inputError : ''}
              />
              {errors.nom && <span className={styles.error}>{errors.nom}</span>}
            </div>
          </div>

          <div className={styles.field}>
            <label>Email *</label>
            <input
              type="email"
              placeholder="votre.email@exemple.com"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              className={errors.email ? styles.inputError : ''}
            />
            {errors.email && <span className={styles.error}>{errors.email}</span>}
            <span className={styles.hint}>Votre billet sera envoyé à cette adresse</span>
          </div>

          <div className={styles.field}>
            <label>Nombre de billets *</label>
            <input
              type="number"
              min="1"
              max="10"
              value={form.billets}
              onChange={e => setForm({ ...form, billets: parseInt(e.target.value) || 1 })}
            />
            <span className={styles.hint}>Maximum 10 billets par réservation</span>
          </div>

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? 'Réservation en cours...' : `Réserver pour ${total}€`}
          </button>
        </form>

        <div className={styles.sidebar}>
          <div className={styles.summary}>
            <h3>Récapitulatif</h3>
            <div className={styles.summaryRow}><span>Prix unitaire</span><span>40€</span></div>
            <div className={styles.summaryRow}><span>Nombre de billets</span><span>{form.billets}</span></div>
            <div className={styles.summaryTotal}><span>Total</span><span>{total}€</span></div>
          </div>

          <div className={styles.infoBox}>
            <p>ℹ️ <strong>Billetterie ouverte</strong><br />Du 28 novembre au 12 décembre 2025</p>
            <p><strong>Places limitées</strong><br />Seulement 200 billets disponibles</p>
          </div>

          <div className={styles.infoBox}>
            <p>🔒 <strong>Simulation de paiement</strong><br />Projet de démonstration — aucun paiement réel</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Billetterie