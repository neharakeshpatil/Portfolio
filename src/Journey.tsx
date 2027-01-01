import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { animate, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom'
import { art, character, door, places, paths as stops } from './scenes'
import { profile } from './content'
import { views } from './views'
import { extras, showcase } from './showcase'

const WIDE = '(min-width: 1100px) and (min-height: 620px)'
const ease = (t: number) => t * t * t * (t * (6 * t - 15) + 10)
const curve = (a: number, via: number, b: number, t: number) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * via + t * t * b
const part = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)))

function useMedia(query: string) {
  const [match, set] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const m = window.matchMedia(query)
    const change = () => set(m.matches)
    m.addEventListener('change', change)
    return () => m.removeEventListener('change', change)
  }, [query])
  return match
}

// Placeholder foreground layer: it moves faster than the room, which gives depth
const Leaves = () => (
  <svg viewBox="0 0 200 200" className="h-full w-full">
    <path d="M200 0 Q150 30 120 85" fill="none" stroke="#485548" strokeWidth="3" />
    {[[178, 14, 20], [158, 30, 80], [160, 48, -10], [138, 54, 70], [141, 74, 0], [121, 82, 45], [188, 42, -35]].map(([x, y, r]) =>
      <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="11" ry="22" transform={`rotate(${r} ${x} ${y})`} fill="#6f8062" stroke="#485548" />)}
  </svg>
)

