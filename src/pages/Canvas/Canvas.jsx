import { useEffect, useRef, useState } from 'react'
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

// A film that plays by itself has to be possible to stop. The whole picture is the button, and a small word says what it does.
function Film({ film, image, seen }) {
  const video = useRef(null)
  const [playing, setPlaying] = useState(false)        // the film tells us itself (onPlay, onPause), so the word is always true
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches      // asked for less motion: then it waits for you to press play
  const toggle = () => (video.current.paused ? video.current.play().catch(() => {}) : video.current.pause())
  return (
    <button type="button" className={styles.film} onClick={toggle} aria-label={`${playing ? 'Pause' : 'Play'} the film. ${seen}`}>
      {/* muted and playsInline: without them a phone doesn't let a film start by itself */}
      <video ref={video} className={styles.picture} src={film} poster={image} autoPlay={!calm} muted loop playsInline
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <span aria-hidden="true">{playing ? 'Pause' : 'Play'}</span>
    </button>
  )
}

// One project: where you are, its picture or film, and a few words. It comes from LABYRINT, and nothing leads away from here.
function Project({ work: { name, text, image, film, seen } }) {
  const words = seen ?? `A picture of ${name}`         // LABYRINT describes its pictures. If one lacks a description, the name has to do
  return (
    <article className={styles.project}>
      {/* The way back, one step at a time. The last one is where you are, so it is the heading and not a link. */}
      <nav className={styles.crumbs} aria-label="Breadcrumb">
        <Link to="/">Henry Bouchard</Link> / <Link to="#works">Works</Link> / <h2 aria-current="page" tabIndex={-1}>{name}</h2>
      </nav>
      {film
        ? <Film film={film} image={image} seen={words} />
        : <img className={styles.picture} src={image} alt={words} />}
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
    // hash: only when something is open. On the front page it would add a step to the history that leads nowhere, and Back would seem stuck.
    const key = (e) => { if (e.key === 'Escape' && hash) navigate(up) }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [navigate, up, hash])

  // The tab says where you are, and so does the history
  const title = work?.name ?? { '#about': 'About', '#works': 'Works', '#contact': 'Contact', '#fingerprint': 'Not a fingerprint' }[open]
  useEffect(() => { document.title = title ? `${title} | Henry Bouchard` : 'Henry Bouchard' }, [title])

  // The link you pressed disappears when a project opens, and the keyboard would start over from the top of the page.
  // So we carry the focus along: to the name of the project, on the way back to that same project in the list,
  // and from anywhere to the front page, to the corner you came in by.
  const paper = useRef(null)
  const last = useRef(hash)                            // where we were. A ref remembers something without drawing the page again
  useEffect(() => {
    if (last.current === hash) return                  // the first time: nobody has pressed anything yet
    const [section] = last.current.split('/')          // '#works/newly' -> '#works'
    let goal
    if (work) goal = 'article h2'
    else if (hash === '#works' && section === '#works') goal = `section a[href$="${last.current}"]`
    else if (!hash && document.activeElement === document.body) goal = `a[href$="${section}"]`       // body: nothing has the focus
    if (goal) paper.current.querySelector(goal)?.focus()
    last.current = hash
  }, [hash, work])

  // A word on a diagonal. The one that is open leads one step back.
  const corner = (to, place, words) => (
    <Link to={open === to ? up : to} className={`${styles.arm} ${styles[place]}`} aria-current={open === to || undefined}>{words}</Link>
  )

  return (
    <main ref={paper} className={`${styles.paper} ${part ? styles.isOpen : ''} ${work || blank ? styles.hasProject : ''}`}>
      <h1 className={styles.srOnly}>Henry Bouchard, designer and developer</h1>
      {/* With a project open the corners are hidden, and the breadcrumb leads the way instead */}
      <nav className={styles.corners}>
        {corner('#about', 'topLeft', <i>Henry Bouchard,</i>)}
        {corner('#works', 'topRight', 'Works')}
        {corner('#fingerprint', 'bottomLeft', 'NOT A FINGERPRINT')}
        {corner('#contact', 'bottomRight', <i>Contact.</i>)}
      </nav>
      <div className={styles.middle}>
        {!blank && (part
          ? <section key={work?.slug ?? open} className={styles.part}>{part}</section>
          : <a className={styles.print} href={LABYRINT} target="labyrint" aria-label="LABYRINT, the studio"><img src="/canvas/labyrint.webp" alt="" width="560" height="560" /></a>)}
      </div>
    </main>
  )
}
