(() => {
  const shell = document.querySelector("[data-catalog]");
  const api = window.StellarCatalog;
  const data = window.STELLAR_WORKS;
  if (!shell || !api || !data) return;
  const showcase = window.StellarShowcase;
  const kinds = [...shell.querySelectorAll('.works-kind-nav a')];
  const original = kinds.find(link => link.hasAttribute('aria-current'));
  const isMini = shell.dataset.catalogKind === "mini";
  const artworks = (isMini ? data.mini_works : data.works) || [];
  const grid = shell.querySelector("[data-catalog-grid]");
  const form = shell.querySelector("[data-catalog-search]");
  const input = form.querySelector("input");
  const status = shell.querySelector("[data-catalog-status]");
  const more = shell.querySelector("[data-catalog-more]");
  const moreButton = more.querySelector("button");
  const empty = shell.querySelector("[data-catalog-empty]");
  const prefix = shell.dataset.prefix || "";
  const filters = [...shell.querySelectorAll("[data-catalog-gender]")];
  const genre = shell.querySelector('[data-catalog-genre]');
  const clear = shell.querySelector('[data-catalog-clear]');
  const catalogItems = artworks.filter(w => (isMini ? w.mini_asset : w.fullbody_asset) && w.art_frame);
  let state = { gender: "all", genre: "all", query: "" };
  let matches = [];
  let shown = 0;
  let pending = null;
  const batchSize = data.page_size || 24;
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) loadMore();
  }, { rootMargin: '480px 0px' }) : null;
  // Track the visible rows separately from the preloaded batches.
  const header = document.querySelector('.stellar-header');
  const bar = document.createElement('div');
  bar.className = 'catalog-progress';
  bar.innerHTML = '<div class="catalog-progress-inner">' +
    '<div class="catalog-progress-count"><b class="catalog-progress-range"></b><span class="catalog-progress-total"></span></div>' +
    '<div class="catalog-progress-rail" role="progressbar" aria-label="制作実績の表示位置" aria-valuemin="0">' +
      '<div class="catalog-progress-fill"><svg class="catalog-progress-star" aria-hidden="true" viewBox="0 0 28 24">' +
        '<path fill="#ffb82e" stroke="white" stroke-width="1.4" d="M11 0Q12 10 22 11Q12 12 11 22Q10 12 0 11Q10 10 11 0Z"/>' +
        '<path fill="#12bada" d="M22 12Q22.5 17.5 28 18Q22.5 18.5 22 24Q21.5 18.5 16 18Q21.5 17.5 22 12Z"/>' +
      '</svg></div></div>' +
    '<span class="catalog-progress-loaded"></span>' +
    '<button class="catalog-progress-up" type="button" aria-label="一覧の先頭に戻る" title="一覧の先頭に戻る">' +
      '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M10 17V4M4 10l6-6 6 6"/></svg></button></div>';
  header.after(bar);
  const range = bar.querySelector('.catalog-progress-range');
  const total = bar.querySelector('.catalog-progress-total');
  const rail = bar.querySelector('.catalog-progress-rail');
  const loaded = bar.querySelector('.catalog-progress-loaded');
  const number = new Intl.NumberFormat('ja-JP');
  let frame = 0, lastRange = '', headerHeight = 0;
  function scheduleProgress() {
    if (!frame) frame = requestAnimationFrame(updateProgress);
  }
  function measure() {
    headerHeight = header.offsetHeight;
    bar.style.setProperty('--header-edge', headerHeight+'px');
    grid.style.setProperty('--catalog-top', headerHeight+'px');
    scheduleProgress();
  }
  function updateProgress() {
    frame = 0;
    const rect = grid.getBoundingClientRect();
    const top = headerHeight + bar.offsetHeight;
    const bottom = window.visualViewport?.height ?? window.innerHeight;
    const tracking = shown > 0 && rect.top <= headerHeight && rect.bottom > top && bottom > top;
    bar.classList.toggle('is-tracking', tracking);
    if (!tracking) return;

    // Search actual card positions. A landscape piece can occupy two columns,
    // and cards in one row can end at different heights.
    const cards = grid.children;
    function firstStartingAt(y) {
      let lo = 0, hi = cards.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (cards[mid].getBoundingClientRect().top < y) lo = mid + 1;
        else hi = mid;
      }
      return lo;
    }
    const last = firstStartingAt(bottom);
    let first = firstStartingAt(top);
    if (first > 0) {
      // Inspect just the row crossing the bar, including partially visible cards.
      const previousTop = cards[first - 1].getBoundingClientRect().top;
      let i = first - 1;
      while (i >= 0) {
        const bounds = cards[i].getBoundingClientRect();
        if (bounds.top !== previousTop) break;
        if (bounds.bottom > top) first = i;
        i--;
      }
    }
    if (first >= last) {
      bar.classList.remove('is-tracking');
      return;
    }
    first++;
    const label = first === last ? number.format(first) : number.format(first)+'–'+number.format(last);
    if (label === lastRange) return;
    lastRange = label;
    range.textContent = label;
    rail.style.setProperty('--position', (100 * last / matches.length)+'%');
    rail.setAttribute('aria-valuenow', last);
    rail.setAttribute('aria-valuetext', matches.length+'件中、'+label+'件目を表示中');
  }
  function syncProgress() {
    lastRange = '';
    total.textContent = '全'+number.format(matches.length)+'件';
    loaded.textContent = '';
    if (state.category) {
      loaded.textContent = kinds.find(link => link.dataset.kind === state.category).textContent;
    } else {
      const amount = document.createElement('b');
      amount.textContent = shown === matches.length ? '全' : number.format(shown);
      loaded.append(amount,'件読み込み済み');
    }
    rail.setAttribute('aria-valuemax', matches.length);
    scheduleProgress();
  }
  bar.querySelector('button').addEventListener('click', () => {
    const heading = shell.querySelector('h1');
    heading.tabIndex = -1;
    heading.focus({preventScroll:true});
    window.scrollTo({top:0, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  });
  window.addEventListener('scroll', scheduleProgress, {passive:true});
  window.addEventListener('resize', measure);
  window.visualViewport?.addEventListener('resize', scheduleProgress);
  window.addEventListener('pageshow', measure);
  if ('ResizeObserver' in window) {
    const size = new ResizeObserver(measure);
    [grid,header,shell.querySelector('.catalog-top')].forEach(el=>size.observe(el));
  }
  measure();
  function readState() {
    const params = new URLSearchParams(location.hash.slice(1));
    const gender = params.get("gender") || "all";
    const selectedGenre = params.get('genre') || 'all';
    const category = params.get('category');
    if (showcase && Object.hasOwn(showcase.collections, category)) {
      return {category, gender: 'all', genre: 'all', query: ''};
    }
    // Existing detail pages and bookmarks link to the old animal genre.
    if (selectedGenre === 'animal') {
      return {gender: 'other', genre: 'all', query: params.get('q') || ''};
    }
    return { gender: Object.hasOwn(api.labels, gender) ? gender : "all", genre: Object.hasOwn(api.genres, selectedGenre) ? selectedGenre : 'all', query: params.get("q") || "" };
  }
  function writeState() {
    const params = new URLSearchParams();
    if (state.category) params.set('category', state.category);
    if (state.gender !== "all") params.set("gender", state.gender);
    if (state.genre !== 'all') params.set('genre', state.genre);
    if (state.query) params.set("q", state.query);
    history.replaceState(null, "", location.pathname + (params.size ? "#" + params : ""));
  }
  function setState(next) {
    state = next;
    writeState();
    render();
  }
  function card(work, index) {
    const item = document.createElement("li");
    item.className = "paired-work-card fullbody-card" + (isMini ? " mini-work-card" : "");
    if (work.accent) item.style.setProperty("--mat", work.accent);
    const link = document.createElement("a");
    link.className = "paired-work-link";
    link.href = prefix + (work.detail_url || "works/" + work.id + ".html");
    const art = document.createElement("span");
    art.className = "work-body-stage";
    const frame = document.createElement("span");
    frame.className = "fullbody-frame";
    const f = work.art_frame;
    frame.style.cssText = `--art-aspect:${f.aspect};--art-width:${f.width}%;--art-left:${f.left}%;--art-top:${f.top}%;--art-scale:${f.scale};`;
    const image = document.createElement("img");
    image.className = "fullbody-framed-image";
    if (work.paper) image.dataset.paper = "";
    image.src = prefix + (isMini ? work.mini_thumb || work.mini_asset : work.fullbody_thumb || work.fullbody_asset);
    image.alt = isMini ? (work.character_name ? work.character_name + "のミニキャラ" : "ミニキャラ：" + (work.features || "キャラクターイラスト").split(/[。、]/).slice(0,3).join("、")) : work.title + "の全身イラスト";
    image.loading = index < 4 ? "eager" : "lazy";
    image.decoding = "async";
    frame.append(image); art.append(frame); link.append(art);
    if (work.character_name) {
      const identity = document.createElement("span");
      identity.className = "work-identity";
      const name = document.createElement("span");
      name.className = "work-name"; name.textContent = work.character_name;
      identity.append(name); link.append(identity);
    }
    const tags = document.createElement('ul');
    tags.className = 'catalog-work-tags';
    tags.setAttribute('aria-label', 'ジャンル');
    (work.genres || ['uncategorized']).slice(0, 2).forEach(g => {
      const tag = document.createElement('li'); tag.textContent = api.genres[g]; tags.append(tag);
    });
    link.append(tags); item.append(link);
    return item;
  }
  function render() {
    input.value = state.query;
    if (genre) {
      genre.value = state.genre;
      const matchingGender = api.select(catalogItems, state.gender, state.query);
      [...genre.options].forEach(option => {
        if (option.value === 'all') return;
        const count = matchingGender.filter(w => (w.genres || []).includes(option.value)).length;
        option.textContent = `${api.genres[option.value]}（${count}）`;
      });
    }
    if (pending !== null) cancelAnimationFrame(pending);
    pending = null;
    observer?.disconnect();
    grid.removeAttribute('aria-busy');
    kinds.forEach(link => link.removeAttribute('aria-current'));
    const active = state.category ? kinds.find(link => link.dataset.kind === state.category) : original;
    active.setAttribute('aria-current', 'page');
    if (state.category) {
      shell.dataset.category = grid.dataset.showcase = state.category;
      matches = showcase.collections[state.category];
      grid.replaceChildren(...matches.map((entry, index) => showcase.tile(state.category, entry, index)));
      shown = grid.childElementCount;
      empty.hidden = clear.hidden = true;
      updateStatus();
      measure();
      return;
    }
    delete shell.dataset.category;
    delete grid.dataset.showcase;
    matches = api.select(catalogItems, state.gender, state.query, state.genre);
    shown = 0;
    grid.replaceChildren();
    filters.forEach(button => { const active = button.dataset.catalogGender === state.gender; button.setAttribute("aria-pressed", String(active)); button.classList.toggle("is-active", active); });
    if (clear) clear.hidden = state.gender === 'all' && state.genre === 'all' && !state.query;
    empty.hidden = matches.length > 0;
    appendBatch();
    if (shown < matches.length) observer?.observe(more);
  }
  function updateStatus() {
    status.hidden = false;
    const count = `${matches.length}件中 ${shown}件を表示`;
    if (state.category) status.textContent = `全${shown}件`;
    else if (state.gender === 'other' && shown === matches.length) {
      status.textContent = `${api.genres.animal} ${shown}件`;
    } else status.textContent = count;
    syncProgress();
    more.hidden = shown >= matches.length;
    moreButton.disabled = false;
    moreButton.textContent = 'さらに表示';
    if (more.hidden) observer?.disconnect();
  }
  function appendBatch() {
    const start = shown;
    const next = matches.slice(start, start + batchSize);
    grid.append(...next.map((work, index) => card(work, start + index)));
    shown = grid.childElementCount;
    updateStatus();
  }
  function loadMore() {
    if (pending !== null || shown >= matches.length) return;
    moreButton.disabled = true;
    moreButton.textContent = '読み込み中…';
    grid.setAttribute('aria-busy', 'true');
    pending = requestAnimationFrame(() => {
      pending = null;
      appendBatch();
      grid.removeAttribute('aria-busy');
    });
  }
  moreButton.addEventListener('click', loadMore);
  filters.forEach(button => button.addEventListener("click", () => setState({ ...state, gender: button.dataset.catalogGender })));
  if (genre) genre.addEventListener('change', () => setState({...state, genre: genre.value}));
  if (clear) clear.addEventListener('click', () => setState({gender: 'all', genre: 'all', query: ''}));
  form.addEventListener("submit", (event) => { event.preventDefault(); setState({ ...state, query: input.value.trim() }); });
  shell.querySelector("[data-catalog-reset]").addEventListener("click", () => setState({ gender: "all", genre: 'all', query: "" }));
  function restoreFilters() {
    setState(readState());
  }
  window.addEventListener("hashchange", restoreFilters);
  restoreFilters();
  shell.querySelector("[data-catalog-controls]").hidden = false;
})();
