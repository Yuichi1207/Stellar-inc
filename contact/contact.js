(() => {
  const form = document.forms['company-inquiry'];
  const stage = document.getElementById('stage');
  const guidance = document.getElementById('guidance');
  const review = document.getElementById('review');
  const list = review.querySelector('dl');
  const edit = document.getElementById('edit');
  const send = document.getElementById('send');
  const status = review.querySelector('[role=status]');
  const introduction = guidance.textContent;
  const title = stage.textContent;
  const message = form.elements.message;
  let payload;

  function show(heading, description) {
    stage.textContent = heading;
    guidance.textContent = description;
    stage.focus({preventScroll:true});
    stage.scrollIntoView({block:'start'});
  }

  message.addEventListener('input', () => message.setCustomValidity(''));
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!message.value.trim()) {
      message.setCustomValidity('お問い合わせ内容をご入力ください。');
      message.reportValidity();
      return;
    }
    payload = new URLSearchParams(new FormData(form));
    list.replaceChildren();
    for (const label of form.querySelectorAll('.question label')) {
      const row = document.createElement('div');
      const term = document.createElement('dt');
      const value = document.createElement('dd');
      term.textContent = label.firstChild.textContent;
      value.textContent = payload.get(label.control.name).trim() || '未入力';
      row.append(term, value);
      list.append(row);
    }
    form.hidden = true;
    review.hidden = false;
    show('お問い合わせ内容の確認', 'メールアドレスとお問い合わせ内容をご確認ください。');
  });
  form.querySelector('[type=submit]').textContent = '入力内容を確認する';

  edit.addEventListener('click', () => {
    review.hidden = true;
    form.hidden = false;
    status.textContent = '';
    payload = null;
    show(title, introduction);
  });

  send.addEventListener('click', async () => {
    if (!payload || send.disabled) return;
    send.disabled = edit.disabled = true;
    status.textContent = '送信しています…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch('/', {method:'POST', body:payload, signal:controller.signal});
      if (!response.ok) throw new Error('Submission failed');
      payload = null;
      form.reset();
      review.hidden = true;
      list.replaceChildren();
      show('お問い合わせを受け付けました', 'お問い合わせありがとうございます。内容を確認のうえ、担当者からメールでご連絡します。');
    } catch {
      status.textContent = '送信を確認できませんでした。入力内容は残っています。通信環境をご確認のうえ、もう一度お試しください。';
    } finally {
      clearTimeout(timeout);
      send.disabled = edit.disabled = false;
    }
  });
})();
