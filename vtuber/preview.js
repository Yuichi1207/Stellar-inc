(() => {
  // Re-align deep links after the hero and responsive styles finish loading.
  if (location.hash === '#samples') {
    window.addEventListener('load', () => document.querySelector('#samples')?.scrollIntoView({behavior:'instant',block:'start'}), {once:true});
  }
  // Keep actual registered works distinct from temporary layout portraits.
  document.querySelectorAll('.works-showcase').forEach(section => {
    const status = section.querySelector('[data-works-status]');
    const updateCount = () => {
      const items = [...section.querySelectorAll('[data-work-gender]')].filter(item => !item.hidden);
      const samples = items.filter(item => item.dataset.workSample).length;
      if (status) status.textContent = `作品${items.length}件`;
    };
    section.querySelectorAll('[data-gender-filter]').forEach(button => button.addEventListener('click', updateCount));
    updateCount();
  });
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-navigation');
  const closeMenu = () => {
    if (!toggle || !nav) return;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'メニューを開く');
  };
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    nav?.classList.toggle('is-open', open);
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      toggle.focus();
    }
  });

  document.querySelectorAll('[data-creator-filter]').forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.creatorFilter;
      let count = 0;
      document.querySelectorAll('[data-creator-roles]').forEach(card => {
        const show = filter === 'all' || card.dataset.creatorRoles.split(' ').includes(filter);
        card.hidden = !show;
        if (show) count++;
      });
      document.querySelectorAll('[data-creator-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      const status = document.querySelector('.creator-count');
      if (status) status.textContent = `${count}名`;
    });
  });


  let dialog;
  let opener;
  let body;
  let title;
  function openDialog(button, heading) {
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.className = 'media-dialog';
      dialog.setAttribute('aria-labelledby', 'dialog-title');
      const header = document.createElement('div');
      header.className = 'dialog-header';
      title = document.createElement('h2');
      title.id = 'dialog-title';
      const close = document.createElement('button');
      close.className = 'dialog-close';
      close.type = 'button';
      close.textContent = '×';
      close.setAttribute('aria-label', '閉じる');
      close.addEventListener('click', () => dialog.close());
      body = document.createElement('div');
      body.className = 'dialog-body';
      header.append(title, close);
      dialog.append(header, body);
      document.body.append(dialog);
      dialog.addEventListener('close', () => {
        body.replaceChildren();
        opener?.focus();
      });
      dialog.addEventListener('click', event => {
        if (event.target === dialog) {
          const rect = dialog.getBoundingClientRect();
          if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
        }
      });
    }
    opener = button;
    const parts = /^(Advance|Premium)\s*／\s*(.+)$/.exec(heading);
    dialog.dataset.plan = parts?.[1] || '';
    title.textContent = parts ? parts[2] : heading;
    if (parts) {
      const plan = document.createElement('span');
      plan.className = 'film-tier';
      plan.textContent = parts[1] + ' ';
      title.prepend(plan);
    }
    body.replaceChildren();
    dialog.showModal();
    return body;
  }
  document.querySelectorAll('[data-video]').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.dataset.video;
      if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
      const content = openDialog(button, button.dataset.videoTitle);
      const iframe = document.createElement('iframe');
      iframe.title = button.dataset.videoTitle;
      iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      const fallback = document.createElement('a');
      fallback.className = 'dialog-fallback';
      const label = document.createElement('span');
      label.textContent = 'YouTubeで動画を見る';
      fallback.append(label);
      fallback.href = `https://www.youtube.com/watch?v=${id}`;
      fallback.target = '_blank';
      fallback.rel = 'noopener';
      content.append(iframe, fallback);
    });
  });

})();
