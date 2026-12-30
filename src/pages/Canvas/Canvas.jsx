import { useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import styles from './Canvas.module.css'
import { ABOUT, CONTACT, LABYRINT } from '../../data/portfolio'
import { useWorks } from '../../data/useWorks'

// How to reach me: links that leave the page
function Contact() {
  return (
    <ul>
      {CONTACT.map(({ name, link }) => {
        const web = link.startsWith('http')            // mailto: and tel: open an app, not a tab
        return <li key={name}><a href={link} target={web ? '_blank' : undefined} rel={web ? 'noopener' : undefined}>{name}</a></li>
      })}
    </ul>
  )
}

// The names. One with something to show opens it here on the paper, the others are only names.
function Works({ works }) {
  return (
    <ul>
      {works.map(({ name, slug }) => (
        <li key={name}>{slug ? <Link to={`#works/${slug}`}>{name}</Link> : <span>{name}</span>}</li>
      ))}
    </ul>
  )
}

// One project: where you are, its picture or film, and a few words. It comes from LABYRINT, and nothing leads away from here.
function Project({ work: { name, text, image, film } }) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches      // asked for less motion: then the still stays
  return (
    <article className={styles.project}>
      {/* The way back, one step at a time. The last one is where you are, so it is the heading and not a link. */}
      <nav className={styles.crumbs} aria-label="Breadcrumb">
        <Link to="/">Henry Bouchard</Link> / <Link to="#works">Works</Link> / <h2 aria-current="page" tabIndex={-1}>{name}</h2>
      </nav>
      {film
        // muted and playsInline: without them a phone doesn't let a film start by itself
        ? <video className={styles.picture} src={film} poster={image} autoPlay={!calm} muted loop playsInline aria-label={`${name}, a film of the work`} />
        : <img className={styles.picture} src={image} alt={`${name}, a picture of the work`} />}
      <p>{text}</p>
    </article>
  )
}

// One sheet of paper: four short lines on the diagonals, and one thing in the middle.
// The address decides what is in the middle: nothing after it is the print,
// #works is the names, and #works/newly is one of them. So Back works, and every part can be linked to.
export default function Canvas() {
  const { works, waiting } = useWorks()
  const navigate = useNavigate()
  const { hash } = useLocation()

  const parts = {
    '#about': (
      <>
        {ABOUT.map((text) => <p key={text}>{text}</p>)}
        <img className={styles.portrait} src="/canvas/henry-bouchard.webp" alt="Henry Bouchard, half in the light and half in the shadow" width="480" height="480" />
      </>
    ),
    '#works': <Works works={works} />,
    '#contact': <Contact />,
    // The same labyrinth, printed like a thumb. The words say it isn't one.
    '#fingerprint': <img className={styles.print} src="/canvas/thumb.webp" alt="A labyrinth that looks like a fingerprint" width="480" height="480" />,
  }
  const work = works.find(({ slug }) => slug && hash === `#works/${slug}`)
  // The address asks for a project, but LABYRINT hasn't answered yet: an empty sheet, and not the names for a blink
  const blank = waiting && !work && hash.startsWith('#works/')
  // The old name of Works, and a project we don't have (or don't have yet): show the names
  const open = hash === '#digital-experience' || hash.startsWith('#works/') ? '#works' : hash
  const part = work ? <Project work={work} /> : parts[open]
  const up = work ? '#works' : '/'                     // one step back: from a project to the names, from the names to the print

  useEffect(() => {
    const key = (e) => { if (e.key === 'Escape') navigate(up) }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [navigate, up])

  // The tab says where you are, and so does the history
  const title = work?.name ?? { '#about': 'About', '#works': 'Works', '#contact': 'Contact', '#fingerprint': 'Not a fingerprint' }[open]
  useEffect(() => { document.title = title ? `${title} | Henry Bouchard` : 'Henry Bouchard' }, [title])

  // The link you pressed disappears when a project opens, and the keyboard would start over from the top of the page.
  // So we carry the focus along: to the name of the project, and on the way back to that same project in the list.
  const middle = useRef(null)
  const last = useRef(hash)                            // where we were. A ref remembers something without drawing the page again
  useEffect(() => {
    if (last.current === hash) return                  // the first time: nobody has pressed anything yet
    const goal = work ? 'h2' : `a[href$="${last.current}"]`
    if (work || (hash === '#works' && last.current.startsWith('#works/'))) middle.current.querySelector(goal)?.focus()
    last.current = hash
  }, [hash, work])

  // A word on a diagonal. The one that is open leads one step back.
  const corner = (to, place, words) => (
    <Link to={open === to ? up : to} className={`${styles.arm} ${styles[place]}`} aria-current={open === to || undefined}>{words}</Link>
  )

  return (
    <main className={`${styles.paper} ${part ? styles.isOpen : ''} ${work || blank ? styles.hasProject : ''}`}>
      <h1 className={styles.srOnly}>Henry Bouchard, designer and developer</h1>
      {/* With a project open the corners are hidden, and the breadcrumb leads the way instead */}
      <nav className={styles.corners}>
        {corner('#about', 'topLeft', <i>Henry Bouchard,</i>)}
        {corner('#works', 'topRight', 'Works')}
        {corner('#fingerprint', 'bottomLeft', 'NOT A FINGERPRINT')}
        {corner('#contact', 'bottomRight', <i>Contact.</i>)}
      </nav>
      <div ref={middle} className={styles.middle}>
        {!blank && (part
          ? <section key={work?.slug ?? open} className={styles.part}>{part}</section>
          : <a className={styles.print} href={LABYRINT} target="labyrint" aria-label="LABYRINT, the studio"><img src="/canvas/labyrint.webp" alt="" width="560" height="560" /></a>)}
      </div>
    </main>
  )
}
