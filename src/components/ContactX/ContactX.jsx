import styles from './ContactX.module.css'
import PixelLogo from '../PixelLogo/PixelLogo'
import { CONTACT, LABYRINT } from '../../data/portfolio'

// How to reach me, as an X: four arms of text, and the way into LABYRINT where they meet.
export default function ContactX() {
  const { email, phone, line, links } = CONTACT
  return (
    <section id="contact" className={styles.box}>
      <h2 className={styles.srOnly}>Contact</h2>
      <div className={styles.x}>
        <a className={`${styles.arm} ${styles.topLeft}`} href={`mailto:${email}`}>{email}</a>
        {/* tel: wants the number without spaces, so they are taken away here. On the screen they stay. */}
        <a className={`${styles.arm} ${styles.topRight}`} href={`tel:${phone.replaceAll(' ', '')}`}>{phone}</a>
        <PixelLogo href={LABYRINT} />
        <p className={`${styles.arm} ${styles.bottomLeft}`}>{line}</p>
        <div className={`${styles.arm} ${styles.bottomRight}`}>
          {links.map(({ name, link }) => (
            <a key={name} href={link} target="_blank" rel="noopener">{name}</a>
          ))}
        </div>
      </div>
    </section>
  )
}
