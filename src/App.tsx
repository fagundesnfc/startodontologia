import Header from './components/Header'
import Hero from './components/Hero'
import Sobre from './components/Sobre'
import Tratamentos from './components/Tratamentos'
import Resultados from './components/Resultados'
import Odontopediatria from './components/Odontopediatria'
import Depoimentos from './components/Depoimentos'
import Horarios from './components/Horarios'
import Pagamento from './components/Pagamento'
import CtaFinal from './components/CtaFinal'
import Footer from './components/Footer'
import WhatsAppFlutuante from './components/WhatsAppFlutuante'

export default function App() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:shadow-soft"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Sobre />
        <Tratamentos />
        <Resultados />
        <Odontopediatria />
        <Depoimentos />
        <section id="contato" aria-label="Contato, horários e pagamento" className="bg-white">
          <Horarios />
          <Pagamento />
        </section>
        <CtaFinal />
      </main>
      <Footer />
      <WhatsAppFlutuante />
    </>
  )
}
