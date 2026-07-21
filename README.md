# Protocolo Adiós Barriga® — Edición Premium

Método Integral de 21 Días

Edição premium e reconstruída do zero a partir de uma versão inicial do material. Este repositório contém o protocolo completo como um projeto editorial em HTML/CSS/JS — pensado para leitura em tela, impressão em A4 e exportação em PDF, com a sofisticação de um livro de editora internacional.

## Visão geral

Um sistema de 21 dias guiados que trabalha, ao mesmo tempo, movimento, alimentação, hidratação e comportamento — com uma microaprendizagem real a cada dia, trackers ilustrados e um workbook de encerramento. Não é um material sobre dieta ou sobre barriga: é um protocolo de autocuidado e constância.

## Documentação

- [`docs/GUIA_EDITORIAL.md`](docs/GUIA_EDITORIAL.md) — posicionamento, tom de voz, regras de conteúdo
- [`docs/IDENTIDADE_VISUAL.md`](docs/IDENTIDADE_VISUAL.md) — paleta, tipografia, grade, ícones, fotografia
- [`docs/ARQUITETURA.md`](docs/ARQUITETURA.md) — estrutura de pastas e pipeline de build
- [`docs/ROADMAP.md`](docs/ROADMAP.md) — fases do projeto

## Como gerar o documento final

```bash
node src/build.js
```

Isso lê o conteúdo em `data/*.json`, monta cada página via `src/templates/`, e escreve `dist/index.html` — o documento completo, autocontido, pronto para:

- **Leitura em tela**: abra `dist/index.html` em qualquer navegador.
- **Impressão / exportação em PDF**: abra o arquivo e use Ctrl/Cmd+P — o CSS de impressão (`src/styles/print.css`) já formata cada página em A4.

Não é necessário `npm install` — o gerador usa apenas Node.js puro.

## Editar conteúdo

Todo o texto do protocolo vive em `data/dias.json` (os 21 dias) e `data/paginas.json` (páginas fixas: capa, capítulos, workbook etc.). Edite esses arquivos e rode `node src/build.js` novamente — não é necessário tocar em HTML ou CSS para alterar copy.

---

© Salud en Equilibrio · Todos os direitos reservados
