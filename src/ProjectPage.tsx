import { Link, useParams } from 'react-router-dom'
import { docs } from './docs'
import Shot from './Shot'
import { everything, extras, findProject } from './showcase'

const Missing = ({ what }: { what: string }) => !import.meta.env.DEV ? null : <p className="rounded-lg border-2 border-dashed border-brown p-3"><strong>Placeholder:</strong> add {what}.</p>
const Part = ({ title, show = true, children }: { title: string; show?: unknown; children: React.ReactNode }) => (show || import.meta.env.DEV) && <section><h2>{title}</h2>{children}</section>

export default function ProjectPage() {
  const p = findProject(useParams().slug)
  if (!p) return <main className="mx-auto max-w-2xl px-4 py-10"><h1>Project not found</h1><Link to="/projects">Back to projects</Link></main>
  const x = extras[p.slug] ?? {}
  const next = everything[(everything.findIndex(q => q.slug === p.slug) + 1) % everything.length]
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <Link to="/projects">Back to the workshop</Link>
      <h1 className="mt-6">{p.name}</h1>
      <p className="mb-4 inline-block rounded-full bg-lavender px-3 font-bold">{p.status}</p>
      <Shot slug={p.slug} name={p.name} className="h-64 rounded-2xl" />
      <Part title="Overview"><p>{p.summary}</p></Part>
      <Part title="The problem" show={x.problem}>{x.problem ? <p>{x.problem}</p> : <Missing what="the problem this solves" />}</Part>
      <Part title="Solution and approach"><p>{x.solution ?? p.details}</p></Part>
      <Part title="My role and contribution" show={x.role}>{x.role ? <p>{x.role}</p> : <Missing what="what you built yourself" />}</Part>
      <Part title="Technology"><ul className="flex flex-wrap gap-2">{p.stack.split(', ').map(t => <li key={t} className="rounded-md border border-sage bg-paper px-3">{t}</li>)}</ul></Part>
      <Part title="How it works" show={x.architecture}>{x.architecture ? <img src={x.architecture} alt={`${p.name} workflow diagram`} className="w-full" /> : <Missing what="an architecture or workflow diagram" />}</Part>
      <Part title="Screenshots" show={x.screenshots?.length}>{x.screenshots?.length ? <div className="grid gap-3 sm:grid-cols-2">{x.screenshots.map((s, i) => <img key={s} src={s} alt={`${p.name} screen ${i + 1}`} loading="lazy" className="rounded-lg" />)}</div> : <Missing what="screenshots or a short demo" />}</Part>
      <Part title="Challenges and learnings" show={x.learnings}>{x.learnings ? <p>{x.learnings}</p> : <Missing what="one challenge and what you learned" />}</Part>
      <Part title="Links"><p className="flex flex-wrap gap-4">
        {p.repo && <a href={p.repo} target="_blank" rel="noreferrer">GitHub code</a>}
        {x.demo && <a href={x.demo} target="_blank" rel="noreferrer">Live demo</a>}
        {docs[p.slug]?.map(d => <a key={d.url} href={d.url} target="_blank" rel="noreferrer">{d.label}</a>)}
        {!p.repo && !x.demo && !docs[p.slug] && <span>No public links yet.</span>}
      </p></Part>
      <p className="mt-10 border-t border-sage pt-4 text-right"><Link to={`/projects/${next.slug}`}>Next project: {next.name}</Link></p>
    </main>
  )
}
