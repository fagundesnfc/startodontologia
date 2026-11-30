import { useEffect, useState } from 'react'
import { clinica, horarios } from '../data/clinica'
import { IconeLocal, IconeRelogio, IconeTelefone } from './Icones'
import Reveal from './Reveal'

const DIAS: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }

/** Dia da semana e minutos desde a meia-noite no fuso de São Paulo */
function agoraEmSaoPaulo() {
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date())
  const get = (t: string) => partes.find((p) => p.type === t)?.value ?? '0'
  return { dia: DIAS[get('weekday')] ?? 0, minutos: Number(get('hour')) * 60 + Number(get('minute')) }
}

const paraMin = (h: string) => {
  const [hh, mm] = h.split(':').map(Number)
  return hh * 60 + mm
}

export function useStatusFuncionamento() {
  const [agora, setAgora] = useState(agoraEmSaoPaulo)
  useEffect(() => {
    const t = setInterval(() => setAgora(agoraEmSaoPaulo()), 60_000)
    return () => clearInterval(t)
  }, [])
  const hoje = horarios.find((h) => h.dia === agora.dia)
  const aberto =
    !!hoje?.abre && !!hoje.fecha && agora.minutos >= paraMin(hoje.abre) && agora.minutos < paraMin(hoje.fecha)
  return { diaAtual: agora.dia, aberto }
}

export default function Horarios() {
  const { diaAtual, aberto } = useStatusFuncionamento()

  return (
    <div className="section pb-10 sm:pb-12">
      <div className="container-site">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Horários e localização</span>
          <h2 className="titulo">Venha nos visitar em Guaianazes</h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="card flex flex-col gap-6 bg-offwhite p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
                <IconeRelogio className="h-5 w-5 text-petroleo" />
                Horário de funcionamento
              </h3>
              <span
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                  aberto ? 'bg-green-100 text-green-800' : 'bg-red-50 text-red-700'
                }`}
                aria-live="polite"
              >
                <span className={`h-2 w-2 rounded-full ${aberto ? 'animate-pulse bg-green-600' : 'bg-red-600'}`} aria-hidden />
                {aberto ? 'Aberto agora' : 'Fechado agora'}
              </span>
            </div>

            <table className="w-full text-sm">
              <caption className="sr-only">Horário de funcionamento da clínica</caption>
              <tbody>
                {horarios.map((h) => {
                  const hoje = h.dia === diaAtual
                  return (
                    <tr
                      key={h.dia}
                      className={hoje ? 'bg-white font-semibold text-grafite shadow-card' : 'text-grafite-700'}
                      aria-current={hoje ? 'date' : undefined}
                    >
                      <th scope="row" className="rounded-l-xl px-3 py-2.5 text-left font-[inherit]">
                        {h.nome}
                        {hoje && <span className="ml-2 rounded-full bg-petroleo px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-white">Hoje</span>}
                      </th>
                      <td className="rounded-r-xl px-3 py-2.5 text-right tabular-nums">
                        {h.abre ? `${h.abre} – ${h.fecha}` : 'Fechado'}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>

            <div className="space-y-3 border-t border-grafite/10 pt-6 text-sm">
              <p className="flex gap-3">
                <IconeLocal className="mt-0.5 h-5 w-5 shrink-0 text-petroleo" />
                <span>
                  {clinica.endereco.rua} – {clinica.endereco.bairro}
                  <br />
                  {clinica.endereco.cidade} – {clinica.endereco.uf}, {clinica.endereco.cep}
                </span>
              </p>
              <p className="flex gap-3">
                <IconeTelefone className="h-5 w-5 shrink-0 text-petroleo" />
                <a href={`tel:${clinica.telefoneE164}`} className="hover:text-petroleo">
                  {clinica.telefone}
                </a>
              </p>
            </div>

            <a href={clinica.comoChegar} target="_blank" rel="noopener noreferrer" className="btn-primario">
              <IconeLocal className="h-5 w-5" />
              Como chegar
            </a>
          </Reveal>

          <Reveal delay={100} className="card min-h-[320px] overflow-hidden">
            <iframe
              title={`Mapa: ${clinica.endereco.completo}`}
              src={clinica.mapaEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[320px] w-full border-0"
              allowFullScreen
            />
          </Reveal>
        </div>
      </div>
    </div>
  )
}
