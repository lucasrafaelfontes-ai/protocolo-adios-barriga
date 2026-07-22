'use strict';
const { escapeHtml, photoPlaceholder } = require('./helpers');
const { icon } = require('./icons');

function cover(d) {
  return {
    id: 'cover', extraClass: 'page--cover', weekClass: '', noFooterPage: true,
    body: `
<div class="cover">
  <div class="cover__top">
    <span class="eyebrow">${escapeHtml(d.eyebrow)}</span>
  </div>
  <div class="cover__photo">${photoPlaceholder(d.photoDescription, 'Fotografía de portada')}</div>
  <div class="cover__title">
    <h1 class="cover__brand">${escapeHtml(d.brand)}<br><em>${escapeHtml(d.brandHighlight)}</em><sup>${d.registered}</sup></h1>
    <p class="cover__subtitle">${escapeHtml(d.subtitle)}</p>
    <p class="cover__tagline">${escapeHtml(d.tagline)}</p>
  </div>
  <ul class="cover__features">
    ${d.features.map(f => `<li>${escapeHtml(f)}</li>`).join('')}
  </ul>
  <div class="cover__bottom">
    <span>${escapeHtml(d.footerLeft)}</span>
  </div>
</div>`
  };
}

function toc(d, pageNumberOf) {
  return {
    id: 'indice', kicker: d.eyebrow, footerLeft: 'ÍNDICE',
    body: `
<h1>${escapeHtml(d.title)}</h1>
<ol class="toc-list">
  ${d.sections.map(s => {
    const num = pageNumberOf(s.id);
    return `<li class="toc-list__item"><a href="#${s.id}">${escapeHtml(s.label)}</a><span class="toc-list__dots"></span>${num ? `<span>${num}</span>` : ''}</li>`;
  }).join('')}
</ol>`
  };
}

function welcome(d) {
  return {
    id: 'bienvenida', kicker: d.eyebrow, footerLeft: 'BIENVENIDA',
    body: `
<h1>${escapeHtml(d.title)}</h1>
${d.intro.map(p => `<p>${escapeHtml(p)}</p>`).join('')}
<blockquote class="editorial-quote">${escapeHtml(d.quote)}</blockquote>
<div class="pillar-grid pillar-grid--4">
  ${d.pillars.map(p => `
  <div class="pillar">
    <span class="letter-badge">${escapeHtml(p.letter)}</span>
    <span class="pillar__title">${escapeHtml(p.title)}</span>
    <span class="pillar__body">${escapeHtml(p.body)}</span>
  </div>`).join('')}
</div>
<div class="page-filler-photo">${photoPlaceholder(d.photoDescription, 'Bienvenida')}</div>`
  };
}

function methodology(d) {
  return {
    id: 'metodologia', kicker: d.eyebrow, footerLeft: 'CÓMO USAR',
    body: `
<h1>${escapeHtml(d.title)}</h1>
<p>${escapeHtml(d.intro)}</p>
<div class="pillar-grid">
  ${d.pillars.map(p => `
  <div class="pillar">
    ${icon(p.code === 'E' ? 'movement' : p.code === 'A' ? 'nutrition' : 'advice', 'class="pillar__icon"')}
    <span class="pillar__title">${escapeHtml(p.title)}</span>
    <span class="pillar__body">${escapeHtml(p.body)}</span>
  </div>`).join('')}
</div>
<div class="callout callout--gold">
  <div>
    <h3>${escapeHtml(d.goldenRule.title)}</h3>
    <p>${escapeHtml(d.goldenRule.body)}</p>
  </div>
</div>
<div class="faq">
  <h2>${escapeHtml(d.faq.title)}</h2>
  ${d.faq.items.map(item => `
  <div class="faq__item">
    <p class="faq__q">— ${escapeHtml(item.q)}</p>
    <p class="faq__a text-soft">${escapeHtml(item.a)}</p>
  </div>`).join('')}
</div>`
  };
}