function Fit({ max, children }: { max: number; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [k, setK] = useState(1)
  useLayoutEffect(() => {
    const el = ref.current!
    const check = () => setK(Math.min(1, Math.max(0.7, (max - 24) / el.offsetHeight)))
    const watch = new ResizeObserver(check)
    watch.observe(el); check()
    return () => watch.disconnect()
  }, [max])
  return <div ref={ref} className="w-full shrink-0" style={{ scale: k }}>{children}</div>
}

export default function Journey() {
  const reduce = useReducedMotion()
  const wide = useMedia(WIDE) && !reduce
  const { pathname } = useLocation()
  const navType = useNavigationType()
  const navigate = useNavigate()
  const refs = useRef<(HTMLElement | null)[]>([])
  const stage = useRef<HTMLDivElement>(null)
  const size = useRef({ W: 1, H: 1, w: 1, h: 1, tops: [0] as number[] })
  const flying = useRef<{ stop: () => void } | null>(null)
  const mounted = useRef(false)

  const top = (i: number) => (refs.current[i]?.getBoundingClientRect().top ?? 0) + window.scrollY - (document.querySelector('header')?.offsetHeight ?? 0)

  function go(i: number, instant = false) {
    flying.current?.stop()
    const to = i === 0 ? 0 : top(i)
    const jump = (v: number) => window.scrollTo({ top: v, behavior: 'instant' })
    if (instant || reduce) return jump(to)
    flying.current = animate(window.scrollY, to, { duration: 2.6, ease: 'easeInOut', onUpdate: jump, onComplete: () => { flying.current = null } })
  }

  // The visitor can always take over from an automatic move
  useEffect(() => {
    const stop = () => { flying.current?.stop(); flying.current = null }
    const events = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const
    events.forEach(e => window.addEventListener(e, stop, { passive: true }))
    history.scrollRestoration = 'manual'
    return () => { stop(); events.forEach(e => window.removeEventListener(e, stop)) }
  }, [])

  // Menu, direct links, Back and Forward move to a stop
  useEffect(() => {
    const first = !mounted.current
    mounted.current = true
    if (!first && navType === 'REPLACE') return
    go(Math.max(0, stops.indexOf(pathname)), first)
  }, [pathname, navType])

  const { scrollY } = useScroll()
  const smooth = useSpring(scrollY, { stiffness: 200, damping: 40 })
  const camera = useTransform(() => {
    const y = smooth.get(), { tops, H } = size.current
    let c = 0
    for (let i = 0; i < tops.length - 1; i++) c += ease(part(y, tops[i] + H * [0.1, 0.9, 0.5][Math.min(i, 2)], tops[i + 1]))
    return c
  })
  const [at, setAt] = useState(-1)
  const [height, setHeight] = useState(700)

  useLayoutEffect(() => {
    if (!wide) return
    const measure = () => {
      const W = stage.current!.clientWidth, H = stage.current!.clientHeight, w = Math.min(W, H * 16 / 9)
      size.current = { W, H, w, h: w * 9 / 16, tops: stops.map((_, i) => top(i)) }
      setHeight(H)
      stage.current!.style.setProperty('--w', `${w}px`)
    }
    measure()
    smooth.jump(window.scrollY)
    const watch = new ResizeObserver(measure)
    watch.observe(document.body)
    return () => watch.disconnect()
  }, [wide])

  const transform = (z: number, fx: number, fy: number, tx: number, ty: number) => {
    const { W, H, w, h } = size.current
    const fit = (pos: number, len: number, room: number) => len <= room ? (room - len) / 2 : Math.min(0, Math.max(room - len, pos))
    return `translate(${fit(tx * W - fx * w * z, w * z, W)}px, ${fit(ty * H - fy * h * z, h * z, H)}px) scale(${z})`
  }
  const room = useTransform(camera, c => {
    if (c < 1) return transform(1.12 - 0.12 * part(c, 0.5, 1), 0.5, 0.5, 0.5, 0.5)
    const views = [{ zoom: 1, focus: { x: 0.5, y: 0.5 }, screen: { x: 0.5, y: 0.5 } }, ...places]
    const i = Math.min(views.length - 2, Math.floor(c - 1)), t = c - 1 - i, a = views[i], b = views[i + 1]
    const mix = (p: number, q: number, lift = 0) => curve(p, (p + q) / 2 + lift, q, t)
    return transform(mix(a.zoom, b.zoom, i ? -0.35 : 0), mix(a.focus.x, b.focus.x), mix(a.focus.y, b.focus.y, -0.06), mix(a.screen.x, b.screen.x), mix(a.screen.y, b.screen.y))
  })
  const outside = useTransform(camera, c => transform(1 + 4 * ease(part(c, 0.3, 0.9)), door.x, door.y, 0.5, door.y))
  const outsideFade = useTransform(camera, [0.55, 0.85], [1, 0])
  const outsideShow = useTransform(camera, c => c < 0.86 ? 'visible' : 'hidden')
  const doorOpen = useTransform(camera, [0.02, 0.3], [0, 1])
  const avatar = useTransform(camera, [0.15, 0.4], [1, 0])
  const hint = useTransform(camera, [0.85, 1, 1.15], [0, 1, 0])
  const near = useTransform(camera, c => `translate(${6 * part(c, 1, 2)}%, ${-4 * part(c, 1, 2)}%) scale(${1 + 0.45 * part(c, 0.6, 2)})`)
  // a panel shows only while the camera rests at its stop
  useMotionValueEvent(camera, 'change', c => setAt(Math.abs(c - Math.round(c)) < 0.015 ? Math.round(c) : -1))

  // Keep the address in step with what is on screen
  useMotionValueEvent(scrollY, 'change', y => {
    if (flying.current) return
    const mid = y + window.innerHeight / 2
    const here = stops[stops.reduce((found, _, i) => mid >= top(i) ? i : found, 0)]
    if (here !== window.location.pathname) navigate(here, { replace: true })
  })

  const button = 'cursor-pointer rounded-full border-2 border-olive bg-olive px-5 py-2 font-bold text-paper shadow-md'
  const layer = 'absolute left-0 top-0 aspect-video w-(--w) origin-top-left'
  const welcome = <>
    <p className="mb-3">Hi, I’m Neha. Come in and see what I’ve been making.</p>
    <button type="button" className={button} onClick={() => go(1)}>Enter the Workshop</button>
  </>

  if (!wide) return (
    <main className="mx-auto w-full max-w-2xl px-4">
      <section ref={el => { refs.current[0] = el }} className="py-4 text-center">
        <h1>Neha’s Little Workshop</h1>
        <img src={art.outside} alt="The workshop entrance" className="aspect-[4/3] w-full rounded-2xl object-cover" />
        <div className="mt-3 flex items-center gap-3">
          <img src={character.src} alt={character.alt} className="h-64" />
          <div className="rounded-2xl border-2 border-olive bg-paper p-4 text-left">{welcome}
            <p className="mt-3 flex gap-3"><a href={profile.resumeUrl || '/resume.pdf'}>Resume</a><a href={profile.github}>GitHub</a></p></div>
        </div>
      </section>
      <section ref={el => { refs.current[1] = el }} className="py-8">
        <h2>Step inside</h2><img src={art.room} alt="The illustrated studio" className="aspect-square w-full rounded-2xl object-cover" />
      </section>
      {places.map((p, i) => { const View = views[p.path]; return (
        <section key={p.path} ref={el => { refs.current[i + 2] = el }} aria-label={p.label} className="py-6">
          <div className="mb-3 aspect-[16/9] overflow-hidden rounded-2xl"><img src={art.room} alt="" loading="lazy" className="h-full w-full object-cover" style={{ transformOrigin: `${p.focus.x * 100}% ${p.focus.y * 100}%`, scale: p.zoom * 1.2 }} /></div>
          <View />
        </section>) })}
    </main>
  )

  return (
    <main className="relative">
      <div ref={stage} className="sticky top-(--nav) h-[calc(100dvh-var(--nav))] overflow-hidden">
        <motion.div aria-hidden className={layer} style={{ transform: room }}><img src={art.room} alt="" className="w-full" />
          {extras[showcase[0].slug]?.image && <img src={extras[showcase[0].slug].image} alt="" className="absolute left-[55.3%] top-[53%] h-[10.1%] w-[8.9%] object-cover" />}
        </motion.div>
        <motion.div aria-hidden className="pointer-events-none absolute -right-6 -top-6 size-56 origin-top-right" style={{ transform: near }}><Leaves /></motion.div>
        <motion.div className="pointer-events-none absolute inset-0 bg-cream" style={{ opacity: outsideFade, visibility: outsideShow }}>
          <motion.div className={layer} style={{ transform: outside, containerType: 'inline-size' }}>
            <img src={art.outside} alt="The workshop from outside, with a green door" className="absolute w-full" />
            <motion.img src={art.open} alt="" className="absolute w-full" style={{ opacity: doorOpen }} />
            <p className="absolute left-1/2 top-[23.6%] w-1/5 -translate-x-1/2 text-center font-display text-[1.6cqw] leading-tight">Neha’s Little Workshop</p>
            <motion.img src={character.src} alt={character.alt} className="absolute"
              style={{ left: `${character.left}%`, bottom: `${character.bottom}%`, height: `${character.height}%`, opacity: avatar }} />
            <motion.div style={{ opacity: avatar }} className="pointer-events-auto absolute bottom-[17%] left-[4.5%] w-[19.5%] rounded-2xl border-2 border-olive bg-paper p-[1cqw] text-[length:max(12px,1.15cqw)] leading-snug">
              <p className="font-display text-[1.35em]">Neha’s Little Workshop</p>
              <p className="my-2">Hi, I’m Neha. Come in and see what I’ve been making.</p>
              <button type="button" onClick={() => go(1)} className="w-full cursor-pointer rounded-full bg-olive px-2 py-1.5 font-bold text-paper">Enter the Workshop</button>
              <p className="mt-2 flex justify-center gap-3"><a href={profile.resumeUrl || '/resume.pdf'} target="_blank" rel="noreferrer">Resume</a><a href={profile.github}>GitHub</a></p>
            </motion.div>
          </motion.div>
        </motion.div>
        <motion.p style={{ opacity: hint }} className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-paper px-5 py-2 font-bold shadow-md">Scroll to explore</motion.p>
        {places.map((p, i) => { const View = views[p.path], on = at === i + 2; return (
          <div key={p.path} className={`pointer-events-none absolute inset-y-0 flex w-[45%] max-w-[46rem] items-center ${p.side === 'left' ? 'left-[2%]' : 'right-[2%]'}`}>
            <Fit max={height}>
              <section aria-label={p.label} data-on={on} onFocus={() => { if (!on) go(i + 2) }}
                className={`panel transition duration-500 ${on ? 'pointer-events-auto opacity-100 delay-150' : 'translate-y-3 opacity-0 [&_*]:!pointer-events-none'}`}><View /></section>
            </Fit>
          </div>) })}
      </div>

      <div className="pointer-events-none relative -mt-[calc(100dvh-var(--nav))]">
        <section ref={el => { refs.current[0] = el }} aria-label="Entrance" className="flex h-[calc(100dvh-var(--nav))] items-end p-6">
          <h1 className="sr-only">Neha’s Little Workshop</h1>
        </section>
        <div className="h-[60dvh]" />
        <section ref={el => { refs.current[1] = el }} aria-label="The workshop" className="h-[170dvh]" />
        {places.map((p, i) => <section key={p.path} ref={el => { refs.current[i + 2] = el }} aria-hidden className={i === places.length - 1 ? 'h-[calc(100dvh-var(--nav))]' : 'h-[140dvh]'} />)}
      </div>
    </main>
  )
}
