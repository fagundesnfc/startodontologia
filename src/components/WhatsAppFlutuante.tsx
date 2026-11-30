import { clinica } from '../data/clinica'
import { IconeWhatsApp } from './Icones'

export default function WhatsAppFlutuante() {
  return (
    <a
      href={clinica.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar avaliação pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_10px_30px_-6px_rgba(37,211,102,0.6)] transition hover:scale-105 hover:bg-whatsapp-dark sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
    >
      <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-whatsapp opacity-25 [animation-duration:2.5s]" />
      <IconeWhatsApp className="relative h-7 w-7 sm:h-8 sm:w-8" />
    </a>
  )
}
