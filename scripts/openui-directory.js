const ar = document.documentElement.lang.startsWith('ar') || document.documentElement.dir === 'rtl';
const translate = (en, arabic) => ar ? arabic : en;
const normalize = s => s.toLowerCase().normalize('NFKD').replace(/[\u0640\u064b-\u065f]/g, '').trim();
function mount(trigger) {
  if (trigger.dataset.ready) return;
  const host = document.createElement('div');
  const shadow = host.attachShadow({mode:'open'});
  shadow.innerHTML = `<style>
    dialog{color-scheme:light;box-sizing:border-box;background:#fff;color:#15243a;border:0;border-radius:20px;
      padding:0;width:min(94vw,40rem);max-height:88dvh;font:inherit;box-shadow:0 22px 88px #07152944}
    dialog[open]{display:flex;flex-direction:column}
    dialog::backdrop{background:#07152999}
    header{padding:1rem 1.25rem 0;display:flex;align-items:center;justify-content:space-between;gap:1rem}
    h2{font-size:1.25rem;margin:0;line-height:1.45}
    button,input{font:inherit;color:inherit;background:transparent;border:1px solid #a5b3c4;border-radius:10px;min-height:44px;padding:0 .8rem}
    button{cursor:pointer}
    input{margin:1rem 1.25rem .5rem;font-size:16px;min-width:0}
    output{padding:0 1.25rem .75rem;font-size:.875rem;color:#465974}
    nav{overflow-y:auto;overscroll-behavior:contain;padding:0 .5rem .5rem}
    a{display:block;text-decoration:none;color:inherit;line-height:1.55;padding:.875rem;border-block-start:1px solid #dce2ec}
    a:hover,button:hover{background:#eff5ff}
    a:focus-visible,input:focus-visible,button:focus-visible{outline:3px solid #165dc1;outline-offset:-3px}
    strong{display:block;font-size:1rem;color:#124c9b}
    span{display:block;font-size:.9rem;margin-top:.25rem;overflow-wrap:anywhere}
    @media(prefers-color-scheme:dark){
      dialog{color-scheme:dark;background:#142134;color:#f2f6fb}
      strong{color:#92c7ff}output{color:#c5d1de}a{border-color:#35465c}
      a:hover,button:hover{background:#203553}
    }
  </style><dialog aria-labelledby="title"><header><h2 id="title"></h2><button type="button"></button></header>
  <input type="search" autofocus><output aria-live="polite"></output><nav></nav></dialog>`;
  const get = selector => shadow.querySelector(selector);
  const dialog = get('dialog');
  if (typeof dialog.showModal !== 'function') return;
  const input = get('input');
  const nav = get('nav');
  dialog.dir = ar ? 'rtl' : 'ltr';
  get('h2').textContent = translate('Explore BHD Group','استكشف مجموعة BHD');
  get('button').textContent = translate('Close','إغلاق');
  get('button').onclick = () => dialog.close();
  input.placeholder = translate('Search by company or service','ابحث باسم الشركة أو الخدمة');
  input.setAttribute('aria-label',input.placeholder);
  function filter() {
    const words = normalize(input.value).split(/\s+/);
    nav.replaceChildren();
    for (const item of DIRECTORY_ITEMS) {
      const haystack = normalize(item.join(' '));
      if (!words.every(word => haystack.includes(word))) continue;
      const link = document.createElement('a');
      link.href = item[2];
      const name = document.createElement('strong');
      name.textContent = item[ar ? 1 : 0];
      const description = document.createElement('span');
      description.textContent = item[ar ? 4 : 3];
      link.append(name,description);
      nav.append(link);
    }
    nav.scrollTop = 0;
    get('output').textContent = nav.childElementCount
      ? translate('Results','النتائج') + ' · ' + nav.childElementCount
      : translate('No matches. Try another service.','لا توجد نتائج. جرّب خدمة أخرى.');
  }
  input.oninput = filter;
  input.onkeydown = e => {
    if (!e.isComposing && e.key === 'Enter' && nav.childElementCount === 1) nav.firstChild.click();
  };
  document.body.append(host);
  trigger.dataset.ready = '1';
  trigger.setAttribute('aria-haspopup','dialog');
  trigger.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    input.value = '';
    filter();
    dialog.showModal();
    input.focus();
  });
  dialog.onclose = () => trigger.focus({preventScroll:true});
}
document.querySelectorAll('[data-bhd-directory]').forEach(mount);
