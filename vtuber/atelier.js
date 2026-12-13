(() => {
  // Individual portfolio pages share this footer across both catalogs.
  const footerNav=document.querySelector('.stellar-footer nav');
  if (footerNav && !footerNav.querySelector('a[href^="/privacy"]')) {
    const policy=document.createElement('a');
    policy.href='/privacy/';
    policy.textContent='プライバシーポリシー';
    footerNav.append(policy);
  }
  const menu=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.site-nav');
  // The common preview script owns menu state and Escape.
  function closeNav() {
    if (menu.getAttribute('aria-expanded')==='true') menu.click();
  }
  document.addEventListener('click', e => {
    if (!menu.contains(e.target) && !nav.contains(e.target)) closeNav();
  });
  matchMedia('(max-width:760px)').addEventListener('change', closeNav);

  // A fixed choice for the entire grid. Works links still open the original art.
  const grid=document.querySelector('#works-preview-list,[data-catalog]:not([data-catalog-kind="mini"]) [data-catalog-grid]');
  if (grid) {
    const chooser=document.createElement('div');
    chooser.className='view-options';
    chooser.setAttribute('role','group');
    chooser.setAttribute('aria-label','制作実績の表示切り替え');
    const buttons=['アップ','全身'].map((label,index)=>{
      const button=document.createElement('button');
      button.type='button';
      button.textContent=label;
      button.setAttribute('aria-controls',grid.id);
      button.setAttribute('aria-pressed',String(index===0));
      button.addEventListener('click',()=>{
        grid.classList.toggle('full-length',index===1);
        buttons.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
      });
      chooser.append(button);
      return button;
    });
    document.querySelector('#samples .showcase-header,.catalog-top').append(chooser);
  }

  const archive=document.querySelector('[data-catalog]');
  if (!archive) return;
  // Keep the full select width even when a long genre name is active.
  const resultBar=document.createElement('div');
  resultBar.className='result-summary';
  const count=archive.querySelector('[data-catalog-status]');
  count.before(resultBar);
  resultBar.append(count,archive.querySelector('[data-catalog-clear]'));
  const query=archive.querySelector('input[type=search]');
  const compact=matchMedia('(max-width:360px)');
  const hint=query.placeholder;
  function resizeHint() { query.placeholder=compact.matches?'名前・衣装で検索':hint; }
  compact.addEventListener('change',resizeHint);
  resizeHint();
})();

// Keep original files intact. A local CSS mask hides the paper around a drawing.
// Only the outside edge can start a scan, so white eyes, highlights and clothes
// enclosed by the line art retain their original opacity.
(() => {
  if (!CSS.supports('mask-image','url("")') && !CSS.supports('-webkit-mask-image','url("")')) return;
  const selector='img[data-paper]';
  function mask(img) {
    if (!img.naturalWidth || img.dataset.paper) return;
    img.dataset.paper='loaded';
    try {
      const canvas=document.createElement('canvas');
      const scale=Math.min(1,1500/Math.max(img.naturalWidth,img.naturalHeight));
      const w=canvas.width=Math.round(img.naturalWidth*scale);
      const h=canvas.height=Math.round(img.naturalHeight*scale);
      const ctx=canvas.getContext('2d',{willReadFrequently:true});
      ctx.drawImage(img,0,0,w,h);
      const {data}=ctx.getImageData(0,0,w,h);
      const n=w*h, pixels=new Uint8Array(n), queue=new Uint32Array(n);
      let head=0, tail=0;
      for(let i=0,j=0;i<n;i++,j+=4){
        const low=Math.min(data[j],data[j+1],data[j+2]);
        pixels[i]=(data[j+3]<10 || (low>=240 && Math.max(data[j],data[j+1],data[j+2])-low<13))?1:0;
      }
      function visit(i){
        if(pixels[i]===1){pixels[i]=2;queue[tail++]=i}
      }
      for(let x=0;x<w;x++){visit(x);visit(n-w+x)}
      for(let i=0;i<n;i+=w){visit(i);visit(i+w-1)}
      while(head<tail){
        const i=queue[head++], x=i%w;
        if(x) visit(i-1);
        if(x<w-1) visit(i+1);
        if(i>=w) visit(i-w);
        if(i<n-w) visit(i+w);
      }
      if(tail<.01*n || tail>.96*n) return;
      const alpha=ctx.createImageData(w,h);
      for(let i=0;i<n;i++){
        if(pixels[i]===2) continue;
        const j=i*4;
        const edge=pixels[i-1]===2||pixels[i+1]===2||pixels[i-w]===2||pixels[i+w]===2;
        alpha.data[j+3]=edge ? (248-Math.min(data[j],data[j+1],data[j+2]))*4 : 255;
      }
      ctx.putImageData(alpha,0,0);
      const url='url("'+canvas.toDataURL('image/png')+'")';
      img.style.webkitMaskImage=img.style.maskImage=url;
      img.style.webkitMaskSize=img.style.maskSize='100% 100%';
      img.dataset.paper='masked';
    } catch { /* Keep the drawing visible when canvas is unavailable. */ }
  }
  document.addEventListener('load',e=>{if(e.target.matches?.(selector)) mask(e.target)},true);
  document.querySelectorAll(selector).forEach(mask);
})();
