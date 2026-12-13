(() => {
  const shell = document.querySelector("[data-catalog]");
  const api = window.StellarCatalog;
  const data = window.STELLAR_WORKS;
  if (!shell || !api || !data) return;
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
  let state = { gender: "all", genre: "all", query: "" };
  let matches = [];
  let shown = 0;
  let pending = null;
  const batchSize = data.page_size || 24;
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) loadMore();
  }, { rootMargin: '480px 0px' }) : null;
  function readState() {
    const params = new URLSearchParams(location.hash.slice(1));
    const gender = params.get("gender") || "all";
    const selectedGenre = params.get('genre') || 'all';
    return { gender: Object.hasOwn(api.labels, gender) ? gender : "all", genre: Object.hasOwn(api.genres, selectedGenre) ? selectedGenre : 'all', query: params.get("q") || "" };
  }
  function writeState() {
    const params = new URLSearchParams();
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
      const matchingGender = api.select(artworks, state.gender, state.query);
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
    matches = api.select(artworks.filter(w => (isMini ? w.mini_asset : w.fullbody_asset) && w.art_frame), state.gender, state.query, state.genre);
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
    status.textContent = `${api.labels[state.gender]}${state.genre !== 'all' ? ` ／ ${api.genres[state.genre]}` : ''} ${matches.length}件${matches.length ? `（${shown}件を表示）` : ''}${state.query ? ` ／「${state.query}」` : ""}`;
    more.hidden = shown >= matches.length;
    moreButton.disabled = false;
    moreButton.textContent = 'さらに表示';
    if (more.hidden) observer?.disconnect();
  }
  function appendBatch() {
    const start = shown;
    const next = matches.slice(start, start + batchSize);
    grid.append(...next.map((work, index) => card(work, start + index)));
    shown += next.length;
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
  window.addEventListener("hashchange", () => { state = readState(); render(); });
  state = readState();
  writeState();
  render();
  shell.querySelector("[data-catalog-controls]").hidden = false;
})();
