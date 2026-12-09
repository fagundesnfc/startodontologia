import { aparelhosInfantis, clinica } from '../data/clinica'
import { IconeWhatsApp } from './Icones'
import Imagem from './Imagem'
import Reveal from './Reveal'

const destaques = [
  { emoji: '🎨', titulo: 'A criança escolhe', texto: 'Time do coração, princesa, cores favoritas… o aparelho fica com a cara dela.' },
  { emoji: '🤝', titulo: 'Sem pressa e sem medo', texto: 'Consulta no ritmo da criança, com explicações em linguagem que ela entende.' },
  { emoji: '🦷', titulo: 'Crescimento saudável', texto: 'O aparelho ortopédico orienta o desenvolvimento da arcada desde cedo.' },
]

export default function Odontopediatria() {
  return (
    <section id="odontopediatria" className="section relative overflow-hidden bg-white">
      <div aria-hidden className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-amber-100/70 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-petroleo-light blur-3xl" />

      <div className="container-site relative">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <span className="eyebrow">Atendimento infantil</span>
            <h2 className="titulo">
              Aparelho com o tema que a criança <span className="text-petroleo">mais gosta</span>
            </h2>
            <p className="mt-4 leading-relaxed text-grafite-700">
              Nossa equipe tem facilidade e experiência no atendimento de crianças, com uma consulta pensada
              para deixá-las à vontade. Os aparelhos ortopédicos são personalizados: a criança escolhe o tema,
              participa do tratamento e cria uma relação positiva com o dentista desde cedo.
            </p>
            <ul className="mt-8 space-y-4">
              {destaques.map((d) => (
                <li key={d.titulo} className="flex gap-4 rounded-2xl bg-offwhite p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-card" aria-hidden>
                    {d.emoji}
                  </span>
                  <span>
                    <strong className="block font-display font-semibold">{d.titulo}</strong>
                    <span className="text-sm text-grafite-700">{d.texto}</span>
                  </span>
                </li>
              ))}
            </ul>
            <a href={clinica.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-8">
              <IconeWhatsApp className="h-5 w-5" />
              Agendar consulta infantil
            </a>
          </Reveal>

          <ul className="grid grid-cols-2 gap-4 sm:gap-5">
            {aparelhosInfantis.map((a, i) => (
              <Reveal
                as="li"
                key={a.src}
                delay={i * 100}
                className={`overflow-hidden rounded-3xl bg-offwhite shadow-card ${i === 0 ? 'row-span-2' : ''}`}
              >
                <figure className="flex h-full flex-col">
                  <Imagem
                    src={a.src}
                    alt={a.alt}
                    width={400}
                    height={i === 0 ? 720 : 340}
                    className={`w-full flex-1 object-cover object-center ${i === 0 ? 'aspect-[9/16] sm:aspect-auto' : 'aspect-[4/5]'}`}
                  />
                  <figcaption className="px-4 py-3 text-xs font-medium text-grafite-700 sm:text-sm">{a.legenda}</figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
