/**
 * Dados centralizados da Start Clínica Odontológica.
 * Edite este arquivo para atualizar textos, contatos, horários,
 * tratamentos, galeria de resultados e depoimentos do site.
 */

const base = import.meta.env.BASE_URL

/** Monta o caminho de uma imagem em public/images respeitando o base do Vite */
export const img = (arquivo: string) => `${base}images/${arquivo}`

export const clinica = {
  nome: 'Start Clínica Odontológica',
  nomeCurto: 'Start',
  responsavel: 'Dra. Débora Santos',
  profissao: 'Cirurgiã-Dentista',
  cro: 'CROSP 132717',

  telefone: '(11) 94072-5901',
  telefoneE164: '+5511940725901',
  whatsapp:
    'https://wa.me/5511940725901?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.',

  instagramDra: {
    url: 'https://www.instagram.com/startdradebora',
    usuario: '@startdradebora',
  },
  instagramClinica: {
    url: 'https://www.instagram.com/startodontologia',
    usuario: '@startodontologia',
  },

  endereco: {
    rua: 'Planície dos Goitacases, 585',
    bairro: 'Guaianazes',
    cidade: 'São Paulo',
    uf: 'SP',
    cep: '08451-110',
    completo: 'Planície dos Goitacases, 585 – Guaianazes, São Paulo – SP, 08451-110',
  },
  comoChegar: 'https://maps.app.goo.gl/3GLKaJZMUkYCa4JQ8',
  mapaEmbed:
    'https://www.google.com/maps?q=Plan%C3%ADcie+dos+Goitacases,+585+-+Guaianazes,+S%C3%A3o+Paulo+-+SP,+08451-110&output=embed',
  avaliarGoogle:
    'https://search.google.com/local/writereview?placeid=ChIJx8zn6XZlzpQR_sDPMmBwm9U',

  pix: '4981569100170',
  formasPagamento: ['Pix', 'Crédito', 'Débito', 'Dinheiro'],
} as const

/**
 * Horário de funcionamento. `dia` segue o padrão do JavaScript:
 * 0 = domingo, 1 = segunda ... 6 = sábado. `null` = fechado.
 */
export type Horario = {
  dia: number
  nome: string
  abre: string | null
  fecha: string | null
}

export const horarios: Horario[] = [
  { dia: 1, nome: 'Segunda-feira', abre: '08:30', fecha: '18:30' },
  { dia: 2, nome: 'Terça-feira', abre: '08:30', fecha: '18:30' },
  { dia: 3, nome: 'Quarta-feira', abre: '08:30', fecha: '18:30' },
  { dia: 4, nome: 'Quinta-feira', abre: '08:30', fecha: '18:30' },
  { dia: 5, nome: 'Sexta-feira', abre: '08:30', fecha: '18:30' },
  { dia: 6, nome: 'Sábado', abre: '08:30', fecha: '14:30' },
  { dia: 0, nome: 'Domingo', abre: null, fecha: null },
]

export const horariosResumo = [
  { dias: 'Segunda a sexta', horas: '08:30 – 18:30' },
  { dias: 'Sábado', horas: '08:30 – 14:30' },
  { dias: 'Domingo', horas: 'Fechado' },
]

export const menu = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#tratamentos', label: 'Tratamentos' },
  { href: '#resultados', label: 'Resultados' },
  { href: '#odontopediatria', label: 'Crianças' },
  { href: '#contato', label: 'Contato' },
]

export type IconeTratamento =
  | 'sparkle'
  | 'moldeira'
  | 'coroa'
  | 'ponte'
  | 'removivel'
  | 'faceta'
  | 'restauracao'
  | 'nucleo'
  | 'limpeza'
  | 'aparelho'

export type Tratamento = {
  nome: string
  descricao: string
  icone: IconeTratamento
  imagem: { src: string; alt: string }
}

