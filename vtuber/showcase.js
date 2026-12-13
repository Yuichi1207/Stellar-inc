(() => {
  const collections = {
    logo: [
      ['minato', '月森湊'], ['fanon', 'ふぁのん'],
      ['shibano', '柴乃一'], ['yozora', '群青よぞら'],
      ['jin', '藤紫 仁'], ['haku', '白狐白漆'],
      ['nanase', '七瀬わん'], ['lico', '月映りこ'],
      ['konoha', '鈴杜狐葉'], ['nodoka', '音無のどか'], ['irori', '桜庭いろり'],
      ['kurore', 'Irodori Kurore'], ['ibuki', '桜夜いぶき'], ['task', '四月一日たすく'],
      ['aura', 'AURA NOIXIA'], ['journey', '開拓民'], ['lloyd', '黒江ロイド']
    ],
    motion: [
      ['guitar', 'ギターを弾く'], ['wave', '両手を振る'],
      ['game', 'ゲーム機を持つ'], ['paw', 'お手をする'],
      ['kiseru', '煙管を持つ'], ['sway', '耳を倒して首を傾げる'],
      ['wink', 'ウインク'], ['tail', 'しっぽで顔を隠す'],
      ['heart', '両手でハート'], ['wand', '杖を持つ・しまう'],
      ['chest', '胸に手をあてる'], ['ears', '猫耳を出す']
    ],
    visual: [
      ['meadow', '月夜の草原と羊'], ['coast', '夕暮れの海辺'],
      ['wings', '白と黒の翼'], ['silver', '銀髪と白いしっぽ'],
      ['street', '青いフードと黒のジャケット'], ['card', '蝶ネクタイと黒のジャケット'],
      ['casual', '白いTシャツと長い髪'],
      ['butterfly', '蝶の羽と黒のドレス'], ['cat', '黒猫と赤いパーカー'],
      ['ribbon', '赤い衣装とツインテール'], ['black', '黒のニットと黒いパンツ']
    ],
    pet: [
      ['witch', '星飾りのとんがり帽子'], ['bell', '鈴の首輪をつけた猫'],
      ['bud', '葉っぱを背負った相棒'], ['snow', '肩に乗る白狐'],
      ['otter', 'カワウソとスライム'],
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
    if (kind === 'visual' && ['meadow', 'coast'].includes(key)) item.className = 'art-landscape';
    if (kind === 'logo' && ['lico', 'haku'].includes(key)) item.className = 'art-pastel';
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
