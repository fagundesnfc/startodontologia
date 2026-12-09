import { useState } from 'react'
import { clinica } from '../data/clinica'
import { IconeCheck, IconeCopiar, IconePix } from './Icones'
import Reveal from './Reveal'

export async function copiar(texto: string) {
  try {
    await navigator.clipboard.writeText(texto)
    return true
  } catch {
    // fallback para navegadores sem Clipboard API
    const ta = document.createElement('textarea')
    ta.value = texto
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  }
}

export default function Pagamento() {
  const [copiado, setCopiado] = useState(false)

  const onCopiar = async () => {
    if (await copiar(clinica.pix)) {
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2500)
    }
  }

  return (
    <div className="pb-16 sm:pb-24">
      <div className="container-site">
        <Reveal className="card flex flex-col gap-6 border border-grafite/5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-petroleo-light text-petroleo">
              <IconePix className="h-6 w-6" />
            </span>
            <div>
              <h2 className="font-display text-xl font-semibold">Formas de pagamento</h2>
              <ul className="mt-2 flex flex-wrap gap-2" aria-label="Formas de pagamento aceitas">
                {clinica.formasPagamento.map((f) => (
                  <li key={f} className="rounded-full bg-petroleo-light px-3 py-1 text-sm font-medium text-petroleo-dark">
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm">
                <span className="text-grafite-500">Chave Pix: </span>
                <code className="rounded-lg bg-offwhite px-2 py-1 font-sans font-semibold tracking-wide">{clinica.pix}</code>
              </p>
            </div>
          </div>
          <div className="flex flex-col items-stretch gap-2 sm:items-end">
            <button type="button" onClick={onCopiar} className={copiado ? 'btn bg-green-700 text-white' : 'btn-primario'}>
              {copiado ? <IconeCheck className="h-5 w-5" /> : <IconeCopiar className="h-5 w-5" />}
              {copiado ? 'Chave copiada!' : 'Copiar chave Pix'}
            </button>
            <span role="status" aria-live="polite" className="text-center text-xs text-green-700 sm:text-right">
              {copiado ? 'Chave Pix copiada para a área de transferência.' : ''}
            </span>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
