(()=>{
 const bar=document.querySelector('.mast'),menu=bar.querySelector('.menu'),panel=document.querySelector('dialog');
 const topScene=document.querySelector('.scene');
 function refresh(){bar.classList.toggle('solid',topScene ? topScene.getBoundingClientRect().top < -4 : scrollY>48)}
 refresh();
 addEventListener('scroll',refresh,{passive:true});
 menu.onclick=()=>{panel.showModal();menu.setAttribute('aria-expanded','true')};
 panel.onclose=()=>menu.setAttribute('aria-expanded','false');
 panel.onclick=e=>{if(e.target===panel||e.target.closest('a,button'))panel.close()};

 let active=null,closeTimer;
 function show(toggle){
  clearTimeout(closeTimer);
  if(active){
   active.setAttribute('aria-expanded','false');
   document.getElementById(active.getAttribute('aria-controls')).hidden=true;
  }
  active=toggle;
  if(active){
   active.setAttribute('aria-expanded','true');
   document.getElementById(active.getAttribute('aria-controls')).hidden=false;
  }
 }
 for(const group of bar.querySelectorAll('.nav-group')){
  const toggle=group.querySelector('.nav-toggle');
  toggle.hidden=false;
  toggle.onclick=()=>show(active===toggle ? null : toggle);
  group.onpointerenter=()=>{if(active===toggle)clearTimeout(closeTimer)};
  group.querySelector('a').onpointerenter=e=>{
   if(e.pointerType==='mouse' && !active?.parentNode.contains(document.activeElement))show(toggle);
  };
  group.onpointerleave=()=>{
   if(active===toggle && !group.contains(document.activeElement))closeTimer=setTimeout(()=>show(null),150);
  };
  group.onfocusout=e=>{if(active===toggle && !group.contains(e.relatedTarget))show(null)};
 }
 document.addEventListener('pointerdown',e=>{
  if(active && !active.parentNode.contains(e.target))show(null);
 });
 document.addEventListener('keydown',e=>{
  if(active && e.key==='Escape'){
   if(active.parentNode.contains(document.activeElement))active.focus();
   show(null);
  }
 });
 bar.addEventListener('click',e=>{if(e.target.closest('a'))show(null)});
 matchMedia('(min-width: 840px)').addEventListener('change',e=>{if(e.matches)panel.close();else show(null)});
})();
