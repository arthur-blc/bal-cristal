import styles from './Programme.module.css'

const timeline = [
  { time: '19h00', title: 'Accueil des invités', desc: 'Vestiaire, cocktail de bienvenue et séance photos', highlight: false },
  { time: '19h30', title: 'Ouverture officielle', desc: 'Discours de bienvenue et lancement de la soirée', highlight: false },
  { time: '20h00', title: 'Dîner', desc: 'Buffet gastronomique et début de la musique d\'ambiance', highlight: false },
  { time: '21h30', title: 'Ouverture du bal', desc: 'Première danse et animation DJ', highlight: true },
  { time: '22h30', title: 'Animations', desc: 'Photobooth, tombola avec cadeaux à gagner et danse', highlight: true },
  { time: '00h00', title: 'Moment slow de Noël', desc: 'Un moment magique pour clôturer cette soirée en beauté', highlight: true },
  { time: '01h00', title: 'Clôture de l\'événement', desc: 'Fin de la soirée et sortie des invités', highlight: false },
]

function Programme() {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Programme de la soirée</h1>
        <p>Découvrez le déroulement de cette soirée exceptionnelle</p>
      </div>

      <div className={styles.timeline}>
        <div className={styles.line} />
        {timeline.map((item, i) => (
          <div key={i} className={`${styles.item} ${i % 2 === 0 ? styles.itemLeft : styles.itemRight}`}>
            <div className={styles.itemDot} />
            <div className={`${styles.itemCard} ${item.highlight ? styles.itemCardHighlight : ''}`}>
              <span className={`${styles.time} ${item.highlight ? styles.timeHighlight : ''}`}>
                🕐 {item.time}
              </span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.highlights}>
        <h3>Moments phares de la soirée</h3>
        <div className={styles.highlightGrid}>
          <div><span>21h30</span><p>Ouverture du bal</p></div>
          <div><span>22h30</span><p>Animations & Tombola</p></div>
          <div><span>00h00</span><p>Slow de Noël</p></div>
        </div>
      </div>
    </div>
  )
}

export default Programme