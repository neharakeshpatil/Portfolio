// Replace artwork or tune the camera here. Points are fractions of a 16:9 picture.
export const art = { outside: '/outside.webp', open: '/open.webp', room: '/room.webp' }
export const character = { src: '/character.webp', alt: 'Neha waving hello', left: 25, bottom: 11, height: 46 }
export const door = { x: 0.5, y: 0.62 }
// The journey in order. focus: point in the room picture. screen: where it appears. side: where the text goes.
const stop = (path: string, label: string, fx: number, fy: number, sx: number, sy: number, zoom: number, side: 'left' | 'right') =>
  ({ path, label, focus: { x: fx, y: fy }, screen: { x: sx, y: sy }, zoom, side })
export const places = [
  stop('/projects', 'Projects', 0.53, 0.62, 0.74, 0.55, 1.6, 'left'),
  stop('/about', 'About me', 0.585, 0.68, 0.74, 0.62, 2, 'left'),
  stop('/journey', 'My journey', 0.33, 0.43, 0.23, 0.45, 2, 'right'),
  stop('/education', 'Education', 0.11, 0.55, 0.22, 0.5, 1.6, 'right'),
  stop('/skills', 'Skills', 0.84, 0.7, 0.75, 0.6, 1.8, 'left'),
  stop('/achievements', 'Achievements', 0.87, 0.3, 0.76, 0.42, 2, 'left'),
  stop('/contact', 'Contact', 0.945, 0.57, 0.78, 0.52, 2, 'left'),
]
export const paths = ['/', '/workshop', ...places.map(p => p.path)]
