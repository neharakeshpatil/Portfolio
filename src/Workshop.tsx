import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Entrance, { type Stage } from './Entrance'
import { hotspots } from './hotspots'
import { panelFor } from './panels'

const seen = () => { try { return sessionStorage.getItem('entered') === 'yes' } catch { return false } }
const button = 'cursor-pointer rounded-full border-2 border-olive px-5 py-2 font-bold shadow-md'

export default function Workshop() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const open = pathname !== '/'
  const panel = open ? panelFor(pathname) : null
  const [stage, setStage] = useState<Stage>(open || seen() ? 'inside' : 'outside')
  const heading = useRef<HTMLHeadingElement>(null)
  const last = useRef('')

  useEffect(() => { if (open) setStage('inside') }, [open])
  useEffect(() => {
    if (stage === 'inside') { try { sessionStorage.setItem('entered', 'yes') } catch { /* storage blocked */ } }
    if (stage !== 'opening' && stage !== 'entering') return
    const t = setTimeout(() => setStage(stage === 'opening' ? 'entering' : 'inside'), stage === 'opening' ? 800 : 1500)
    return () => clearTimeout(t)
  }, [stage])
  useEffect(() => {
    if (!open) { document.querySelector<HTMLElement>(`[data-spot="${last.current}"]`)?.focus(); return }
    last.current = '/' + pathname.split('/')[1]
    heading.current?.focus()
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') navigate('/') }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [pathname, open, navigate])

  const inside = stage === 'inside'
  const enter = () => setStage(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'inside' : 'opening')

  return (
    <main className="relative flex min-h-0 flex-1 flex-col items-center justify-center overflow-hidden p-2">
      <h1 className="sr-only">Neha’s Little Workshop</h1>
      <div inert={open} className={`w-full transition ${open ? 'brightness-75 blur-[2px]' : ''}`} style={{ maxWidth: 'max(320px, calc((100dvh - 170px) * 16 / 9))' }}>
        <div className="relative overflow-hidden rounded-xl">
          <img src="/room.webp" alt="A cozy illustrated studio" width={1344} height={756} className="block w-full" />
          <span aria-hidden className="lamp" style={{ left: '24%', top: '55%' }} />
          <span aria-hidden className="lamp" style={{ left: '41%', top: '55%' }} />
          {inside && hotspots.map(({ label, to, box: [left, top, width, height], at }) => (
            <Link key={to} to={to} data-spot={to} style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
              className="group absolute hidden rounded-xl border-2 border-transparent hover:border-paper hover:bg-paper/20 focus-visible:border-olive md:block">
              <span className={`absolute left-1/2 ${at} -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border-2 border-sage bg-paper px-3 font-bold shadow-md transition group-hover:scale-110 group-hover:bg-lavender`}>{label}</span>
            </Link>))}
          {!inside && <Entrance stage={stage} />}
        </div>
        <nav aria-label="Room" className={`mt-3 grid grid-cols-2 gap-2 md:hidden ${inside ? '' : 'invisible'}`}>
          {hotspots.map(s => <Link key={s.to} to={s.to} className="rounded-xl border-2 border-sage bg-paper p-2 text-center no-underline">{s.label}</Link>)}
        </nav>
      </div>

      {!open && <div className="mt-2 flex gap-3">
        {stage === 'outside' && <button type="button" onClick={enter} className={`${button} bg-olive text-paper`}>Enter the Workshop</button>}
        <button type="button" onClick={() => setStage(inside ? 'outside' : 'inside')} className={`${button} bg-paper`}>{inside ? 'Replay entrance' : 'Skip'}</button>
      </div>}

      {panel && <>
        <div className="absolute inset-0" onClick={() => navigate('/')} />
        <section role="dialog" aria-labelledby="panel-title" className="panel fixed inset-0 z-20 overflow-y-auto bg-paper p-6 md:absolute md:left-auto md:w-[min(30rem,45%)] md:border-l-2 md:border-sage md:shadow-2xl">
          <div className="mb-4 flex justify-end">
            <Link to="/" className={`${button} no-underline`}><span className="md:hidden">Back</span><span className="hidden md:inline">Close</span></Link>
          </div>
          <h2 id="panel-title" ref={heading} tabIndex={-1} className="!mt-0">{panel.title}</h2>
          <div key={pathname}>{panel.body}</div>
        </section></>}
    </main>
  )
}
