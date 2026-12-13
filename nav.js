(()=>{
 const bar=document.querySelector('.mast'),menu=bar.querySelector('button'),panel=document.querySelector('dialog');
 const topScene=document.querySelector('.scene');
 function refresh(){bar.classList.toggle('solid',topScene ? topScene.getBoundingClientRect().top < -4 : scrollY>48)}
 refresh();
 addEventListener('scroll',refresh,{passive:true});
 menu.onclick=()=>{panel.showModal();menu.setAttribute('aria-expanded','true')};
 panel.onclose=()=>menu.setAttribute('aria-expanded','false');
 panel.onclick=e=>{if(e.target===panel||e.target.closest('a,button'))panel.close()};
 matchMedia('(min-width: 840px)').addEventListener('change',e=>{if(e.matches)panel.close()});
})();
