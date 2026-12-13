(() => {
  const dialog = document.getElementById('inquiry');
  const form = dialog.querySelector('form');
  const review = dialog.querySelector('#confirmation');
  const heading = dialog.querySelector('h2');
  const status = review.querySelector('[role=status]');
  const submit = dialog.querySelector('#submit-brief');
  const revise = dialog.querySelector('#revise');
  const copy = dialog.querySelector('#copy-brief');
  const note = dialog.querySelector('#delivery-info');
  const close = dialog.querySelector('#close-inquiry');
  let sending = false, payload = null;
  copy.hidden = true;
  submit.hidden = note.hidden = false;
  const show = (confirm) => {
    heading.textContent = confirm ? 'ご相談内容の確認' : '制作のご相談';
    form.hidden = confirm;
    dialog.dataset.stage = confirm ? 'review' : 'input';
    dialog.querySelector('#how').textContent = confirm ? 'メールアドレスとご相談内容をご確認ください。修正する場合は「入力に戻る」を押してください。' : 'ご相談を受け付けた後、メールでDiscordへの参加方法をご案内します。';
    review.hidden = !confirm;
    status.textContent = '';
    dialog.scrollTop = 0;
    heading.focus({preventScroll:true});
  };
  document.getElementById('open-inquiry').onclick = () => { dialog.showModal(); show(false); };
  document.getElementById('close-inquiry').onclick = () => dialog.close();
  dialog.querySelector('#revise').onclick = () => show(false);
  for (const field of form.querySelectorAll('[required]')) {
    field.oninput = () => field.setCustomValidity(field.value.trim() ? '' : '内容を入力してください。');
  }
  form.onsubmit = event => {
    copy.hidden = true;
    event.preventDefault();
    payload = Object.fromEntries(new FormData(form));
    const list = review.querySelector('dl');
    list.replaceChildren();
    const fields = {service:'ご希望の制作内容',client:'お名前・活動名',discord:'Discordユーザー名',email:'メールアドレス',message:'ご相談内容'};
    for (const [name,title] of Object.entries(fields)) {
      const term = document.createElement('dt');
      term.textContent = title;
      const value = document.createElement('dd');
      value.textContent = payload[name].trim() || '未入力';
      list.append(term,value);
    }
    show(true);
  };
  dialog.oncancel = e => { if (sending) e.preventDefault(); };
  submit.onclick = async () => {
    if (!payload || sending) return;
    sending = close.disabled = revise.disabled = submit.disabled = true;
    status.textContent = '送信中です…';
    try {
      const result = await fetch('/', {method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body:new URLSearchParams(payload).toString(),signal:AbortSignal.timeout(15000)});
      if (!result.ok) throw Error();
      form.reset();
      payload = null;
      review.hidden = true;
      review.querySelector('dl').replaceChildren();
      heading.textContent = 'ご相談を受け付けました';
      dialog.dataset.stage = 'done';
      dialog.scrollTop = 0;
      dialog.querySelector('#how').textContent = 'お問い合わせありがとうございます。内容を確認し、ご入力いただいたメールアドレスへDiscordへの参加方法をご案内します。';
      heading.focus();
    } catch {
      status.textContent = '送信を確認できませんでした。入力内容はこの画面に残っています。';
      copy.hidden = false;
    } finally {
      sending = close.disabled = revise.disabled = submit.disabled = false;
    }
  };
  copy.onclick = async () => {
    const text = [...review.querySelectorAll('dt')].map(term => term.textContent + '：' + term.nextElementSibling.textContent).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = 'コピーしました。送信はされていません。';
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(review.querySelector('dl'));
      status.textContent = '選択した内容を手動でコピーしてください。';
    }
  };
})();
