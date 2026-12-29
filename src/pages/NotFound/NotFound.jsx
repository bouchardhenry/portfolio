import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import styles from './NotFound.module.css'

export default function NotFound() {
  useEffect(() => { document.title = 'Not a page | Henry Bouchard' }, [])
  return (
    <main className={styles.page}>
      <h1>NOT A PAGE</h1>
      <Link to="/"><i>Back to Henry Bouchard.</i></Link>
    </main>
  )
}
