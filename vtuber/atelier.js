(() => {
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

  const archive=document.querySelector('[data-catalog]');
  if (!archive) return;
  const query=archive.querySelector('input[type=search]');
  const compact=matchMedia('(max-width:360px)');
  const hint=query.placeholder;
  function resizeHint() { query.placeholder=compact.matches?'名前・衣装で検索':hint; }
  compact.addEventListener('change',resizeHint);
  resizeHint();
  const top=archive.querySelector('.catalog-top');
  const controls=archive.querySelector('.catalog-controls');
  // Preserve search, hash links and pagination from the catalogue.
  function returnToResults() {
    if (archive.getBoundingClientRect().top<0)
      archive.scrollIntoView({block:'start',behavior:'instant'});
    top.scrollTop=0;
  }
  controls.addEventListener('click',e=>{
    if (e.target.closest('[data-catalog-gender],[data-catalog-clear]')) returnToResults();
  });
  controls.addEventListener('change',e=>{
    if (e.target.matches('select')) returnToResults();
  });
  controls.addEventListener('submit',returnToResults);
})();
