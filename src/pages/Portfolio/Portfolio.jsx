import styles from './Portfolio.module.css'
import ContactX from '../../components/ContactX/ContactX'
import { NAME, LABYRINT } from '../../data/portfolio'
import { useWorks } from '../../data/useWorks'

// One name, and where it leads: always in a new tab.
// opener: LABYRINT gets to know which site opened it, so its cross can close the tab and you are back here.
// noopener: other sites don't need to know that, so they are not told.
function Row({ name, link }) {
  const rel = link.startsWith(LABYRINT) ? 'opener' : 'noopener'
  return <li><a href={link} target="_blank" rel={rel}>{name}</a></li>
}

export default function Portfolio() {
  const works = useWorks()
  return (
    <main className={styles.page}>
      <h1 className={styles.spine}>{NAME}</h1>
      {/* The ids are kept from the old site, so links like /#contact still lead to the right place */}
      <section id="digital-experience">
        {/* The heading is only for screen readers */}
        <h2 className={styles.srOnly}>Works</h2>
        <ul>{works.map((work) => <Row key={work.name} {...work} />)}</ul>
      </section>
      <ContactX />
    </main>
  )
}
