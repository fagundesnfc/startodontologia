# Start Clínica Odontológica — site institucional

Site da **Start Clínica Odontológica** (Dra. Débora Santos — CROSP 132717), em Guaianazes, São Paulo.
Feito com **React + Vite + TypeScript + Tailwind CSS**, estático e pronto para o **GitHub Pages**.

## Rodar localmente

Requisitos: Node.js 18+ (recomendado 20).

```bash
npm install
npm run dev        # abre em http://localhost:5173/startodontologia/
npm run build      # gera a versão final em dist/
npm run preview    # testa a versão final localmente
```

## Onde editar

| O quê | Onde |
|---|---|
| Telefone, WhatsApp, endereço, Instagram, Pix, links do Google | `src/data/clinica.ts` (objeto `clinica`) |
| Horários (tabela e "Aberto agora") | `src/data/clinica.ts` (`horarios` e `horariosResumo`) |
| Tratamentos | `src/data/clinica.ts` (`tratamentos`) |
| Galeria de antes e depois | `src/data/clinica.ts` (`resultados`) |
| Fotos do atendimento infantil | `src/data/clinica.ts` (`aparelhosInfantis`) |
| Depoimentos | `src/data/clinica.ts` (`depoimentos`) |
| Imagens | `public/images/` |
| Logo / favicon | `public/logo.svg`, `public/favicon.svg`, `src/components/Logo.tsx` |
| Título, descrição, Open Graph e JSON-LD (SEO) | `index.html` |
| Cores e fontes | `tailwind.config.js` |

Seções ficam em `src/components/` (um arquivo por seção).

## Deploy no GitHub Pages

1. No GitHub, vá em **Settings → Pages** e em **Source** escolha **GitHub Actions**.
2. Faça push para a branch `main`. O workflow `.github/workflows/deploy.yml` compila e publica automaticamente.
3. O site fica em `https://<usuario>.github.io/startodontologia/`.

O `base` do Vite está em `vite.config.ts` como `/startodontologia/` (nome do repositório).
Se renomear o repositório, ajuste esse valor. Para **domínio próprio** (ex.: `www.startodontologia.com.br`),
troque o `base` para `'/'`, crie `public/CNAME` com o domínio e atualize as URLs absolutas
de `og:url`, `og:image` e do JSON-LD em `index.html`.

## Dicas de performance

- Antes de enviar fotos novas, reduza-as para no máximo ~1200 px de largura e comprima
  (ex.: [squoosh.app](https://squoosh.app)). Fotos de celular sem compressão são o que mais pesa no Lighthouse.
- Todas as imagens (menos a do topo) usam `loading="lazy"`.
site no ar
