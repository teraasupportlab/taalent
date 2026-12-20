/* TAAIent – sAAm kijkt één keer boven de modulekaarten bij het openen van het menu. */
(() => {
  'use strict';
  const view = document.getElementById('view');
  if (!view) return;
  const spriteURL = new URL('assets/saam-killroy.png', document.baseURI).href;
  const sprite = new Image();
  sprite.src = spriteURL;
  let wasMenu = false;
  let active = null;
  let generation = 0;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');

  function position(menu, figure) {
    const grid = menu.querySelector('.modules');
    if (!grid || !figure.isConnected) return;
    const m = menu.getBoundingClientRect();
    const g = grid.getBoundingClientRect();
    const bottom = g.top + 6;
    const obstacles = [...menu.querySelectorAll('.sectionhead h1,.sectionhead p,.sectionhead .language-menu,.sectionhead .progressbox')].map(e => {
      if (e.matches('h1,p')) {
        const r = document.createRange();
        r.selectNodeContents(e);
        return r.getBoundingClientRect();
      }
      return e.getBoundingClientRect();
    });
    let best = null;
    // Zoek werkelijk vrije ruimte boven de kaarten; nooit tekst of bediening afdekken.
    for (const w of [120,112,100,90,80,70,62,54]) {
      const h = w * 77 / 120;
      if (bottom - h < m.top + 1) continue;
      let gaps = [[g.left + 4, g.right - 4]];
      for (const r of obstacles) {
        if (r.bottom < bottom - h || r.top > bottom) continue;
        gaps = gaps.flatMap(([l, k]) => {
          const a = r.left - 5, b = r.right + 5;
          if (a >= k || b <= l) return [[l,k]];
          return [[l,Math.min(k,a)],[Math.max(l,b),k]].filter(([x,y])=>y>x);
        });
      }
      const center = (g.left + g.right) / 2;
      for (const [l,r] of gaps) {
        if (r-l < w) continue;
        const x = Math.max(l, Math.min(center-w/2,r-w));
        const score = Math.abs(x+w/2-center);
        if (!best || score < best.score) best = { x, w, h, score };
      }
      if (best) break;
    }
    if (!best) {
      // Zeer smalle schermen: geen obstakels of verschuivingen introduceren.
      figure.style.visibility = 'hidden';
      return;
    }
    figure.style.visibility = 'visible';
    figure.style.setProperty('--killroy-width', best.w + 'px');
    figure.style.left = (best.x-m.left) + 'px';
    figure.style.top = (bottom-best.h-m.top) + 'px';
  }

  function play(menu) {
    const figure = document.createElement('div');
    figure.className = 'saam-killroy';
    figure.setAttribute('aria-hidden','true');
    const picture = () => '<img class="kr-sprite" src="' + spriteURL + '" alt="" draggable="false">';
    figure.innerHTML = '<div class="kr-head">' + picture() +
      '<div class="kr-eyes"><i class="kr-eye"></i><i class="kr-eye"></i></div><i class="kr-mouth"></i></div>' +
      '<div class="kr-hand kr-left">' + picture() + '</div><div class="kr-hand kr-right">' + picture() + '</div>';
    menu.append(figure);
    active = {menu, figure};
    position(menu, figure);
    const cleanup = () => {
      if (active?.figure === figure) active = null;
      figure.remove();
    };
    figure.querySelector('.kr-left').addEventListener('animationend', cleanup, {once:true});
    setTimeout(cleanup, 6800);
  }

  async function check() {
    const menu = view.querySelector(':scope > .menu');
    if (!menu) {
      if (wasMenu) generation++;
      wasMenu = false;
      active = null;
      return;
    }
    if (wasMenu) return;
    wasMenu = true;
    const id = ++generation;
    if (motion.matches) return;
    try { await sprite.decode(); } catch { return; }
    if (generation !== id || !menu.isConnected || motion.matches) return;
    play(menu);
  }

  new MutationObserver(check).observe(view, {childList:true});
  window.addEventListener('resize', () => {
    if (active) position(active.menu,active.figure);
  }, {passive:true});
  check();
})();
