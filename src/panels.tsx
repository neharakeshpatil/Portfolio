import { Link } from 'react-router-dom'
import { profile, education, experience, skills, achievements } from './content'
import { everything } from './showcase'

const card = 'rounded-2xl border border-sage bg-cream/50 p-4'
const Rows = ({ items }: { items: string[][] }) =>
  <ul className="space-y-3">{items.map(([a, b]) => <li key={a} className={card}><h3>{a}</h3><p className="mt-1">{b}</p></li>)}</ul>

const ProjectList = () => <ul className="space-y-4">{everything.map(p =>
  <li key={p.slug}><Link to={`/projects/${p.slug}`} className={`${card} block border-l-8 no-underline hover:bg-lavender/40`}>
    <span className="block font-display text-xl">{p.name}</span><span className="block">{p.summary}</span>
    <span className="mt-2 block text-sm font-bold">{p.status}</span></Link></li>)}</ul>

export const sections = {
  about: { title: 'About me', body: <p>{profile.about}</p> },
  projects: { title: 'Projects', body: <ProjectList /> },
  education: { title: 'Education and learning', body: <Rows items={education} /> },
  skills: { title: 'Skills and technologies', body: <Rows items={skills} /> },
  achievements: { title: 'Achievements and certifications', body: <ul className="space-y-3">{achievements.map(a => <li key={a} className={card}>{a}</li>)}</ul> },
  journey: { title: 'Journey and experience', body: <Rows items={experience} /> },
  contact: { title: 'Contact', body: <p><a href={`mailto:${profile.email}`}>{profile.email}</a><br /><a href={profile.github}>GitHub profile</a></p> },
}