function whatToExpect(d) {
  return {
    id: 'que-esperar', kicker: d.eyebrow, footerLeft: 'QUÉ ESPERAR',
    body: `
<h1>${escapeHtml(d.title)}</h1>
<p>${escapeHtml(d.intro)}</p>
<div class="week-overview">
  ${d.weeks.map(w => `
  <div class="week-overview__item">
    <span class="chapter-mark chapter-mark--small">0${w.number}</span>
    <div>
      <h2>Semana ${w.number} — ${escapeHtml(w.name)}</h2>
      <p>${escapeHtml(w.body)}</p>
    </div>
  </div>`).join('')}
</div>
<blockquote class="editorial-quote editorial-quote--center">${escapeHtml(d.closingQuote)}</blockquote>
<div class="page-filler-photo">${photoPlaceholder(d.photoDescription, 'Qué esperar')}</div>`
  };
}

function prepChecklist(d) {
  return {
    id: 'checklist-preparacion', kicker: d.eyebrow, footerLeft: 'CHECKLIST DE PREPARACIÓN',
    body: `
<h1>${escapeHtml(d.title)}</h1>
<p>${escapeHtml(d.intro)}</p>
<div class="checklist">
  ${d.items.map(item => `<div class="checklist__item"><span class="checklist__box"></span><span class="checklist__text">${escapeHtml(item)}</span></div>`).join('')}
</div>
<div class="page-filler-photo">${photoPlaceholder(d.photoDescription, 'Checklist de preparación')}</div>`
  };
}

function initialAssessment(d) {
  return {
    id: 'evaluacion-inicial', kicker: d.eyebrow, footerLeft: 'EVALUACIÓN INICIAL',
    body: `
<h1>${escapeHtml(d.title)}</h1>
<p>${escapeHtml(d.intro)}</p>
<table class="measure-table">
  <thead><tr><th>Zona</th><th>Medida inicial</th><th>Fecha</th></tr></thead>
  <tbody>
    ${d.measurements.map(m => `<tr><td>${escapeHtml(m.zone)}</td><td><span class="field-line"></span></td><td><span class="field-line"></span></td></tr>`).join('')}
  </tbody>
</table>
<div class="assessment-goal">
  <h3>${escapeHtml(d.goalPrompt)}</h3>
  <div class="journal-lines"><span class="field-line"></span><span class="field-line"></span></div>
</div>
<div class="card card--outline">
  <h3>${escapeHtml(d.commitment.title)}</h3>
  <p>${escapeHtml(d.commitment.body)}</p>
  <div class="certificate__sign-row">
    <span class="field-inline">Firma <span class="field-line"></span></span>
    <span class="field-inline">Fecha de inicio <span class="field-line"></span></span>
  </div>
</div>`
  };
}

function chapterOpener(c) {
  return {
    id: `capitulo-${c.number}`, extraClass: 'page--chapter', weekClass: `week--${c.week}`, noKicker: true,
    body: `
<div class="chapter-opener">
  ${photoPlaceholder(c.photoDescription, `Apertura Capítulo ${c.number}`)}
  <span class="eyebrow">Capítulo ${c.number} · Días ${(c.number - 1) * 7 + 1}–${c.number * 7}</span>
  <span class="chapter-mark">0${c.number}</span>
  <h1>${escapeHtml(c.name)}</h1>
  <blockquote class="editorial-quote">${escapeHtml(c.quote)}</blockquote>
  <p>${escapeHtml(c.intro)}</p>
</div>`,
    footerLeft: `SEMANA ${c.week} DE 3`
  };
}

