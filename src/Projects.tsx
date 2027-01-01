import { useState } from 'react'
import { Link } from 'react-router-dom'
import Shot from './Shot'
import { showcase } from './showcase'

export default function Projects() {
  const [pick, setPick] = useState(showcase[0].slug)
  const main = showcase.find(p => p.slug === pick)!
  const rest = showcase.slice(1)
  return <>
    <Link to={`/projects/${main.slug}`} className="block no-underline">
      <span className="block rounded-2xl border-[10px] border-[#333D33] bg-paper [@media(max-height:780px)]:flex">
        <Shot slug={main.slug} name={main.name} className="h-[clamp(7rem,22dvh,16rem)] rounded-t-md [@media(max-height:780px)]:h-auto [@media(max-height:780px)]:min-h-28 [@media(max-height:780px)]:w-2/5" />
        <span className="block flex-1 px-4 py-2">
          <span className="flex flex-wrap items-center justify-between gap-2"><span className="font-display text-2xl">{main.name}</span>
            <span className="rounded-full bg-lavender px-3 text-sm font-bold">{main.status}</span></span>
          <span className="block leading-snug">{main.summary}</span>
        </span>
      </span>
      <span aria-hidden className="mx-auto block h-3 w-16 bg-[#333D33]" /><span aria-hidden className="mx-auto mb-3 block h-2 w-40 rounded-full bg-[#333D33]" />
    </Link>
    <ul aria-label="More projects" onPointerLeave={e => { if (e.pointerType === 'mouse') setPick(showcase[0].slug) }} className="grid grid-cols-1 gap-3 rounded-2xl border-8 border-brown bg-[#d8bf98] p-3 sm:grid-cols-3">
      {rest.map((p, i) => <li key={p.slug} className="flex">
        <Link to={`/projects/${p.slug}`} onPointerEnter={() => setPick(p.slug)} onFocus={() => setPick(p.slug)} className={`relative flex w-full flex-col gap-1 bg-paper p-2 pt-3 no-underline shadow-md hover:bg-lavender/40 ${i === 1 ? 'sm:rotate-1' : 'sm:-rotate-1'}`}>
          <span aria-hidden className="absolute -top-1.5 left-1/2 size-3 rounded-full bg-olive" />
          <Shot compact slug={p.slug} name={p.name} className="h-[clamp(3.5rem,8dvh,7rem)]" />
          <span className="font-display leading-tight">{p.name}</span>
          <span className="text-sm leading-snug">{p.summary}</span>
        </Link></li>)}
    </ul>
  </>
}
