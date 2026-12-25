(() => {
  const collections = {
    logo: [
      ['aimi', '元携帯ショップ店員 あいみ'], ['rei', '煌姫れい'],
      ['magara', '禍靁・アフギエナ'], ['kotone', '狸月ことね'],
      ['kitsune', '紅井キツネ'], ['ryoka', '波多江緑叶'],
      ['taruto', '月宮たると'], ['morota', '盛ら太'],
      ['yuu', '音箱ユウ'], ['mitsukata', '戸田光堅'],
      ['yuine', '羽織結音'], ['kae', '灯条カエ'],
      ['ema', '心斎橋エマ'], ['kanna', '涼風カンナ'],
      ['mia', '桜空みあ'], ['kanoko', '小丹枝かの子'],
      ['kotori', '小鳥遊ことり'], ['miriel', 'ミリ海月=L=ミリエル'],
      ['loki', '月皇ロキ'], ['minori', '白藤稔理'],
      ['meme', '猫乃メメ'], ['noir', '魔乃月ノワール'],
      ['nemu', '起田ねむ'], ['sakura', '黛さくら'],
      ['lili', 'LiLiRoze'], ['azabu', 'ゆる麻布'],
      ['lilas', '高峯りら'], ['ichimei', '一冥'],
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
  const lightLogos = new Set(['lico', 'haku', 'lili', 'meme', 'miriel', 'lilas', 'kae', 'nemu', 'yuu']);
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
  function show(kind, key, title, preview) {
    const video = kind === 'motion';
    viewer.classList.toggle('art-pastel', kind === 'logo' && lightLogos.has(key));
    const media = document.createElement(video ? 'video' : 'img');
    viewer.querySelector('h2').textContent = title;
    if (video) {
      media.controls = media.playsInline = media.muted = media.loop = true;
      if (preview.naturalWidth) media.poster = preview.currentSrc;
      media.setAttribute('aria-label', title);
    } else media.alt = title;
    media.src = base + key + (video ? '.mp4' : '.webp');
    stage.replaceChildren(media);
    viewer.showModal();
    if (video) media.play().catch(() => { /* Native controls remain available. */ });
  }
  function tile(kind, [key, title], position) {
    const video = kind === 'motion';
    const item = document.createElement('li');
    if (kind === 'visual' && ['meadow', 'coast'].includes(key)) item.className = 'art-landscape';
    if (kind === 'logo' && lightLogos.has(key)) item.className = 'art-pastel';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'art-tile';
    button.setAttribute('aria-label', title + (video ? 'を再生' : 'を拡大'));
    button.setAttribute('aria-haspopup', 'dialog');
    button.innerHTML = '<span class="art-image"><img loading="lazy" alt=""><i aria-hidden="true"></i></span>';
    const image = button.querySelector('img');
    if (kind === 'logo') {
      if (position !== undefined) {
        image.loading = 'eager';
        const number = document.createElement('span');
        number.className = 'logo-position';
        number.setAttribute('aria-hidden', 'true');
        number.textContent = String(position + 1).padStart(2, '0');
        image.parentNode.append(number);
      }
      image.alt = title;
      image.addEventListener('error', () => { image.src = base + key + '.webp'; }, {once:true});
      image.src = base + 'thumbs/' + key + '.webp';
    } else if (video) {
      image.loading = 'eager';
      image.fetchPriority = 'low';
      image.addEventListener('error', () => {
        // Keep playback available even when neither preview can load.
        image.addEventListener('error', () => {
          const prompt = document.createElement('span');
          prompt.textContent = '動画を再生';
          prompt.style.placeSelf = 'center';
          image.replaceWith(prompt);
        }, {once:true});
        image.src = base + key + '.jpg';
      }, {once:true});
      image.src = base + 'thumbs/' + key + '.webp';
    } else {
      image.src = base + key + (kind === 'visual' ? '-sm.webp' : '.webp');
    }
    if (kind !== 'logo') {
      const label = document.createElement('span');
      label.textContent = title;
      button.append(label);
    }
    button.onclick = () => show(kind, key, title, image);
    item.append(button);
    return item;
  }
  window.StellarShowcase = {collections, tile};
  document.querySelectorAll('ul[data-showcase]').forEach(list => {
    const kind = list.dataset.showcase;
    const works = collections[kind];
    const featured = list.dataset.featured
      ? list.dataset.featured.split(' ').map(id => works.find(([key]) => key === id)).filter(Boolean)
      : works.slice(0, Number(list.dataset.limit));
    list.append(...featured.map(x => tile(kind, x)));
    const count = list.closest('section')?.querySelector('[data-showcase-total]');
    if (count) count.textContent = '全' + works.length + '件';
  });
})();