function weeklyClose(w, questions) {
  return {
    id: `cierre-semana-${w.week}`, weekClass: `week--${w.week}`, kicker: 'Cierre de semana', footerLeft: `SEMANA ${w.week} — REFLEXIÓN`,
    body: `
<h1>${escapeHtml(w.title)}</h1>
<p>${escapeHtml(w.intro)}</p>
<table class="measure-table">
  <thead><tr><th>Zona</th><th>Medida esta semana</th></tr></thead>
  <tbody>
    <tr><td>Cintura</td><td><span class="field-line"></span></td></tr>
    <tr><td>Abdomen</td><td><span class="field-line"></span></td></tr>
    <tr><td>Cadera</td><td><span class="field-line"></span></td></tr>
  </tbody>
</table>
<div class="journal journal--grow">
  <h2>Diario de la semana</h2>
  <div class="journal__questions">
    ${questions.map(q => `<div class="journal__q"><p>• ${escapeHtml(q)}</p><span class="field-line"></span></div>`).join('')}
  </div>
</div>`
  };
}

function halfway(d) {
  return {
    id: 'mitad-del-camino', extraClass: 'page--halfway', noKicker: true, footerLeft: d.eyebrow.toUpperCase(),
    body: `
<div class="halfway">
  ${photoPlaceholder(d.photoDescription, 'Página intermedia')}
  <blockquote class="editorial-quote editorial-quote--center">${escapeHtml(d.quote)}</blockquote>
</div>`
  };
}

function calendarOverview(d, days) {
  const weeks = [1, 2, 3].map(w => days.filter(x => x.week === w));
  return {
    id: 'calendario-visual', kicker: d.eyebrow, footerLeft: 'CALENDARIO VISUAL',
    body: `
<h1>${escapeHtml(d.title)}</h1>
<p>${escapeHtml(d.intro)}</p>
<div class="calendar-grid">
  ${weeks.map((wd, i) => `
  <div class="calendar-col">
    <span class="calendar-col__head">Semana ${i + 1}</span>
    ${wd.map(day => `<div class="calendar-col__day"><span class="calendar-col__box"></span><span>Día ${day.day} — ${escapeHtml(day.title)}</span></div>`).join('')}
  </div>`).join('')}
</div>`
  };
}

function finalResults(d) {
  return {
    id: 'resultados-finales', kicker: d.eyebrow, footerLeft: 'RESULTADOS FINALES',
    body: `
<h1>${escapeHtml(d.title)}</h1>
<p>${escapeHtml(d.intro)}</p>
<table class="measure-table">
  <thead><tr><th>Zona</th><th>Medida inicial</th><th>Medida final</th><th>Reducción</th></tr></thead>
  <tbody>
    ${d.measurements.map(m => `<tr><td>${escapeHtml(m.zone)}</td><td><span class="field-line"></span></td><td><span class="field-line"></span></td><td><span class="field-line"></span></td></tr>`).join('')}
  </tbody>
</table>
<div class="callout callout--gold">
  <div><h3>${escapeHtml(d.remember.title)}</h3><p>${escapeHtml(d.remember.body)}</p></div>
</div>
<div class="journal">
  <h2>Mis notas y reflexiones finales</h2>
  ${d.reflectionQuestions.map(q => `<div class="journal__q"><p>• ${escapeHtml(q)}</p><span class="field-line"></span></div>`).join('')}
</div>`
  };
}

function workbookMotive(d) {
  return {
    id: 'workbook-motivo', kicker: d.eyebrow, footerLeft: 'WORKBOOK',
    body: `
${photoPlaceholder(d.photoDescription, 'Workbook')}
<h1>${escapeHtml(d.title)}</h1>
<p>${escapeHtml(d.prompt)}</p>
<div class="journal-lines">${'<span class="field-line"></span>'.repeat(6)}</div>`
  };
}

function workbookRelapse(d) {
  return {
    id: 'workbook-recaidas', kicker: d.eyebrow, footerLeft: 'WORKBOOK',
    body: `
<h1>${escapeHtml(d.title)}</h1>
<p>${escapeHtml(d.intro)}</p>
<div class="step-list">
  ${d.steps.map((s, i) => `<div class="step-list__item"><span class="step-number">${i + 1}</span><p>${escapeHtml(s)}</p></div>`).join('')}
</div>
<div class="journal-lines journal-lines--grow">${'<span class="field-line"></span>'.repeat(7)}</div>`
  };
}

