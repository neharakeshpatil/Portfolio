import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { profile } from './content'
import { views } from './views'
import { paths } from './scenes'
import Journey from './Journey'
import ProjectPage from './ProjectPage'
import './index.css'

const Overview = () => <main className="mx-auto w-full max-w-2xl px-4 py-10">
  <h1>{profile.name}</h1><p className="text-xl">{profile.tagline}</p>
  <p className="mt-3">{profile.about}</p>
  {paths.slice(2).filter(p => p !== '/about').map(p => { const View = views[p]; return <section key={p} id={p.slice(1)} className="mt-8 scroll-mt-20"><View /></section> })}
  <p className="mt-6">Also built: <Link to="/projects/cinemagic">Cinemagic</Link>, a movie ticket booking app.</p>
</main>

function App() {
  const { pathname } = useLocation()
  const journey = paths.includes(pathname)
  useEffect(() => { if (journey) return
    const target = location.hash && document.getElementById(location.hash.slice(1))
    if (target) target.scrollIntoView(); else window.scrollTo(0, 0) }, [pathname, journey])
  const resume = profile.resumeUrl || '/resume.pdf'
  useEffect(() => {
    const page = pathname.split('/').pop()?.replace(/-/g, ' ')
    document.title = `${page && page !== 'workshop' ? page[0].toUpperCase() + page.slice(1) + ' · ' : ''}Neha’s Little Workshop`
  }, [pathname])
  return <div className="[--nav:4rem]">
    <header className="sticky top-0 z-30 flex min-h-(--nav) items-center border-b border-sage bg-paper">
      <nav aria-label="Main" className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-1 text-[0.95rem] gap-y-1 px-4 py-2">
        <Link to="/" className="mr-auto font-display text-xl no-underline">Neha’s Little Workshop</Link>
        {['Workshop:/workshop', ...paths.slice(2).map(p => `${p[1].toUpperCase()}${p.slice(2)}:${p}`), 'Overview:/overview'].map(s => { const [label, to] = s.split(':')
          return <NavLink key={to} to={to} className={({ isActive }) => `rounded-full px-3 py-1 no-underline ${isActive ? 'bg-lavender' : ''}`}>{label}</NavLink> })}
        <a href={resume} target="_blank" rel="noreferrer">Resume</a><a href={profile.github}>GitHub</a>
      </nav>
    </header>
    <Routes>
      <Route path="/overview" element={<Overview />} />
      {paths.map(path => <Route key={path} path={path} element={<Journey />} />)}
      <Route path="/projects/:slug" element={<ProjectPage />} />
      <Route path="*" element={<main className="px-4 py-10"><h1>Page not found</h1><Link to="/workshop">Back to the workshop</Link></main>} />
    </Routes>
  </div>
}
createRoot(document.getElementById('root')!).render(<StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>)
