import services from './directory-services.json';
const ar = document.documentElement.lang.startsWith('ar') || document.documentElement.dir === 'rtl';
const translate = (en, arabic) => ar ? arabic : en;
const normalize = s => s.toLowerCase().normalize('NFKD').replace(/[\u0640\u064b-\u065f]/g, '').trim();
function mount(trigger) {
  if (trigger.dataset.ready) return;
  const host = document.createElement('div');
  const shadow = host.attachShadow({mode:'open'});
  shadow.innerHTML = `<style>
    :host{font-size:16px;letter-spacing:normal;text-transform:none}
    *{box-sizing:border-box}
    dialog{--ink:#0f172a;--soft:#6a6f7b;--wash:#f5efe3;--accent:#0a4d8c;--paper:#fff;
      color-scheme:light;background:var(--paper);color:var(--ink);border:0;border-radius:24px;
      padding:0;width:min(calc(100vw - 24px),560px);height:min(82vh,690px);max-height:85dvh;
      font:inherit;line-height:1.45;box-shadow:0 22px 88px #0a4d8c33;text-align:start}
    dialog[open]{display:flex;flex-direction:column}
    dialog::backdrop{background:#0f172a5c;backdrop-filter:blur(6px)}
    header,label,a{display:flex;align-items:center;gap:12px}
    header{padding:16px 18px 12px 22px;justify-content:space-between}
    h2{font-size:20px;margin:0;line-height:1.5;font-weight:700}
    button,input{font:inherit;color:inherit;background:transparent;border:0;padding:0}
    button,i{display:grid;place-items:center;flex:none;background:var(--wash);width:44px;height:44px}
    button{cursor:pointer;border-radius:50%}
    svg{width:20px;height:20px;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;fill:none;flex:none}
    label{margin:0 20px;padding:0 14px;border-radius:14px;background:var(--wash);color:var(--accent)}
    input{font-size:16px;min-width:0;flex:1;height:50px;outline:none;color:var(--ink)}
    input::placeholder{color:var(--ink);opacity:.7}
    output{padding:16px 22px 8px;font-size:13px;color:var(--soft);font-weight:600}
    nav{overflow-y:auto;overscroll-behavior:contain;padding:0 8px 12px;scrollbar-width:thin}
    a{padding:13px 12px;text-decoration:none;color:inherit;border-radius:14px;line-height:1.5}
    a:hover,a:focus-visible{background:var(--wash)}
    a:hover small,a:focus-visible small{color:inherit}
    button:hover{color:var(--accent)}
    i{border-radius:14px;color:#0f172a;background:#0095d9}
    a:nth-child(3n+2) i{color:#fff;background:#824598}
    a:nth-child(3n) i{background:#ffb500}
    a>svg{margin-inline-start:auto;color:var(--soft);width:16px}
    [dir=rtl] a>svg{transform:scaleX(-1)}
    a:focus-visible,label:focus-within,button:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
    strong,small{display:block;overflow-wrap:anywhere}
    strong{font-size:16px;font-weight:650}
    small{font-size:14px;margin-top:2px;color:var(--soft)}
    @media(max-width:480px){header{padding:12px 16px}h2{font-size:18px}label{margin:0 16px}a{padding:12px 8px;gap:10px}}
    @media(prefers-color-scheme:dark){
      dialog{color-scheme:dark;--ink:#fff;--soft:#bbc3c7;--wash:#222a3b;--accent:#4cb5e4;--paper:#0f172a}
    }
    @media(forced-colors:active){label{border:1px solid}}
  </style><dialog aria-labelledby="title"><header><h2 id="title"></h2><button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M6 18 18 6"/></svg></button></header>
  <label><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg><input type="search" autofocus></label><output aria-live="polite"></output><nav></nav></dialog>`;
  function icon(path) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('aria-hidden','true');
    const shape = document.createElementNS(svg.namespaceURI,'path');
    shape.setAttribute('d',path);
    svg.append(shape);
    return svg;
  }
  const get = selector => shadow.querySelector(selector);
  const dialog = get('dialog');
  if (typeof dialog.showModal !== 'function') return;
  const input = get('input');
  const nav = get('nav');
  dialog.dir = ar ? 'rtl' : 'ltr';
  get('h2').textContent = translate('Explore BHD Group','استكشف مجموعة بن حيدر درويش');
  get('button').setAttribute('aria-label',translate('Close','إغلاق'));
  get('button').onclick = () => dialog.close();
  input.placeholder = translate('Search by company or service','ابحث باسم الشركة أو الخدمة');
  input.setAttribute('aria-label',input.placeholder);
  function filter() {
    const words = normalize(input.value).split(/\s+/);
    nav.replaceChildren();
    for (const item of DIRECTORY_ITEMS) {
      const service = services[item[0]];
      const haystack = normalize([...item,...service.slice(0,2)].join(' '));
      if (!words.every(word => haystack.includes(word))) continue;
      const link = document.createElement('a');
      link.href = item[2];
      const name = document.createElement('strong');
      name.textContent = item[ar ? 1 : 0];
      const copy = document.createElement('span');
      const description = document.createElement('small');
      description.textContent = service[ar ? 1 : 0];
      copy.append(name,description);
      const badge = document.createElement('i');
      badge.append(icon(service[2]));
      link.append(badge,copy,icon('M9 5l7 7-7 7'));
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
