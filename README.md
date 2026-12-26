# TL Eventos e Serviços — Site institucional

Site institucional estático (HTML, CSS e JavaScript puros), responsivo e otimizado, com identidade visual em azul `#34A2D6`, preto `#000000` e branco `#FFFFFF`.

## Estrutura

```
index.html              Página completa (SEO, dados estruturados, seções e formulário)
css/styles.css          Estilos, componentes, animações e responsividade
js/main.js              Menu mobile, scroll, links de WhatsApp e formulário de orçamento
robots.txt              Liberação para mecanismos de busca
assets/
  logo-tl.png           Logo oficial (cabeçalho)
  logo-tl-rodape.png    Logo oficial (rodapé — versão para fundo escuro)
  favicon.svg           Ícone da aba
  images/               Fotos do site (hero e Sobre já aplicadas)
```

Para visualizar localmente, basta abrir o `index.html` no navegador ou servir a pasta com qualquer servidor estático (ex.: `npx serve .`).

## Fotografias

A seção **Nossos serviços** não utiliza fotos: cada card tem uma ilustração própria em ícone (SVG), na identidade azul, preta e branca.

As fotografias do Hero e da seção Sobre já estão aplicadas e otimizadas em WebP, a partir dos arquivos originais mantidos na raiz do projeto:

| Arquivo em `assets/images/` | Onde aparece | Origem | Proporção | Dimensões |
|---|---|---|---|---|
| `hero-evento.webp` | Hero — foto principal | `fotohero.PNG` | 675:682 | 675 × 682 |
| `sobre-principal.webp` | Sobre — card maior | `foto1.PNG` | 594:831 | 594 × 831 |
| `sobre-secundaria.webp` | Sobre — card menor sobreposto | `foto2.PNG` | 543:672 | 543 × 672 |

Para substituir uma foto, salve o novo arquivo em `assets/images/` mantendo o mesmo nome (WebP ou JPG de mesma proporção, compressão 70–80%). Se a nova foto tiver outra proporção, ajuste o `aspect-ratio` correspondente em `css/styles.css` (`.media--hero`, `.media--about-main` ou `.media--about-secondary`) e revise o atributo `alt` no `index.html`.

## Logo oficial

A logo original da empresa já está aplicada no site:

- `assets/logo-tl.png` — versão para fundo claro, usada no cabeçalho (origem: `logo topo.png`).
- `assets/logo-tl-rodape.png` — versão para fundo escuro (letras brancas), usada no rodapé (origem: `logo rodape.png`).

Os arquivos originais foram mantidos na raiz do projeto. Para atualizar a logo no futuro, basta substituir os dois arquivos dentro de `assets/` mantendo os mesmos nomes (PNG com fundo transparente, 810 × 762 px). As alturas de exibição estão definidas em `css/styles.css` (`.brand img` no cabeçalho e `.site-footer__brand img` no rodapé).

O ícone de aba (`assets/favicon.svg`) pode ser substituído por uma versão oficial (PNG 64 × 64 ou SVG).

## WhatsApp

- Número oficial: **(12) 98223-9490** — link base `https://wa.me/5512982239490`.
- Os botões espalhados pelo site usam o atributo `data-wa-text="..."` e o JavaScript monta o link com a mensagem pré-preenchida. Para alterar um texto, edite o atributo no `index.html`.
- O formulário de orçamento valida os campos, organiza os dados em uma mensagem e abre o WhatsApp em outra aba com o texto pronto. Nenhum dado é enviado ou armazenado no site. Se o navegador bloquear a abertura, aparece um botão alternativo para abrir a conversa.
- Para trocar o número, altere `WA_BASE` em `js/main.js` e os links `https://wa.me/5512982239490` no `index.html`.

## Conteúdo e preços

- Todos os textos, serviços, pacotes, valores e condições comerciais foram inseridos exatamente conforme o briefing da empresa.
- A tabela de preços fica na seção `#pacotes`; as condições comerciais em `#condicoes`.
- Contato oficial: Thiago · CNPJ 56.266.647/0001-14 · tleventos@gmail.com.

## Redes sociais

- Instagram: [@t_locucoes](https://www.instagram.com/t_locucoes?igsh=MWRrNWUxY3Vvc3Npaw==)
- Facebook: [TL Eventos e Serviços](https://www.facebook.com/share/1HKjYpSiGh/)

Os links aparecem na seção de Contato, no menu mobile e no rodapé (ícones), além de estarem declarados em `sameAs` no JSON-LD.

## Identidade visual e tipografia

- Azul principal: `#34A2D6` (variáveis `--blue` e `--blue-deep` em `css/styles.css`).
- Preto: `#000000` · Branco: `#FFFFFF` · Neutros derivados para textos e linhas.
- Tipografia via Google Fonts: **Sora** (títulos) e **Inter** (textos), com fontes de sistema como fallback.
- Todos os ajustes de cor, espaçamento e tipografia estão centralizados nas variáveis CSS no início de `css/styles.css`.

## Acessibilidade e desempenho

- HTML semântico, um único `h1`, hierarquia de títulos coerente, link "Pular para o conteúdo" e foco visível.
- Menu mobile com `aria-expanded`, bloqueio de rolagem, fechamento por `Esc` e contenção de foco.
- Formulário com rótulos associados, mensagens de erro anunciadas e foco no primeiro campo inválido.
- Respeito a `prefers-reduced-motion` (animações e faixa animada são desativadas).
- Sem bibliotecas externas de JavaScript; apenas CSS e JS próprios. As fotos são carregadas com `loading="lazy"` (exceto a do hero) e `decoding="async"`.

## SEO

- `title`, `meta description`, Open Graph, Twitter Card, `lang="pt-BR"`, `robots.txt` e dados estruturados JSON-LD (`ProfessionalService`).
- Quando o domínio definitivo for publicado, vale atualizar/ acrescentar `og:image` (imagem 1200 × 630) e criar um `sitemap.xml` com a URL final.

## Publicação

O site é estático: publique a pasta inteira em qualquer hospedagem (Vercel, Netlify, Cloudflare Pages, Hostinger, cPanel etc.). Não há etapa de build.
