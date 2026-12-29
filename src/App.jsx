import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import '@fontsource/cardo/latin-400.css'
import '@fontsource/cardo/latin-400-italic.css'
import Canvas from './pages/Canvas/Canvas'
import NotFound from './pages/NotFound/NotFound'

// The old case studies had addresses of their own. Somebody may still have a link to one, so it is sent on to the project here.
// Three of them have a new name.
const RENAMED = {
  'svea-vaccin': 'sveavaccin',
  'madreema-foundation': 'madreema',
  'blg-entertainement': 'blg-entertainment',
}

function OldProject() {
  const { slug } = useParams()
  // replace: the old address is not kept in the history, or Back would lead to it and be sent on again
  return <Navigate to={`/#works/${RENAMED[slug] ?? slug}`} replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Canvas />} />
        <Route path="digital-experience/:slug" element={<OldProject />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
