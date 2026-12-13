(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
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

  const gallery=document.querySelector('#works-preview-list');
  function views() {
    const chooser=document.createElement('div');
    chooser.className='view-options';
    chooser.setAttribute('role','group');
    chooser.setAttribute('aria-label','制作実績の表示切り替え');
    const choices=['全身','アップ'].map((label,index)=>{
      const button=document.createElement('button');
      button.type='button';
      button.textContent=label;
      button.setAttribute('aria-controls',gallery.id);
      button.setAttribute('aria-pressed',String(!index));
      button.onclick=()=>{
        choices.forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
        gallery.classList.toggle('close-up',!!index);
        if (!index) return;
        for (const img of gallery.querySelectorAll('.fullbody-framed-image[src$="-card.webp"]')) {
          const full=new Image();
          full.src=img.src.replace('-card.webp','.webp');
          full.decode().then(()=>img.src=full.src).catch(()=>{});
        }
      };
      chooser.append(button);
      return button;
    });
    document.querySelector('#samples .showcase-header').append(chooser);
  }

  // Match the on-page bounds even when an illustration has transparent padding.
  function loupe() {
    const lens=document.createElement('div');
    lens.className='detail-lens';
    lens.setAttribute('aria-hidden','true');
    lens.hidden=true;
    document.body.append(lens);
    let active, frame, zoomImage;
    function hide() {
      active=null;
      cancelAnimationFrame(frame);
      lens.hidden=true;
    }
    function move(e) {
      if (!fine.matches || e.pointerType==='touch' || gallery.classList.contains('close-up')) return hide();
      const target=e.currentTarget.querySelector('img');
      if (!target?.naturalWidth) return;
      const bounds=target.getBoundingClientRect();
      const dx=e.clientX-bounds.left, dy=e.clientY-bounds.top;
      if (dx<0 || dy<0 || dx>bounds.width || dy>bounds.height) return hide();
      if (active!==target) {
        active=target;
        const full=new Image();
        full.alt='';
        full.src=target.src.replace('-card.webp','.webp');
        zoomImage=target.cloneNode();
        zoomImage.removeAttribute('class');
        zoomImage.loading='eager';
        zoomImage.alt='';
        lens.replaceChildren(zoomImage);
        full.decode().then(() => {
          if (active===target) zoomImage.src=full.src;
        }).catch(() => {}); // The card is a usable fallback.
        lens.style.background=getComputedStyle(e.currentTarget).backgroundColor;
        lens.hidden=false;
        if (!still()) lens.animate([{scale:'.76',opacity:0},{scale:'1',opacity:1}],{duration:250,easing:'ease-out'});
      }
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(() => {
        const radius=lens.offsetWidth/2;
        const zoom=3.25;
        lens.style.transform='translate3d('+(e.clientX-radius)+'px,'+(e.clientY-radius)+'px,0)';
        zoomImage.style.width=(bounds.width*zoom)+'px';
        zoomImage.style.transform='translate('+(radius-dx*zoom-1)+'px,'+(radius-dy*zoom-1)+'px)';
      });
    }
    document.querySelectorAll('#samples .work-body-stage').forEach(el => {
      el.addEventListener('pointermove',move);
      el.addEventListener('pointerleave',hide);
      el.addEventListener('pointerdown',hide);
    });
    window.addEventListener('scroll',hide,{passive:true});
    window.addEventListener('blur',hide);
    window.addEventListener('keydown',hide);
    fine.addEventListener('change',hide);
  }

  // Animate only on first entry. No hidden state in the stylesheet.
  function unveil() {
    if (reduce.matches || !Element.prototype.animate) return;
    const animated=new Set();
    const observer=new IntersectionObserver(entries => {
      for (const {target,isIntersecting} of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (still()) continue;
        const print=target.matches('.cast-prints a,.study-art');
        const delay=target.matches('.cast-prints a,#flow li')
          ? Array.from(target.parentElement.children).indexOf(target)*85 : 0;
        const start=print ? {clipPath:'inset(0 0 0 100%)'} : {opacity:.15,translate:'0 22px'};
        const end=print ? {clipPath:'inset(0 0 0 0)'} : {opacity:1,translate:'0 0'};
        const effect=target.animate([start,end],{duration:print?1050:750,delay,fill:'backwards',easing:'cubic-bezier(.17,.74,.15,1)'});
        animated.add(effect);
        effect.onfinish=effect.oncancel=()=>animated.delete(effect);
      }
    },{rootMargin:'0px 0px -3% 0px'});
    document.querySelectorAll('.showcase-header,.showcase-bottom,.folio,.study-art,#flow li,.plan-card,.cast-prints a').forEach(el=>observer.observe(el));
    reduce.addEventListener('change',() => {
      if (reduce.matches) animated.forEach(a=>a.cancel());
    });
  }
  views();
  loupe();
  unveil();
})();
