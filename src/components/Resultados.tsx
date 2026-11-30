import { useEffect, useMemo, useRef, useState } from 'react'
import { categoriasResultado, resultados, type CategoriaResultado, type Resultado } from '../data/clinica'
import ComparadorAntesDepois from './ComparadorAntesDepois'
import { IconeExpandir, IconeFechar, IconeSetaDir, IconeSetaEsq } from './Icones'
import Imagem from './Imagem'
import Reveal from './Reveal'

type Filtro = 'Todos' | CategoriaResultado

export default function Resultados() {
  const [filtro, setFiltro] = useState<Filtro>('Todos')
  const [aberto, setAberto] = useState<number | null>(null)

  const lista = useMemo(
    () => (filtro === 'Todos' ? resultados : resultados.filter((r) => r.categoria === filtro)),
    [filtro],
  )

  return (
    <section id="resultados" className="section bg-cinza/60">
      <div className="container-site">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Antes e depois</span>
          <h2 className="titulo">Resultados reais de pacientes da Start</h2>
          <p className="mt-4 text-grafite-700">
            Toque em uma foto para ampliar. Nos casos com slider, arraste para comparar o antes e o depois.
          </p>
        </Reveal>

        <div role="group" aria-label="Filtrar resultados por categoria" className="mt-10 flex flex-wrap justify-center gap-2">
          {(['Todos', ...categoriasResultado.filter((c) => resultados.some((r) => r.categoria === c))] as Filtro[]).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filtro === c}
              onClick={() => setFiltro(c)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                filtro === c ? 'bg-grafite text-white shadow-card' : 'bg-white text-grafite-700 hover:text-petroleo'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((r, i) => (
            <li key={r.titulo + r.categoria} className="card overflow-hidden">
              {r.tipo === 'foto' ? (
                <button
                  type="button"
                  onClick={() => setAberto(i)}
                  className="group relative block w-full text-left"
                  aria-label={`Ampliar: ${r.titulo}`}
                >
                  <Imagem
                    src={r.src}
                    alt={r.alt}
                    width={480}
                    height={853}
                    className="aspect-[9/16] w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-grafite opacity-0 shadow transition group-hover:opacity-100 group-focus-visible:opacity-100">
                    <IconeExpandir className="h-4 w-4" />
                  </span>
                </button>
              ) : (
                <div className="relative">
                  <ComparadorAntesDepois antes={r.antes} depois={r.depois} titulo={r.titulo} className="aspect-[3/4] w-full" />
                  <button
                    type="button"
                    onClick={() => setAberto(i)}
                    aria-label={`Ampliar comparação: ${r.titulo}`}
                    className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-grafite shadow hover:bg-white"
                  >
                    <IconeExpandir className="h-4 w-4" />
                  </button>
                </div>
              )}
              <div className="flex items-center justify-between gap-3 px-5 py-4">
                <h3 className="font-display font-semibold">{r.titulo}</h3>
                <span className="shrink-0 rounded-full bg-petroleo-light px-3 py-1 text-xs font-medium text-petroleo-dark">
                  {r.categoria}
                </span>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-center text-xs text-grafite-500">
          Resultados variam de paciente para paciente. Imagens publicadas com autorização.
        </p>
      </div>

      {aberto !== null && lista[aberto] && (
        <Lightbox itens={lista} indice={aberto} onMudar={setAberto} onFechar={() => setAberto(null)} />
      )}
    </section>
  )
}

function Lightbox({
  itens,
  indice,
  onMudar,
  onFechar,
}: {
  itens: Resultado[]
  indice: number
  onMudar: (i: number) => void
  onFechar: () => void
}) {
  const item = itens[indice]
  const fecharRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const anterior = () => onMudar((indice - 1 + itens.length) % itens.length)
  const proximo = () => onMudar((indice + 1) % itens.length)

  useEffect(() => {
    const focoAnterior = document.activeElement as HTMLElement | null
    fecharRef.current?.focus()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
      focoAnterior?.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onFechar()
      else if (e.key === 'ArrowLeft' && !(e.target instanceof HTMLInputElement)) anterior()
      else if (e.key === 'ArrowRight' && !(e.target instanceof HTMLInputElement)) proximo()
      else if (e.key === 'Tab' && dialogRef.current) {
        // mantém o foco dentro do lightbox
        const focaveis = dialogRef.current.querySelectorAll<HTMLElement>('button, input')
        const primeiro = focaveis[0]
        const ultimo = focaveis[focaveis.length - 1]
        if (e.shiftKey && document.activeElement === primeiro) {
          e.preventDefault()
          ultimo.focus()
        } else if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault()
          primeiro.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-titulo"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-grafite/90 p-4 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onFechar()}
    >
      <figure className="relative flex max-h-full w-full max-w-lg flex-col">
        <div className="overflow-hidden rounded-3xl bg-white">
          {item.tipo === 'foto' ? (
            <img
              src={item.src}
              alt={item.alt}
              className="max-h-[75vh] w-full object-contain object-center"
            />
          ) : (
            <ComparadorAntesDepois
              key={item.titulo}
              antes={item.antes}
              depois={item.depois}
              titulo={item.titulo}
              className="aspect-[3/4] max-h-[75vh] w-full"
            />
          )}
        </div>
        <figcaption className="mt-4 flex items-center justify-between gap-4 text-white">
          <span>
            <span id="lightbox-titulo" className="block font-display text-lg font-semibold">
              {item.titulo}
            </span>
            <span className="text-sm text-white/70">
              {item.categoria} · {indice + 1} de {itens.length}
            </span>
          </span>
          {itens.length > 1 && (
            <span className="flex gap-2">
              <button type="button" onClick={anterior} aria-label="Resultado anterior" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 hover:bg-white/25">
                <IconeSetaEsq className="h-5 w-5" />
              </button>
              <button type="button" onClick={proximo} aria-label="Próximo resultado" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 hover:bg-white/25">
                <IconeSetaDir className="h-5 w-5" />
              </button>
            </span>
          )}
        </figcaption>
        <button
          ref={fecharRef}
          type="button"
          onClick={onFechar}
          aria-label="Fechar"
          className="absolute -top-2 right-0 flex h-11 w-11 -translate-y-full items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:-right-14 sm:top-0 sm:translate-y-0"
        >
          <IconeFechar className="h-6 w-6" />
        </button>
      </figure>
    </div>
  )
}
