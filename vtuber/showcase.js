(() => {
  const collections = {
    logo: [
      ['konoha', '鈴杜狐葉'], ['nodoka', '音無のどか'], ['irori', '桜庭いろり'],
      ['kurore', 'Irodori Kurore'], ['ibuki', '桜夜いぶき'], ['task', '四月一日たすく'],
      ['aura', 'AURA NOIXIA'], ['journey', '開拓民'], ['lloyd', '黒江ロイド']
    ],
    motion: [
      ['heart', '両手でハート'], ['wand', '杖を持つ・しまう'],
      ['chest', '胸に手をあてる'], ['ears', '猫耳を出す']
    ],
    visual: [
      ['butterfly', '蝶の羽と黒のドレス'], ['cat', '黒猫と赤いパーカー'],
      ['ribbon', '赤い衣装とツインテール'], ['black', '黒のニットと黒いパンツ']
    ],
    pet: [
      ['fox', '肩に乗るキツネ'], ['dragon', '宙に浮かぶ黒龍'], ['bear', '兜をかぶった相棒'],
      ['green', '小さな緑のドラゴン'], ['hamster', '肩に乗るハムスター']
    ]
  };
  const base = 'assets/showcase/';
  const viewer = document.createElement('dialog');
  viewer.className = 'art-viewer';
  viewer.setAttribute('aria-labelledby', 'art-title');
  viewer.innerHTML = '<div><h2 id="art-title"></h2><button type="button" aria-label="閉じる" autofocus>×</button></div><figure></figure>';
  const stage = viewer.querySelector('figure');
  document.body.append(viewer);
  viewer.querySelector('button').onclick = () => viewer.close();
  viewer.onclick = e => { if (e.target === viewer) viewer.close(); };
  viewer.onclose = () => {
    stage.querySelector('video')?.pause();
    stage.replaceChildren();
  };
  function show(kind, key, title) {
    const video = kind === 'motion';
    const media = document.createElement(video ? 'video' : 'img');
    viewer.querySelector('h2').textContent = title;
    if (video) {
      media.controls = media.playsInline = media.muted = media.loop = true;
      media.poster = base + key + '.jpg';
      media.setAttribute('aria-label', title);
    } else media.alt = title;
    media.src = base + key + (video ? '.mp4' : '.webp');
    stage.replaceChildren(media);
    viewer.showModal();
    if (video) media.play().catch(() => { /* Native controls remain available. */ });
  }
  function tile(kind, [key, title]) {
    const video = kind === 'motion';
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'art-tile';
    button.setAttribute('aria-label', title + (video ? 'を再生' : 'を拡大'));
    button.setAttribute('aria-haspopup', 'dialog');
    button.innerHTML = '<span class="art-image"><img loading="lazy" alt=""><i aria-hidden="true"></i></span>';
    button.querySelector('img').src = base + key + (video ? '.jpg' : kind === 'visual' ? '-sm.webp' : '.webp');
    if (kind !== 'logo') {
      const label = document.createElement('span');
      label.textContent = title;
      button.append(label);
    }
    button.onclick = () => show(kind, key, title);
    item.append(button);
    return item;
  }
  window.StellarShowcase = {collections, tile};
  document.querySelectorAll('ul[data-showcase]').forEach(list => {
    const kind = list.dataset.showcase;
    list.append(...collections[kind].slice(0, Number(list.dataset.limit)).map(x => tile(kind, x)));
  });
})();
