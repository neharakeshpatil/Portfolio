import { extras } from './showcase'

export default function Shot({ slug, name, className = '', compact = false }: { slug: string; name: string; className?: string; compact?: boolean }) {
  const { image: src, illustration } = extras[slug] ?? {}
  return src
    ? <span className={`relative block w-full overflow-hidden ${className}`}><img src={src} alt={illustration ? `Illustration for ${name}` : `${name} screenshot`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        {illustration && !compact && <span className="absolute bottom-1 right-1 rounded bg-paper/90 px-2 text-xs">Illustration</span>}</span>
    : <span className={`flex w-full flex-col items-center justify-center border-2 border-dashed border-brown bg-[repeating-linear-gradient(45deg,#F5F0E6_0_10px,#ebe4d6_10px_20px)] text-center ${className}`}>
        {!compact && <span className="font-display">{name}</span>}<span className="text-xs">{compact ? 'Placeholder' : 'Placeholder: screenshot needed'}</span></span>
}
