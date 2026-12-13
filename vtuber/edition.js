(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => reduce.matches;
  // The triptych is still until pressed. Never auto-advance or play media.
  const plates = document.querySelector('.plates');
  const portraits = Array.from(plates.querySelectorAll('button'));
  function expand(active) {
    for (const panel of portraits) {
      panel.setAttribute('aria-pressed', String(panel === active));
    }
  }
  portraits.forEach(panel => {
    panel.addEventListener('click', () => {
      expand(panel.getAttribute('aria-pressed') === 'true' ? null : panel);
    });
  });
  plates.addEventListener('keydown', event => {
    if (event.key === 'Escape') expand(null);
  });

  // Animate only on first entry. No hidden state in the stylesheet.
  function unveil() {
    if (reduce.matches || !Element.prototype.animate) return;
    const animated=new Set();
    const observer=new IntersectionObserver(entries => {
      for (const {target,isIntersecting} of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (still()) continue;
        const print=target.matches('.cast-prints a');
        const delay=target.matches('.cast-prints a,#flow li')
          ? Array.from(target.parentElement.children).indexOf(target)*85 : 0;
        const start=print ? {clipPath:'inset(0 0 0 100%)'} : {opacity:.15,translate:'0 22px'};
        const end=print ? {clipPath:'inset(0 0 0 0)'} : {opacity:1,translate:'0 0'};
        const effect=target.animate([start,end],{duration:print?1050:750,delay,fill:'backwards',easing:'cubic-bezier(.17,.74,.15,1)'});
        animated.add(effect);
        effect.onfinish=effect.oncancel=()=>animated.delete(effect);
      }
    },{rootMargin:'0px 0px -3% 0px'});
    document.querySelectorAll('.folio,#flow li,.plan-card,.cast-prints a').forEach(el=>observer.observe(el));
    reduce.addEventListener('change',() => {
      if (reduce.matches) animated.forEach(a=>a.cancel());
    });
  }
  unveil();
})();