function workbookLetter(d) {
  return {
    id: 'carta-para-mi', kicker: d.eyebrow, footerLeft: 'CARTA PARA MÍ MISMA',
    body: `
<h1>${escapeHtml(d.title)}</h1>
<div class="letter">
  <p class="letter__salutation">${escapeHtml(d.salutation)}</p>
  <div class="journal-lines letter__lines">${'<span class="field-line"></span>'.repeat(9)}</div>
  <p class="letter__closing">${escapeHtml(d.closing)}</p>
</div>`
  };
}

function certificate(d) {
  return {
    id: 'certificado', extraClass: 'page--certificate', kicker: d.eyebrow, footerLeft: 'CERTIFICADO',
    body: `
<div class="certificate">
  ${icon('certificate', 'class="certificate__seal"')}
  <h1 class="certificate__title">${escapeHtml(d.title)}</h1>
  <p class="eyebrow">${escapeHtml(d.subtitle)}</p>
  <div class="certificate__name-line"></div>
  <p>${escapeHtml(d.body)}</p>
  <div class="certificate__sign-row">
    <span class="field-inline">${escapeHtml(d.dateLabel)} <span class="field-line"></span></span>
    <span class="field-inline">${escapeHtml(d.signatureLabel)} <span class="field-line"></span></span>
  </div>
</div>`
  };
}

function habitsToMaintain(d) {
  return {
    id: 'habitos-para-mantener', kicker: d.eyebrow, footerLeft: 'HÁBITOS PARA MANTENER',
    body: `
<h1>${escapeHtml(d.title)}</h1>
<p>${escapeHtml(d.intro)}</p>
<div class="habit-grid">
  ${d.habits.map(h => `
  <div class="pillar">
    <span class="letter-badge">${escapeHtml(h.letter)}</span>
    <span class="pillar__title">${escapeHtml(h.title)}</span>
    <span class="pillar__body">${escapeHtml(h.body)}</span>
  </div>`).join('')}
</div>`
  };
}

function finalMessage(d) {
  return {
    id: 'mensaje-final', kicker: d.eyebrow, footerLeft: 'MENSAJE FINAL',
    body: `
<h1>${escapeHtml(d.title)}</h1>
<p>${escapeHtml(d.intro)}</p>
<div class="achievement-grid">
  ${d.achievements.map((a, i) => `
  <div class="pillar">
    ${icon(['measure', 'checklist', 'certificate', 'leaf'][i] || 'checklist', 'class="pillar__icon"')}
    <span class="pillar__title">${escapeHtml(a.title)}</span>
    <span class="pillar__body">${escapeHtml(a.body)}</span>
  </div>`).join('')}
</div>
<div class="closing-line">
  <p class="h2">${escapeHtml(d.closingLine)}</p>
  <p class="text-soft">${escapeHtml(d.closingTagline)}</p>
</div>
<div class="page-filler-photo">${photoPlaceholder(d.photoDescription, 'Mensaje final')}</div>`
  };
}

function backCover(d) {
  return {
    id: 'contraportada', extraClass: 'page--back-cover', noKicker: true, footerLeft: '',
    body: `
<div class="back-cover">
  <h1>${escapeHtml(d.title)}</h1>
  <p class="editorial-quote editorial-quote--center">${escapeHtml(d.tagline)}</p>
  <div class="back-cover__about">
    <h3>${escapeHtml(d.aboutTitle)}</h3>
    <p class="text-soft">${escapeHtml(d.aboutBody)}</p>
  </div>
  <p class="back-cover__copyright">${escapeHtml(d.copyright)}</p>
</div>`
  };
}

module.exports = {
  cover, toc, welcome, methodology, whatToExpect, prepChecklist, initialAssessment,
  chapterOpener, weeklyClose, halfway, calendarOverview, finalResults,
  workbookMotive, workbookRelapse, workbookLetter, certificate, habitsToMaintain,
  finalMessage, backCover,
};
