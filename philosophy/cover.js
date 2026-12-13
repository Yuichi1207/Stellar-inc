(() => {
  const movie = document.querySelector('.company-title video');
  const toggle = document.querySelector('.cover-toggle');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const phone = matchMedia('(max-width: 600px)');
  const auto = () => !reduce.matches && !navigator.connection?.saveData;
  let enabled = auto();
  let visible = false;

  function showState(playing) {
    toggle.classList.toggle('playing', playing);
    toggle.setAttribute('aria-label', playing ? '背景動画を一時停止' : '背景動画を再生');
  }

  function sync() {
    if (!enabled || !visible || document.hidden) {
      movie.pause();
      return;
    }
    const source = phone.matches ? movie.dataset.mobile : movie.dataset.desktop;
    if (movie.getAttribute('src') !== source) {
      movie.classList.remove('ready');
      movie.muted = true;
      movie.src = source;
    }
    movie.play().catch(error => {
      if (error.name === 'AbortError') return;
      enabled = false;
      showState(false);
    });
  }

  movie.addEventListener('playing', () => {
    movie.classList.add('ready');
    showState(true);
  });
  movie.addEventListener('pause', () => showState(false));
  movie.addEventListener('error', () => {
    movie.classList.remove('ready');
    toggle.hidden = true;
    enabled = false;
  });
  toggle.addEventListener('click', () => {
    enabled = movie.paused;
    sync();
  });
  reduce.addEventListener('change', () => {
    enabled = auto();
    sync();
  });
  phone.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(movie);
  toggle.hidden = false;
})();
