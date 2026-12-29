import styles from './Portfolio.module.css'
import ContactX from '../../components/ContactX/ContactX'
import { NAME, WORKS } from '../../data/portfolio'

// One name, and where it leads.
function Row({ name, link }) {
  // LABYRINT's tab has a name of its own, so the next project you click reuses it instead of opening one more.
  const target = link.includes('labyrintstudio.com') ? 'labyrint' : '_blank'
  return <li><a href={link} target={target}>{name}</a></li>
}

export default function Portfolio() {
  return (
    <main className={styles.page}>
      <h1 className={styles.spine}>{NAME}</h1>
      {/* The ids are kept from the old site, so links like /#contact still lead to the right place */}
      <section id="digital-experience">
        {/* The heading is only for screen readers */}
        <h2 className={styles.srOnly}>Works</h2>
        <ul>{WORKS.map((work) => <Row key={work.name} {...work} />)}</ul>
      </section>
      <ContactX />
    </main>
  )
}
