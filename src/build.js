#!/usr/bin/env node
'use strict';
/* Gerador estático: data/*.json + src/templates -> dist/index.html. Sem dependências externas. Ver docs/ARQUITETURA.md */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const { page } = require('./templates/helpers');
const pages = require('./templates/pages');
const { dayPage } = require('./templates/day');

const dias = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/dias.json'), 'utf8'));
const paginas = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/paginas.json'), 'utf8'));

function daysInWeek(w) {
  return dias.filter(d => d.week === w).sort((a, b) => a.day - b.day);
}

const TOC_PLACEHOLDER = { id: 'indice', __isTocPlaceholder: true };

const sequence = [];

sequence.push(pages.cover(paginas.cover));
sequence.push(TOC_PLACEHOLDER);
sequence.push(pages.welcome(paginas.welcome));
sequence.push(pages.methodology(paginas.methodology));
sequence.push(pages.whatToExpect(paginas.whatToExpect));
sequence.push(pages.prepChecklist(paginas.prepChecklist));
sequence.push(pages.initialAssessment(paginas.initialAssessment));

[1, 2, 3].forEach(week => {
  const chapter = paginas.chapters.find(c => c.week === week);
  sequence.push(pages.chapterOpener(chapter));
  daysInWeek(week).forEach(day => sequence.push(dayPage(day)));
  const close = paginas.weeklyClose.find(w => w.week === week);
  sequence.push(pages.weeklyClose(close, paginas.weeklyJournalQuestions));
  if (week === 2) sequence.push(pages.halfway(paginas.halfway));
});

sequence.push(pages.calendarOverview(paginas.calendarOverview, dias));
sequence.push(pages.finalResults(paginas.finalResults));
sequence.push(pages.workbookMotive(paginas.workbook.motive));
sequence.push(pages.workbookRelapse(paginas.workbook.relapsePlan));
sequence.push(pages.workbookLetter(paginas.workbook.letter));
sequence.push(pages.certificate(paginas.certificate));
sequence.push(pages.habitsToMaintain(paginas.habitsToMaintain));
sequence.push(pages.finalMessage(paginas.finalMessage));
sequence.push(pages.backCover(paginas.backCover));

let counter = 0;
const pageNumbers = {};
sequence.forEach(descriptor => {
  if (!descriptor.noFooterPage) {
    pageNumbers[descriptor.id] = String(++counter).padStart(2, '0');
  }
});

const resolvedSequence = sequence.map(descriptor =>
  descriptor.__isTocPlaceholder ? pages.toc(paginas.toc, id => pageNumbers[id]) : descriptor
);

const html = resolvedSequence.map(descriptor =>
  page({ ...descriptor, pageNumber: pageNumbers[descriptor.id] || '' })
).join('\n');

const styles = ['tokens', 'base', 'components', 'layout', 'print']
  .map(name => fs.readFileSync(path.join(ROOT, `src/styles/${name}.css`), 'utf8'))
  .join('\n\n');

const script = fs.readFileSync(path.join(ROOT, 'src/js/interactions.js'), 'utf8');

const document = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Protocolo Adiós Barriga® — Método Integral de 21 Días</title>
<meta name="description" content="Edición premium del Protocolo Adiós Barriga: un método integral de 21 días para desinflamar, construir hábitos y sostener bienestar.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,500;0,600;1,500&family=Public+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
${styles}
</style>
</head>
<body>
<nav class="review-nav no-print">
  <a href="#indice" class="review-nav__link">Índice</a>
  <button type="button" class="review-nav__link" onclick="window.print()">Imprimir / exportar en PDF</button>
</nav>
<main class="book">
${html}
</main>
<script>
${script}
</script>
</body>
</html>
`;

fs.mkdirSync(path.join(ROOT, 'dist'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'dist/index.html'), document, 'utf8');
console.log(`dist/index.html generado — ${sequence.length} páginas.`);
