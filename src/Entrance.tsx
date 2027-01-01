// Change these to move, resize or replace your character (percentages of the picture)
const character = { src: '/character.webp', alt: 'Neha waving hello', left: 25, bottom: 11, height: 46 }
export type Stage = 'outside' | 'opening' | 'entering' | 'inside'

export default function Entrance({ stage }: { stage: Stage }) {
  const zoom = stage === 'entering'
  return (
    <div className="absolute inset-0 z-10 overflow-hidden rounded-xl" style={{ containerType: 'inline-size' }}>
      <div className="absolute inset-0 transition duration-[1500ms] ease-in" style={{ transformOrigin: '50% 62%', transform: zoom ? 'scale(5)' : 'none', opacity: zoom ? 0 : 1 }}>
        <img src="/outside.webp" alt="The workshop from outside, with a green door" className="absolute inset-0 w-full" />
        <img src="/open.webp" alt="" className="absolute inset-0 w-full transition-opacity duration-700" style={{ opacity: stage === 'outside' ? 0 : 1 }} />
        <p className="absolute left-1/2 -translate-x-1/2 text-center font-display" style={{ top: '23.6%', width: '20%', fontSize: '1.6cqw', lineHeight: 1.2 }}>Neha’s Little Workshop</p>
        <img src={character.src} alt={character.alt} className="absolute transition-opacity duration-500"
          style={{ left: `${character.left}%`, bottom: `${character.bottom}%`, height: `${character.height}%`, opacity: stage === 'outside' ? 1 : 0 }} />
        {stage === 'outside' && <p className="absolute hidden rounded-2xl border-2 border-olive bg-paper p-3 md:block" style={{ left: '4%', top: '45%', width: '19%', fontSize: 'max(13px, 1.3cqw)' }}>
          Hi, I’m Neha. Come in and see what I’ve been making.</p>}
      </div>
    </div>
  )
}
