'use strict';
/* Sistema de íconos — trazo único 1.5pt, sin relleno. Ver docs/IDENTIDADE_VISUAL.md */

const shell = (inner, extra = '') =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${inner}</svg>`;

const icons = {
  movement: shell('<circle cx="12" cy="4.5" r="1.8"/><path d="M12 7v5l-3.5 3.5M12 12l3.5 3.5M9 9.5 6 11M15 9.5l3 1.5"/>'),
  nutrition: shell('<path d="M6 3c-1.5 2-1.5 5 0 7s3.5 2 3.5 2M12 3v4M9.5 21c0-4 1-6 2.5-6s2.5 2 2.5 6M4 21h16"/>'),
  hydration: shell('<path d="M12 3c3 4 5 7.2 5 10a5 5 0 0 1-10 0c0-2.8 2-6 5-10Z"/>'),
  advice: shell('<circle cx="12" cy="10" r="6"/><path d="M9.5 21h5M10 18v3M14 18v3M9 10h6M12 7v6"/>'),
  sleep: shell('<path d="M15 4a8 8 0 1 0 6 12.6A8.5 8.5 0 0 1 15 4Z"/>'),
  mood: shell('<circle cx="12" cy="12" r="8"/><path d="M9 10h.01M15 10h.01M8.5 15c1 1.2 2.2 1.8 3.5 1.8s2.5-.6 3.5-1.8"/>'),
  energy: shell('<path d="M13 2 5 13h5l-1 9 8-11h-5l1-9Z"/>'),
  checklist: shell('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8.5 12 2.3 2.3L16 9.5"/>'),
  calendar: shell('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 9.5h16M8 3v3M16 3v3"/>'),
  measure: shell('<rect x="3.5" y="8" width="17" height="8" rx="1.5"/><path d="M7 8v3M10.5 8v3M14 8v3M17.5 8v3"/>'),
  certificate: shell('<circle cx="12" cy="9" r="5.5"/><path d="m9 13.5-1.5 6L12 17l4.5 2.5-1.5-6"/>'),
  leaf: shell('<path d="M5 19c8-1 13-6 14-14-8 1-13 6-14 14Z"/><path d="M6.5 17.5 15 9"/>'),
  drop_target: shell('<path d="M12 3c3 4 5 7.2 5 10a5 5 0 0 1-10 0c0-2.8 2-6 5-10Z"/>'),
  water_glass: shell('<path d="M6 3h12l-1.5 16a2 2 0 0 1-2 1.8h-5a2 2 0 0 1-2-1.8L6 3Z"/><path d="M6.7 8h10.6"/>'),
};

function icon(name, extraAttrs = '') {
  return icons[name] ? icons[name].replace('aria-hidden="true"', `aria-hidden="true" ${extraAttrs}`) : '';
}

module.exports = { icon };
