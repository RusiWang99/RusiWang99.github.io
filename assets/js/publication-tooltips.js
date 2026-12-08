(function () {
  'use strict';
  const names = document.querySelectorAll('.publication-author-name');
  function position(name) {
    const tip = name.querySelector('.publication-author-tooltip');
    if (!tip) return;
    const viewport = window.visualViewport;
    const edge = (viewport ? viewport.offsetLeft : 0) + 12;
    const end = edge + (viewport ? viewport.width : document.documentElement.clientWidth) - 24;
    tip.style.maxWidth = Math.max(0, Math.min(960, end - edge)) + 'px';
    tip.style.right = 'auto';
    tip.style.left = '0px';
    const anchor = name.getBoundingClientRect();
    const width = tip.getBoundingClientRect().width;
    let left = anchor.left;
    if (left + width > end) left = anchor.right - width;
    left = Math.max(edge, Math.min(left, end - width));
    tip.style.left = (left - anchor.left) + 'px';
    const arrow = Math.max(12, Math.min(anchor.left + Math.min(23, anchor.width / 2) - left, width - 12));
    tip.style.setProperty('--publication-tooltip-arrow', (arrow - 5) + 'px');
    tip.classList.add('publication-author-tooltip--positioned');
  }
  names.forEach(function (name) {
    name.addEventListener('mouseenter', function () { position(name); });
    name.addEventListener('focusin', function () { position(name); });
    name.addEventListener('touchstart', function () { position(name); }, { passive: true });
  });
  function refresh() {
    names.forEach(function (name) {
      if (name.matches(':hover') || name.contains(document.activeElement)) position(name);
    });
  }
  window.addEventListener('resize', refresh);
  window.addEventListener('scroll', refresh, { passive: true, capture: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', refresh);
    window.visualViewport.addEventListener('scroll', refresh);
  }
})();
