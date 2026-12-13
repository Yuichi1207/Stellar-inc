(() => {
  // Keep the playing cover and its controls mounted. Each URL also works on its own.
  const tabs = document.querySelector('.company-pages');
  const cover = document.querySelector('.subhero');
  const links = [...tabs.querySelectorAll('a')];
  const key = url => url.pathname.replace(/(?:\.html|\/index\.html|\/)$/, '');
  const paths = new Set(links.map(key));
  const pages = new Map([[key(location), document.documentElement.outerHTML]]);
  const metadata = 'link[rel="canonical"],meta[name="description"],meta[property^="og:"],meta[name^="twitter:"],script[type="application/ld+json"]';
  const menus = '#nav-company a, dialog .subnav a, .company-pages a, .company-footer a';
  let current = key(location);
  let request = 0;
  let finishTransition;

  async function getPage(url) {
    const path = key(url);
    if (!pages.has(path)) {
      const response = await fetch(url.pathname + url.search);
      if (!response.ok || key(new URL(response.url)) !== path) throw new Error('Missing company page');
      pages.set(path, await response.text());
    }
    const page = new DOMParser().parseFromString(pages.get(path), 'text/html');
    if (!page.querySelector('.subhero h1') || !page.querySelector('.company-pages + *')) {
      throw new Error('Unexpected company page');
    }
    return page;
  }

  function render(page, path) {
    document.title = page.title;
    document.head.querySelectorAll(metadata).forEach(node => node.remove());
    document.head.append(...page.head.querySelectorAll(metadata));
    const nextCover = page.querySelector('.subhero');
    const expand = nextCover.classList.contains('company-panorama');
    if (expand !== cover.classList.contains('company-panorama')) {
      clearTimeout(finishTransition);
      cover.classList.add('switching');
      cover.classList.toggle('company-panorama', expand);
      cover.classList.toggle('company-title', !expand);
      finishTransition = setTimeout(() => cover.classList.remove('switching'), 850);
    }
    cover.querySelector('.inner').replaceWith(nextCover.querySelector('.inner'));
    const content = page.querySelectorAll('main > .company-pages ~ *');
    while (tabs.nextElementSibling) tabs.nextElementSibling.remove();
    tabs.after(...content);
    for (const link of document.querySelectorAll(menus)) {
      if (key(link) === path) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    current = path;
  }

  async function visit(url, push) {
    const id = ++request;
    const path = key(url);
    try {
      const page = path === current ? null : await getPage(url);
      if (id !== request) return;
      if (push && url.href !== location.href) history.pushState(null, '', url);
      if (page) render(page, path);
      if (push) {
        window.scrollTo({ top: 0, behavior: 'instant' });
        tabs.querySelector('[aria-current="page"]').focus({ preventScroll: true });
      } else if (url.hash) {
        document.getElementById(url.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
      }
    } catch {
      if (id !== request) return;
      if (location.href === url.href) location.reload();
      else location.assign(url);
    }
  }

  document.addEventListener('click', event => {
    const a = event.target.closest('a[href]');
    if (!a || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey || a.target || a.hasAttribute('download')) return;
    const url = new URL(a.href);
    if (url.origin !== location.origin || !paths.has(key(url)) || url.search ||
        (url.hash && url.hash !== '#top') || a.getAttribute('href').startsWith('#')) return;
    event.preventDefault();
    visit(url, true);
  });

  window.addEventListener('popstate', () => {
    const url = new URL(location.href);
    if (paths.has(key(url))) visit(url, false);
  });
})();
