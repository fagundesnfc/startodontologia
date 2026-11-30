import { useCallback, useId, useRef, useState, type PointerEvent } from 'react'
import Imagem from './Imagem'

type Img = { src: string; alt: string }
type Props = { antes: Img; depois: Img; titulo: string; className?: string }

/** Slider arrastável de comparação "antes x depois" (mouse, toque e teclado) */
export default function ComparadorAntesDepois({ antes, depois, titulo, className = '' }: Props) {
  const [pos, setPos] = useState(50)
  const ref = useRef<HTMLDivElement>(null)
  const arrastando = useRef(false)
  const id = useId()

  const atualizar = useCallback((clientX: number) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const p = ((clientX - r.left) / r.width) * 100
    setPos(Math.min(100, Math.max(0, p)))
  }, [])

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    arrastando.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    atualizar(e.clientX)
  }
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (arrastando.current) atualizar(e.clientX)
  }
  const onUp = () => {
    arrastando.current = false
  }

  return (
    <div
      ref={ref}
      className={`relative select-none overflow-hidden bg-cinza ${className}`}
      style={{ touchAction: 'pan-y' }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      <Imagem
        src={depois.src}
        alt={depois.alt}
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Imagem
          src={antes.src}
          alt={antes.alt}
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </div>

      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-grafite/80 px-3 py-1 text-xs font-semibold text-white">
        Antes
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-petroleo px-3 py-1 text-xs font-semibold text-white">
        Depois
      </span>

      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }} aria-hidden>
        <div className="absolute inset-y-0 -ml-px w-0.5 bg-white shadow" />
        <div className="absolute top-1/2 -ml-5 -mt-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-grafite shadow-soft">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </div>
      </div>

      <label htmlFor={id} className="sr-only">
        Comparar antes e depois: {titulo}
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        value={Math.round(pos)}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-valuetext={`${Math.round(pos)}% mostrando o antes`}
        className="peer absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        onPointerDown={(e) => e.stopPropagation()}
        style={{ pointerEvents: 'none' }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] ring-petroleo ring-offset-2 peer-focus-visible:ring-2" />
    </div>
  )
}