export const tratamentos: Tratamento[] = [
  {
    nome: 'Clareamento de consultório',
    descricao:
      'Dentes mais brancos em poucas sessões, com gel profissional aplicado e acompanhado pela equipe.',
    icone: 'sparkle',
    imagem: {
      src: img('clareamento-consultorio-antes-depois.jpg'),
      alt: 'Antes e depois de clareamento de consultório',
    },
  },
  {
    nome: 'Clareamento caseiro',
    descricao:
      'Você clareia em casa, no seu ritmo, com moldeira feita sob medida para o seu sorriso.',
    icone: 'moldeira',
    imagem: {
      src: img('moldeira-clareamento-caseiro.webp'),
      alt: 'Moldeira personalizada para clareamento caseiro',
    },
  },
  {
    nome: 'Prótese fixa',
    descricao:
      'Repõe dentes perdidos ou muito desgastados com aparência natural e firmeza para mastigar.',
    icone: 'coroa',
    imagem: {
      src: img('protese-fixa-antes-depois.webp'),
      alt: 'Antes e depois de prótese fixa',
    },
  },
]

/**
 * Lista completa de tratamentos oferecidos pela equipe da clínica
 * (exibida abaixo dos cards em destaque na seção Tratamentos).
 */
export const servicos: { nome: string; detalhe: string }[] = [
  {
    nome: 'Clareamento de consultório e caseiro',
    detalhe: 'Deixa os dentes mais brancos, com sessões na clínica ou com moldeira personalizada para usar em casa.',
  },
  {
    nome: 'Limpeza completa',
    detalhe: 'Remove tártaro e manchas, ajuda a prevenir problemas na gengiva e deixa o hálito mais fresco.',
  },
  {
    nome: 'Próteses',
    detalhe: 'Substituem dentes perdidos ou muito desgastados, devolvendo a mastigação e a estética do sorriso.',
  },
  {
    nome: 'Restaurações',
    detalhe: 'Tratam cáries e pequenas fraturas, recuperando a forma e a cor natural do dente.',
  },
  {
    nome: 'Tratamento de canal',
    detalhe: 'Trata a parte interna do dente quando está inflamada ou infeccionada, aliviando a dor e evitando a perda do dente.',
  },
  {
    nome: 'Implantes',
    detalhe: 'Pinos fixados no osso que substituem a raiz do dente perdido e servem de base para um novo dente.',
  },
  {
    nome: 'Protocolos',
    detalhe: 'Prótese fixa apoiada em implantes que repõe todos os dentes de uma arcada, com mais firmeza e conforto.',
  },
  {
    nome: 'Cirurgias',
    detalhe: 'Procedimentos como extrações, inclusive de dentes do siso, feitos com planejamento e segurança.',
  },
  {
    nome: 'Aparelhos ortodônticos',
    detalhe: 'Corrigem a posição dos dentes e a mordida, alinhando o sorriso de forma gradual.',
  },
  {
    nome: 'Alinhadores invisíveis',
    detalhe: 'Placas transparentes e removíveis que alinham os dentes de forma discreta.',
  },
  {
    nome: 'Aparelhos removíveis',
    detalhe: 'Podem ser colocados e retirados pelo paciente e ajudam a corrigir pequenos desalinhamentos ou a manter o resultado do tratamento.',
  },
  {
    nome: 'Aparelhos ortopédicos',
    detalhe: 'Indicados principalmente para crianças, orientam o crescimento da arcada e dos ossos da face.',
  },
  {
    nome: 'Harmonização facial',
    detalhe: 'Procedimentos estéticos que valorizam os traços do rosto e trazem mais equilíbrio à face.',
  },
  {
    nome: 'Placas miorrelaxantes para bruxismo',
    detalhe: 'Podem ajudar a proteger os dentes e relaxar a musculatura facial, conforme avaliação profissional.',
  },
]

export type CategoriaResultado =
  | 'Clareamento'
  | 'Próteses'
  | 'Estética'
  | 'Restauração'
  | 'Limpeza'

export const categoriasResultado: CategoriaResultado[] = [
  'Clareamento',
  'Próteses',
  'Estética',
  'Restauração',
  'Limpeza',
]

export type Resultado =
  | {
      tipo: 'foto'
      titulo: string
      categoria: CategoriaResultado
      src: string
      alt: string
    }
  | {
      tipo: 'comparacao'
      titulo: string
      categoria: CategoriaResultado
      antes: { src: string; alt: string }
      depois: { src: string; alt: string }
    }

