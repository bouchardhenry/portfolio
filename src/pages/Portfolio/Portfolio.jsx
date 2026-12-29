import styles from './Portfolio.module.css'
import PixelLogo from '../../components/PixelLogo/PixelLogo'
import { NAME, CONTACT, LABYRINT } from '../../data/portfolio'
import { useWorks } from '../../data/useWorks'

// One name, and where it leads.
function Row({ name, link }) {
  // Only web addresses open in a new tab: a mailto: link should not leave an empty tab behind.
  // LABYRINT's tab has a name of its own, so the next project you click reuses it instead of opening one more.
  const target = link.includes('labyrintstudio.com') ? 'labyrint' : link.startsWith('http') ? '_blank' : undefined
  return <li><a href={link} target={target}>{name}</a></li>
}

// Both lists look the same, so they share one component. The heading is only for screen readers:
// on the screen, the air between the lists shows where one ends and the next begins.
function List({ id, title, rows }) {
  return (
    <section id={id}>
      <h2 className={styles.srOnly}>{title}</h2>
      <ul>{rows.map((row) => <Row key={row.name} {...row} />)}</ul>
    </section>
  )
}

export default function Portfolio() {
  const works = useWorks()
  return (
    <main className={styles.page}>
      <h1 className={styles.spine}>{NAME}</h1>
      {/* The ids are kept from the old site, so links like /#contact still lead to the right place */}
      <List id="digital-experience" title="Works" rows={works} />
      <List id="contact" title="Contact" rows={CONTACT} />
      <PixelLogo href={LABYRINT} />
    </main>
  )
}
