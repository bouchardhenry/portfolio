import { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import '@fontsource/cardo/latin-400.css'
import '@fontsource/cardo/latin-400-italic.css'
import styles from './Canvas.module.css'
import { ABOUT, CONTACT, LABYRINT } from '../../data/portfolio'
import { useWorks } from '../../data/useWorks'

function List({ rows }) {
  return (
    <ul>
      {rows.map(({ name, link }) => {
        const web = link.startsWith('http')            // mailto: and tel: open an app, not a tab
        // opener: LABYRINT gets to know which site opened it, so its cross can close the tab and you are back here
        const rel = link.startsWith(LABYRINT) ? 'opener' : 'noopener'
        return <li key={name}><a href={link} target={web ? '_blank' : undefined} rel={web ? rel : undefined}>{name}</a></li>
      })}
    </ul>
  )
}

// One sheet of paper: four short lines on the diagonals, and one thing in the middle.
// The address decides what is in the middle: nothing after it is the print, #works is the works. So Back works, and every part can be linked to.
export default function Canvas() {
  const works = useWorks()
  const navigate = useNavigate()
  const { hash } = useLocation()

  const parts = {
    '#about': <>{ABOUT.map((text) => <p key={text}>{text}</p>)}</>,
    '#works': <List rows={works} />,
    '#contact': <List rows={CONTACT} />,
  }
  const open = hash === '#digital-experience' ? '#works' : hash      // the old name, for links that are already out there
  const part = parts[open]

  useEffect(() => {
    const key = (e) => { if (e.key === 'Escape') navigate('/') }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [navigate])

  // A word on a diagonal. The one that is open leads back to the print.
  const corner = (to, place, words) => (
    <Link to={open === to ? '/' : to} className={`${styles.arm} ${styles[place]}`} aria-current={open === to || undefined}>{words}</Link>
  )

  return (
    <main className={`${styles.paper} ${part ? styles.isOpen : ''}`}>
      <h1 className={styles.srOnly}>Henry Bouchard, designer and developer</h1>
      <nav>
        {corner('#about', 'topLeft', <i>Henry Bouchard,</i>)}
        {corner('#works', 'topRight', 'Works')}
        <p className={`${styles.arm} ${styles.bottomLeft}`}>NOT A FINGERPRINT</p>
        {corner('#contact', 'bottomRight', <i>Contact.</i>)}
      </nav>
      <div className={styles.middle}>
        {part
          ? <section key={open} className={styles.part}>{part}</section>
          : <a className={styles.print} href={LABYRINT} target="labyrint" aria-label="LABYRINT, the studio"><img src="/canvas/labyrint.webp" alt="" width="560" height="560" /></a>}
      </div>
    </main>
  )
}
