(function () {
  'use strict';
  var STORAGE_KEY = 'protocolo-adios-barriga:progreso';
  var state = {};
  try { state = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch (e) { state = {}; }

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* almacenamiento no disponible */ }
  }

  function keyFor(el, index) {
    var page = el.closest('.page');
    return (page ? page.id : 'global') + ':' + el.dataset.trackType + ':' + index;
  }

  function restoreAndBind(selector, type, activeClass) {
    document.querySelectorAll(selector).forEach(function (group) {
      group.dataset.trackType = type;
      var items = Array.prototype.slice.call(group.children);
      items.forEach(function (el, i) {
        var k = keyFor(group, i);
        if (state[k]) el.classList.add(activeClass);
        el.addEventListener('click', function () {
          el.classList.toggle(activeClass);
          state[k] = el.classList.contains(activeClass);
          save();
        });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    restoreAndBind('.water-tracker', 'water', 'is-filled');
    restoreAndBind('.scale-tracker', 'scale', 'is-active');

    document.querySelectorAll('.checklist__box').forEach(function (box, i) {
      var k = 'checklist:' + i;
      if (state[k]) box.classList.add('is-checked');
      box.addEventListener('click', function () {
        box.classList.toggle('is-checked');
        state[k] = box.classList.contains('is-checked');
        save();
      });
    });

    var printButton = document.querySelector('.print-button');
    if (printButton) {
      printButton.addEventListener('click', function (e) {
        e.preventDefault();
        window.print();
      });
    }
  });
})();