export const resultados: Resultado[] = [
  {
    tipo: 'foto',
    titulo: 'Clareamento de consultório',
    categoria: 'Clareamento',
    src: img('clareamento-consultorio-antes-depois.jpg'),
    alt: 'Antes e depois de clareamento de consultório: dentes amarelados ficam visivelmente mais brancos',
  },
  {
    tipo: 'foto',
    titulo: 'Clareamento caseiro',
    categoria: 'Clareamento',
    src: img('clareamento-caseiro-antes-depois.webp'),
    alt: 'Antes e depois de clareamento caseiro com moldeira personalizada',
  },
  {
    tipo: 'foto',
    titulo: 'Prótese fixa',
    categoria: 'Próteses',
    src: img('protese-fixa-antes-depois.webp'),
    alt: 'Antes e depois de prótese fixa na região frontal do sorriso',
  },
  {
    tipo: 'foto',
    titulo: 'Prótese fixa (vista lateral)',
    categoria: 'Próteses',
    src: img('protese-fixa-lateral-antes-depois.webp'),
    alt: 'Antes e depois de prótese fixa em vista lateral',
  },
  {
    tipo: 'comparacao',
    titulo: 'Prótese adesiva fixa',
    categoria: 'Próteses',
    antes: {
      src: img('protese-adesiva-fixa-antes.webp'),
      alt: 'Antes da prótese adesiva fixa: espaço de dente ausente',
    },
    depois: {
      src: img('protese-adesiva-fixa-depois.webp'),
      alt: 'Depois da prótese adesiva fixa: dente reposto com aparência natural',
    },
  },
  {
    tipo: 'comparacao',
    titulo: 'Prótese removível provisória',
    categoria: 'Próteses',
    antes: {
      src: img('protese-removivel-provisoria-antes.webp'),
      alt: 'Antes da prótese removível provisória: ausência de dentes',
    },
    depois: {
      src: img('protese-removivel-provisoria-depois.webp'),
      alt: 'Depois da prótese removível provisória: sorriso completo',
    },
  },
  {
    tipo: 'foto',
    titulo: 'Remoção de facetas em resina',
    categoria: 'Estética',
    src: img('remocao-facetas-resina.jpg'),
    alt: 'Antes e depois da remoção de facetas em resina antigas',
  },
  {
    tipo: 'foto',
    titulo: 'Restauração',
    categoria: 'Restauração',
    src: img('restauracao-antes-depois.webp'),
    alt: 'Antes e depois de restauração de dente com cárie',
  },
  {
    tipo: 'foto',
    titulo: 'Reconstrução em resina com núcleo',
    categoria: 'Restauração',
    src: img('reconstrucao-resina-nucleo.webp'),
    alt: 'Antes e depois de reconstrução de dente em resina com núcleo',
  },
  {
    tipo: 'foto',
    titulo: 'Limpeza completa',
    categoria: 'Limpeza',
    src: img('limpeza-antes-depois.webp'),
    alt: 'Antes e depois de limpeza completa com remoção de tártaro',
  },
]

export const aparelhosInfantis = [
  {
    src: img('aparelho-personalizado-odontopediatria.webp'),
    alt: 'Aparelho ortopédico infantil personalizado e colorido',
    legenda: 'Cores e desenhos à escolha',
  },
  {
    src: img('aparelho-personalizado-time.webp'),
    alt: 'Aparelho ortopédico infantil personalizado com o tema do time de futebol da criança',
    legenda: 'Tema do time do coração',
  },
  {
    src: img('aparelho-personalizado-princesa.webp'),
    alt: 'Aparelho ortopédico infantil personalizado com tema de princesa',
    legenda: 'Tema de princesa',
  },
]

/**
 * Depoimentos — PLACEHOLDER.
 * Substitua pelos depoimentos reais (com autorização dos pacientes),
 * de preferência copiados das avaliações do Google.
 */
export const depoimentos = [
  {
    nome: 'Paciente 1',
    tratamento: 'Clareamento',
    texto:
      'Atendimento muito acolhedor! A Dra. Débora explicou cada etapa e o resultado do clareamento ficou incrível.',
  },
  {
    nome: 'Paciente 2',
    tratamento: 'Prótese',
    texto:
      'Voltei a sorrir sem vergonha. Profissional atenciosa, clínica limpa e organizada. Recomendo demais.',
  },
  {
    nome: 'Responsável por paciente infantil',
    tratamento: 'Atendimento infantil',
    texto:
      'Meu filho adorou escolher o tema do aparelho e agora vai ao dentista sem medo. Muito obrigada!',
  },
]
