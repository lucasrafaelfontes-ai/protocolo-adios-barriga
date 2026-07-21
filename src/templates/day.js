'use strict';
const { escapeHtml, photoPlaceholder } = require('./helpers');
const { icon } = require('./icons');

function trackers(day) {
  const glasses = Array.from({ length: 8 }, (_, i) =>
    `<span class="water-tracker__glass${i < 2 ? ' is-filled' : ''}"></span>`).join('');
  const scale = () => Array.from({ length: 5 }, () => `<span class="scale-tracker__dot"></span>`).join('');
  return `
<div class="day-trackers">
  <div class="tracker-row tracker-row--3">
    <div class="tracker">
      <span class="tracker__label">Agua</span>
      <div class="water-tracker">${glasses}</div>
    </div>
    <div class="tracker">
      <span class="tracker__label">Energía</span>
      <div class="scale-tracker">${scale()}</div>
    </div>
    <div class="tracker">
      <span class="tracker__label">Ánimo</span>
      <div class="scale-tracker">${scale()}</div>
    </div>
  </div>
  <div class="tracker-row">
    <div class="tracker"><span class="tracker__label">Victoria del día</span><span class="field-line"></span></div>
    <div class="tracker"><span class="tracker__label">Peso / medidas (opc.)</span><span class="field-line"></span></div>
  </div>
  <div class="tracker">
    <span class="tracker__label">${escapeHtml(day.reflectionQuestion)}</span>
    <span class="field-line"></span>
  </div>
</div>`;
}

function badges(day) {
  return `
<div class="badge-row">
  <div class="badge"><span class="badge__label">Dificultad</span><span class="badge__value">${escapeHtml(day.badges.difficulty)}</span></div>
  <div class="badge"><span class="badge__label">Tiempo</span><span class="badge__value">${escapeHtml(day.badges.time)}</span></div>
  <div class="badge"><span class="badge__label">Prioridad</span><span class="badge__value">${escapeHtml(day.badges.priority)}</span></div>
</div>`;
}

function microlearning(day) {
  return `
<div class="callout">
  ${icon('advice', 'class="callout__icon"')}
  <div>
    <h3>${escapeHtml(day.microlearning.heading)}</h3>
    <p class="text-soft">${escapeHtml(day.microlearning.body)}</p>
  </div>
</div>`;
}

function pillars(day) {
  return `
<div class="pillar-grid">
  <div class="pillar">${icon('movement', 'class="pillar__icon"')}<span class="pillar__title">${escapeHtml(day.movement.title)}</span><span class="pillar__body">${escapeHtml(day.movement.body)}</span></div>
  <div class="pillar">${icon('nutrition', 'class="pillar__icon"')}<span class="pillar__title">${escapeHtml(day.nutrition.title)}</span><span class="pillar__body">${escapeHtml(day.nutrition.body)}</span></div>
  <div class="pillar">${icon('hydration', 'class="pillar__icon"')}<span class="pillar__title">${escapeHtml(day.hydration.title)}</span><span class="pillar__body">${escapeHtml(day.hydration.body)}</span></div>
</div>`;
}

function pillarsList(day) {
  const rows = [
    ['movement', day.movement],
    ['nutrition', day.nutrition],
    ['hydration', day.hydration],
    ['advice', { title: 'Consejo del día', body: day.advice }],
  ];
  return `
<div class="day-grid--b">
  ${rows.map(([iconName, p], i) => `
  <div class="step-list__item">
    <span class="step-number">${i + 1}</span>
    <div>${icon(iconName, 'class="pillar__icon"')}<span class="pillar__title">${escapeHtml(p.title)}</span><span class="pillar__body">${escapeHtml(p.body)}</span></div>
  </div>`).join('')}
</div>`;
}

function header(day) {
  return `
<div class="day-header">
  <span class="chapter-mark chapter-mark--day">${String(day.day).padStart(2, '0')}</span>
  <div>
    <span class="eyebrow">${day.day} de 21 días</span>
    <blockquote class="editorial-quote">${escapeHtml(day.quote)}</blockquote>
    <p class="day-objective">${escapeHtml(day.objective)}</p>
  </div>
</div>`;
}

function todayTarget(day) {
  return `
<div class="today-target">
  ${icon('checklist', 'class="today-target__icon"')}
  <span class="today-target__text">${escapeHtml(day.todayTarget)}</span>
</div>`;
}

function dayA(day) {
  return `
${header(day)}
${microlearning(day)}
${pillars(day)}
${todayTarget(day)}
${badges(day)}
${trackers(day)}`;
}

function dayB(day) {
  return `
<div class="day-grid--c">
  <div>
    ${header(day)}
    ${microlearning(day)}
    ${todayTarget(day)}
    ${badges(day)}
  </div>
  <div>
    ${pillarsList(day)}
  </div>
</div>
${trackers(day)}`;
}

function dayC(day) {
  return `
${header(day)}
<div class="day-grid--c">
  <div>${microlearning(day)}${todayTarget(day)}${badges(day)}</div>
  <div>${pillars(day).replace('pillar-grid', 'pillar-grid pillar-grid--stack')}</div>
</div>
${trackers(day)}`;
}

function pillarsCompact(day) {
  const rows = [
    ['movement', day.movement],
    ['nutrition', day.nutrition],
    ['hydration', day.hydration],
  ];
  return `
<div class="pillar-compact-row">
  ${rows.map(([iconName, p]) => `
  <div class="pillar-compact">
    ${icon(iconName, 'class="pillar-compact__icon"')}
    <span>${escapeHtml(p.title)}</span>
  </div>`).join('')}
</div>`;
}

function dayMilestone(day) {
  return `
<div class="milestone-day">
  ${photoPlaceholder(day.photoDescription, `Cierre día ${day.day}`)}
  <span class="eyebrow">${day.day} de 21 días · Día marco</span>
  <blockquote class="editorial-quote editorial-quote--center">${escapeHtml(day.quote)}</blockquote>
  <p class="day-objective day-objective--center">${escapeHtml(day.objective)}</p>
</div>
${microlearning(day)}
${pillarsCompact(day)}
${todayTarget(day)}
${badges(day)}
${trackers(day)}`;
}

const variants = { a: dayA, b: dayB, c: dayC, milestone: dayMilestone };

function dayPage(day) {
  const render = variants[day.layoutVariant] || dayA;
  return {
    id: `dia-${String(day.day).padStart(2, '0')}`,
    weekClass: `week--${day.week}`,
    extraClass: `page--day layout--${day.layoutVariant}`,
    kicker: `Semana ${day.week} · Día ${String(day.day).padStart(2, '0')}`,
    footerLeft: `SEMANA ${day.week} · DÍA ${String(day.day).padStart(2, '0')}`,
    body: render(day),
  };
}

module.exports = { dayPage };
