import { projects } from './content'

const meetingmind = {
  slug: 'meetingmind', name: 'MeetingMind', status: 'In development', stack: 'Next.js, TypeScript, Langflow, Groq, Prisma',
  repo: 'https://github.com/neharakeshpatil/Meeting-Mind',
  summary: 'A meeting assistant that transcribes audio and pulls out tasks, decisions and follow-ups.',
  details: 'Built on an open-source MeetingMind project by Misbah Syed.',
}
const all = [...projects, meetingmind]
// The first one is shown on the monitor, the rest are pinned to the board
export const showcase = ['kindkonnect', 'krishirakshak', 'meetingmind', 'flappy-bird'].map(s => all.find(p => p.slug === s)!)
export const findProject = (slug?: string) => all.find(p => p.slug === slug)

// Fill these in as you have them. Screenshots go in public/projects/
export type Extra = { image?: string; illustration?: boolean; problem?: string; solution?: string; role?: string; architecture?: string; screenshots?: string[]; learnings?: string; demo?: string }
export const everything = [...showcase, ...all.filter(p => !showcase.includes(p))]
export const extras: Record<string, Extra> = {
  // illustration: true marks drawn artwork. Remove it when you use a real screenshot.
  kindkonnect: { image: '/projects/kindkonnect.webp', illustration: true },
  krishirakshak: { image: '/projects/krishirakshak.webp', illustration: true },
  'flappy-bird': { image: '/projects/flappy-bird.webp', illustration: true },
  meetingmind: { image: '/projects/meetingmind.webp', illustration: true, solution: 'Built on an open-source MeetingMind project by Misbah Syed, using Langflow workflows to process meeting transcripts.' },
}
