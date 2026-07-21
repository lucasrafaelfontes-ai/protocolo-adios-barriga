# Guia de Identidade Visual — Protocolo Adiós Barriga®

Edición Premium · Método Integral de 21 Días

Este documento define o sistema visual do projeto. Toda peça nova (página, componente, ícone) deve derivar destes tokens — nunca de valores soltos.

## 1. Território de marca

Referências: Apple, Kinfolk, Noom, BetterMe, Headspace, Notion, National Geographic, coffee table books, editorial living.

O material deve parecer **um livro de editora internacional**, nunca um ebook de marketing, nunca algo feito no Canva. Isso se traduz em três decisões técnicas:

1. Muito espaço em branco — nunca preencher a página até a borda.
2. Uma paleta contida (5 cores + 1 acento raro) — nunca "colorido".
3. Tipografia editorial com hierarquia impecável — nunca todo o texto no mesmo peso.

## 2. Paleta

| Token | Hex | Uso |
|---|---|---|
| `--color-cream` | `#F7F3E9` | Fundo base de todas as páginas |
| `--color-white` | `#FFFFFF` | Cartões, respiro, contraste sobre creme |
| `--color-sage` | `#9CAE8C` | Cor primária de marca — títulos de seção, ícones, bordas |
| `--color-sage-deep` | `#5E7350` | Estados ativos, ênfase média |
| `--color-forest` | `#2B3527` | Títulos principais, texto de alto contraste, capa |
| `--color-stone` | `#E7E2D3` | Divisores, fundos secundários, trilhos de tracker |
| `--color-ink` | `#2A281F` | Texto de corpo |
| `--color-ink-soft` | `#6B6858` | Texto secundário, legendas |
| `--color-coral` | `#D97757` | Acento de destaque **raro** — nunca mais que 1 elemento por página |

Regra de ouro: se uma página tem mais de um destaque em coral, ela está errada.

## 3. Tipografia

- **Display / Editorial** — `Fraunces` (serifada, contemporânea, tem calor humano). Usada em: títulos de capítulo, citações, capa, números de dia grandes.
- **Texto / UI** — `Public Sans` (sans-serif, extremamente legível em corpo pequeno e em impressão). Usada em: corpo de texto, listas, labels de componentes, trackers.
- Fallbacks do sistema: `Georgia, 'Times New Roman', serif` para display; `-apple-system, 'Segoe UI', Helvetica, Arial, sans-serif` para texto — garante que o material funcione mesmo offline/sem fontes carregadas.

Escala tipográfica (`rem`, base 16px):

| Token | Tamanho | Uso |
|---|---|---|
| `--fs-display` | 3.4rem | Capa, número do dia |
| `--fs-h1` | 2.1rem | Título de capítulo/página |
| `--fs-h2` | 1.4rem | Título de seção dentro da página |
| `--fs-quote` | 1.25rem | Citações editoriais |
| `--fs-body` | 1rem | Corpo de texto |
| `--fs-small` | 0.85rem | Legendas, labels, metadados |

Margens generosas: mínimo 20mm nas laterais em todas as páginas de impressão.

## 4. Grade e espaçamento

Escala de espaçamento em base 4px: `4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96`.
Página impressa em A4 (210×297mm), com área de conteúdo de 170×257mm (margem de 20mm), respeitando "respiração visual" — nenhum componente deve tocar a margem.

## 5. Sistema de ícones

Ícones lineares, traço único de 1.5pt, cantos levemente arredondados, sempre em `--color-sage-deep` ou `--color-forest`. Nunca preenchidos, nunca coloridos com mais de uma cor. Conjunto mínimo: movimento, alimentação, hidratação, consejo/dica, sono, humor, energia, checklist, calendário, medida/régua, certificado.

## 6. Fotografia editorial (placeholders)

Nunca antes/depois. Nunca corpo isolado ou apelativo. Sempre transmitindo: leveza, natureza, rotina, calma, organização. Cada abertura de capítulo e cada dia tem uma descrição de fotografia embutida no placeholder (ver `assets/photos/README.md`), pronta para ser substituída por um banco de imagens real (ex. tons verdes/terrosos, luz natural, mãos, plantas, água, tecidos naturais, cadernos).

## 7. Componentes com identidade variável

Para evitar a monotonia do material original (2 templates repetidos 21 vezes), o sistema usa:

- **Acento de semana**: Semana 1 usa `--color-sage`, Semana 2 usa `--color-sage-deep`, Semana 3 usa `--color-forest` como cor de destaque de página — o leitor percebe visualmente em que fase está.
- **4 variantes de composição diária** (`layout-a`, `layout-b`, `layout-c`, `layout-milestone`), distribuídas ciclicamente + variante especial nos dias-marco (7, 14, 21).
- **Trackers ilustrados** (água em copos, humor em escala, energia em escala) em vez de texto plano.
