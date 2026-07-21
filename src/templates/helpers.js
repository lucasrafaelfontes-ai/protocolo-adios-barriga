'use strict';

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Envuelve el contenido de una página en la sección física A4. */
function page({ id, weekClass = '', kicker = '', footerLeft = '', pageNumber = '', extraClass = '', noFooterPage = false, noKicker = false, body }) {
  return `
<section class="page ${weekClass} ${extraClass}" id="${id}" data-page="${pageNumber}">
  <div class="page-inner">
    ${kicker && !noKicker ? `<div class="page-kicker"><span class="eyebrow">${kicker}</span></div>` : ''}
    <div class="page-body">
      ${body}
    </div>
    ${noFooterPage ? '' : `<footer class="page-footer">
      <span>${footerLeft}</span>
      <span>${pageNumber}</span>
    </footer>`}
  </div>
</section>`;
}

function photoPlaceholder(description, captionPrefix = 'Placeholder fotográfico') {
  return `
<div class="photo-placeholder">
  <span class="photo-placeholder__caption">${captionPrefix} — ${escapeHtml(description)}</span>
</div>`;
}

module.exports = { escapeHtml, page, photoPlaceholder };
