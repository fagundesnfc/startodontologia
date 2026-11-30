type Props = { className?: string; claro?: boolean }

/**
 * Logo da Start recriado em SVG (dente estilizado + ícone de "play").
 * Para usar o logo oficial, substitua este componente por
 * <img src={`${import.meta.env.BASE_URL}logo.svg`} ... /> após trocar public/logo.svg.
 */
export default function Logo({ className = '', claro = false }: Props) {
  const cor = claro ? '#FFFFFF' : '#2B2D33'
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 64 64" className="h-10 w-10 shrink-0" aria-hidden>
        <path
          d="M16 8C8 8 6 16 7 24c1 8 5 12 7 22 1 8 3 12 6 12 4 0 4-10 6-16 1-3 3-4 6-4s5 1 6 4c2 6 2 16 6 16 3 0 5-4 6-12 2-10 6-14 7-22 1-8-1-16-9-16-6 0-10 3-16 3S22 8 16 8Z"
          fill="none"
          stroke={cor}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M27 17.5v15l12-7.5-12-7.5Z" fill={cor} stroke={cor} strokeWidth="2" strokeLinejoin="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-2xl font-semibold tracking-wide ${claro ? 'text-white' : 'text-grafite'}`}>
          Start
        </span>
        <span className={`mt-0.5 text-[0.65rem] tracking-[0.12em] ${claro ? 'text-white/75' : 'text-grafite-500'}`}>
          Clínica Odontológica
        </span>
      </span>
    </span>
  )
}
