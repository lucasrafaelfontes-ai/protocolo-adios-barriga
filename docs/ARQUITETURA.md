# Arquitetura do Projeto

## Filosofia

Conteúdo e apresentação são separados. O texto de cada página vive em JSON; HTML/CSS/JS são o motor que renderiza esse conteúdo em um documento de 40+ páginas consistente. Isso permite editar copy sem tocar em código, e ajustar design sem tocar em conteúdo — "preparado para manutenção futura".

## Estrutura de pastas

```
protocolo-adios-barriga/
├── README.md
├── docs/
│   ├── GUIA_EDITORIAL.md        # tom, posicionamento, regras de conteúdo
│   ├── IDENTIDADE_VISUAL.md     # paleta, tipografia, grade, ícones
│   ├── ARQUITETURA.md           # este arquivo
│   └── ROADMAP.md               # fases do projeto
├── data/
│   ├── dias.json                 # os 21 dias (conteúdo + metadados de layout)
│   └── paginas.json              # todas as páginas fixas (capa, capítulos, workbook...)
├── src/
│   ├── templates/                # funções JS que renderizam cada tipo de página → HTML
│   ├── styles/
│   │   ├── tokens.css             # variáveis de cor, tipografia, espaçamento
│   │   ├── base.css               # reset + fundamentos
│   │   ├── components.css         # checklist, tracker, callout, cartões, ícones...
│   │   ├── layout.css             # comportamento em tela
│   │   └── print.css              # A4, @page, quebras, exportação em PDF
│   ├── js/
│   │   └── interactions.js        # localStorage, water tracker, navegação, impressão
│   └── build.js                   # gerador: lê data/*.json + templates → dist/index.html
├── assets/
│   ├── icons/                     # SVGs do sistema de ícones
│   └── photos/                    # placeholders de fotografia editorial + descrições
└── dist/
    └── index.html                 # build final, pronto para abrir/imprimir/exportar em PDF
```

## Pipeline de build

`node src/build.js` lê `data/paginas.json` e `data/dias.json`, monta cada página através das funções de `src/templates/`, injeta os estilos e scripts, e escreve `dist/index.html` — um único documento HTML autocontido, com uma `<section class="page">` por página física, pronta tanto para leitura em tela quanto para impressão/exportação em PDF via navegador (Ctrl/Cmd+P).

Sem dependências externas de Node — apenas JavaScript puro (`fs`, template strings), para que o projeto rode em qualquer ambiente sem `npm install`.

## Convenção de página impressa

Cada página é uma `<section class="page" data-page="N">` de dimensão fixa A4 em `print.css` (`size: A4; margin: 0`), com padding interno de 20mm simulando a margem editorial. Isso garante paginação 1:1 entre a versão em tela e o PDF exportado.
