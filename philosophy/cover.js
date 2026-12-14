(() => {
  const movie = document.getElementById('cover-movie');
  const toggle = document.querySelector('.cover-toggle');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  // Pick once for the tallest cover. Keep the same stream across company tabs.
  const highRes = matchMedia('(max-width: 600px), (min-resolution: 1.5dppx), (min-width: 1800px)');
  const sources = [];
  if (highRes.matches && !navigator.connection?.saveData) {
    if (movie.canPlayType('video/mp4; codecs="hvc1.2.4.L150.B0"')) {
      sources.push(movie.dataset.hevc);
    }
    sources.push(movie.dataset.avc);
  }
  sources.push(movie.dataset.hd);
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
    const source = sources[0];
    if (movie.getAttribute('src') !== source) {
      movie.classList.remove('ready');
      movie.muted = true;
      movie.src = source;
    }
    movie.play().catch(error => {
      // The error event tries the next compatible stream.
      if (error.name === 'AbortError' || movie.error || source !== sources[0]) return;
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
    if (sources.length > 1) {
      sources.shift();
      sync();
      return;
    }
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
  document.addEventListener('visibilitychange', sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(movie);
  toggle.hidden = false;
})();
