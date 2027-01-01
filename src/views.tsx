import { profile, education } from './content'
import Projects from './Projects'

const more = {'linkedin': 'https://www.linkedin.com/in/neha-rakesh-patil/', 'leetcode': 'https://leetcode.com/u/neharpatil25/', 'codeforces': 'https://codeforces.com/profile/neharpatil25'}
const Todo = ({ what }: { what: string }) => import.meta.env.DEV ? <p className="rounded border-2 border-dashed border-brown px-2 text-sm">Placeholder: add {what}.</p> : null
const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => <div className={`rounded-2xl border border-sage bg-paper p-5 shadow-xl ${className}`}>{children}</div>
const Title = ({ tag, children }: { tag: string; children: React.ReactNode }) => <header className="mb-3"><p className="text-sm font-bold uppercase tracking-widest text-brown">{tag}</p><h2 className="!m-0 !text-3xl">{children}</h2></header>

const About = () => <div className="grid rounded-2xl border-4 border-brown bg-paper shadow-xl sm:grid-cols-2 [perspective:1200px]">
  <div className="border-sage p-5 sm:border-r-2"><Title tag="Page one">About me</Title><p>{profile.about}</p><div className="mt-3"><Todo what="your personality and interests" /></div></div>
  <div className="page origin-left bg-paper p-5"><h3>What I make</h3><p>Mobile, desktop and AI projects, and a Unity game.</p><h3 className="mt-3">Beyond code</h3><p>Posters, social media creatives and branding for CSI DJSCE.</p><h3 className="mt-3">How I learn</h3><Todo what="how you learn and solve problems" /></div>
</div>

const timeline = [
  ['2022', 'Mahila Samiti English High School', 'Student', 'Ranked 3rd in Class 10 (SSC).'],
  ['May to June 2024', 'DCyber TechLab', 'Web Development Intern', 'Frontend UI work with HTML, CSS and JavaScript on a company website.'],
  ['2025 to 2026', 'Computer Society of India, DJSCE', 'Creative Co-Committee Member', 'Designed posters and branding for technical events.'],
  ['', 'HackOps Hackathon, DJS NSDS', '1st Runner-Up', ''],
]
const Timeline = () => <Card><Title tag="Calendar">My journey</Title><ol className="border-l-4 border-lavender">
  {timeline.map(([when, where, role, text]) => <li key={where} className="rise relative mb-3 pl-5"><span className="absolute -left-[10px] top-1 size-4 rounded-full bg-olive" />
    {when ? <p className="text-sm font-bold text-brown">{when}</p> : <Todo what="the hackathon date" />}<h3 className="leading-tight">{role}</h3><p className="text-sm font-bold">{where}</p><p>{text}</p></li>)}
</ol></Card>

const Education = () => <div><Card className="mb-3"><Title tag="Bookshelf">Education</Title></Card><ul className="space-y-3">
  {education.map(([name, info], i) => <li key={name} className={`rise rounded-r-2xl border border-l-[18px] border-sage bg-paper p-4 shadow-lg ${['border-l-olive', 'border-l-brown', 'border-l-lavender'][i % 3]}`}><h3 className="leading-snug">{name}</h3><p>{info}</p></li>)}</ul></div>

const skills: [string, string[]][] = [
  ['Programming languages', ['Python', 'Dart', 'Java', 'C++', 'JavaScript', 'PHP']],
  ['Web development', ['HTML', 'CSS', 'React', 'Node.js', 'REST APIs']],
  ['Mobile and apps', ['Flutter', 'Firebase']],
  ['AI and machine learning', ['TensorFlow/Keras', 'Scikit-learn', 'Computer Vision', 'AutoML', 'Explainable AI', 'Langflow']],
  ['Data tools', ['Pandas', 'Jupyter Notebook', 'Power BI']],
  ['Databases', ['Firestore', 'MySQL', 'Oracle', 'MongoDB', 'Supabase', 'PostgreSQL']],
  ['Design and creative', ['Figma', 'Canva', 'AutoCAD']],
  ['Tools and platforms', ['Git', 'GitHub', 'Docker', 'Unity']],
]
const Skills = () => <div className="rounded-2xl border-8 border-brown bg-[#d8bf98] p-3 shadow-xl"><Card className="!shadow-none"><Title tag="Workbench">Skills</Title>
  <div className="grid gap-x-4 gap-y-3 sm:grid-cols-2">{skills.map(([name, list]) => <div key={name} className="rise"><h3 className="!text-base">{name}</h3>
    <ul className="flex flex-wrap gap-1">{list.map(t => <li key={t} className="rounded-md border border-sage bg-cream px-2 text-sm">{t}</li>)}</ul></div>)}</div></Card></div>

// Add url to an item to show its certificate link
const awards: { name: string; by: string; note: string; url?: string }[] = [
  { name: '1st Runner-Up', by: 'HackOps Hackathon, DJS NSDS', note: 'Hackathon recognition.' },
  { name: 'Ranked 3rd, Class 10', by: 'Mahila Samiti English High School, 2022', note: 'Academic achievement.' },
  { name: '20 Skills Badges', by: 'Google, 2025', note: 'Skill badge collection.' },
  { name: 'CCNA: Introduction to Networks', by: 'Cisco Networking Academy, 2026', note: 'Networking certification.' },
  { name: 'Data Processing and Optimization with Generative AI', by: 'Microsoft via Coursera, 2026', note: 'Course completion.' },
  { name: 'Data Science Job Simulation', by: 'Forage, 2026', note: 'Job simulation.' },
]
const Awards = () => <Card><Title tag="Trophy shelf">Achievements</Title><ul className="grid gap-2 sm:grid-cols-2">
  {awards.map(a => <li key={a.name} className="rise rounded-xl border-t-4 border-[#D9B45B] bg-cream p-3"><h3 className="!text-base leading-tight">{a.name}</h3><p className="text-sm">{a.by}</p>
    <p className="text-sm text-brown">{a.note}</p>{a.url && <a href={a.url} target="_blank" rel="noreferrer">View certificate</a>}</li>)}</ul></Card>

const Contact = () => <div className="letter rounded-2xl border-2 border-brown bg-paper p-6 shadow-xl"><Title tag="You’ve got mail">Say hello</Title>
  <p>Thanks for visiting my workshop. I’d be glad to hear from you.</p>
  <a href={`mailto:${profile.email}`} className="mt-4 block rounded-full bg-olive px-4 py-2 text-center font-bold text-paper no-underline">Email me</a><p className="mt-2 text-center">{profile.email}</p>
  <ul className="mt-4 flex flex-wrap justify-center gap-4">{[['GitHub', profile.github], ['LinkedIn', more.linkedin], ['LeetCode', more.leetcode], ['Codeforces', more.codeforces]].filter(l => l[1]).map(([n, u]) => <li key={n}><a href={u} target="_blank" rel="noreferrer">{n}</a></li>)}</ul></div>

export const views: Record<string, () => React.ReactNode> = {
  '/projects': () => <Card><Title tag="At the desk">Projects</Title><Projects /></Card>,
  '/about': About, '/journey': Timeline, '/education': Education, '/skills': Skills, '/achievements': Awards, '/contact': Contact,
}
