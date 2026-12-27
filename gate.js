// شاشة الدخول: مستخدم أو مطور، وبعدها Google
(async () => {
  const get = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const put = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch { } };
  const on = !!(CONFIG.url && CONFIG.key);
  const back = new URLSearchParams(location.hash.slice(1));
  // زرار تسجيل الخروج في الإعدادات
  if (!document.getElementById('mk-out')) {
    const out = document.createElement('button');
    out.id = 'mk-out'; out.innerHTML = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h5v16h-5M4 4l8 2v14l-8-2zM9 12v1"/></svg> تسجيل الخروج';
    out.onclick = () => {
      try { localStorage.removeItem('mk-gate'); localStorage.removeItem('mk-ses'); localStorage.removeItem('mk-role'); } catch { }
      mkBye(() => location.reload());
    };
    document.getElementById('tools').append(out);
  }
  if (get('mk-gate') && !back.get('access_token')) return;
  const g = document.createElement('div');
  g.id = 'mk-gate';
  g.innerHTML = `<style>#mk-gate{overflow-x:hidden!important;position:fixed;inset:0;z-index:2147483000;display:grid;overflow:auto;padding:24px;background:linear-gradient(165deg,#07403b,#0b7a6e 55%,#0d211f);color:#fff;text-align:center}
#mk-gate .b{width:min(100%,380px);margin:auto}#mk-gate img{width:110px;height:110px;border-radius:28px}#mk-gate h1{margin:14px 0 0;font-size:2.4rem;direction:ltr}#mk-gate h1 i{font-style:normal;color:#f6c453}
#mk-gate p{margin:6px 0}#mk-gate h2{margin:0 0 8px;font-size:1.4rem}
#mk-gate .v{display:grid;gap:14px;margin-top:28px}
#mk-gate button{display:grid;justify-items:center;gap:6px;width:100%;margin:0;padding:18px;border:1.5px solid #fff5;border-radius:20px;background:#ffffff14;color:#fff;font:inherit;font-weight:700;cursor:pointer;transition:transform .15s,background .2s}
#mk-gate button:active{transform:scale(.97)}#mk-gate button.main{background:#ffffff2b;border-color:#fff}
#mk-gate small{display:block;font-weight:400;opacity:.8}
#mk-gate svg{width:38px;height:38px;fill:none;stroke:#fff;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}#mk-gate img{width:96px;height:96px;transition:width .35s,height .35s}#mk-gate .v{margin-top:18px;gap:10px}#mk-gate button{padding:12px}
#mk-gate.sub img{width:64px;height:64px}#mk-gate.sub h1{font-size:1.7rem}#mk-gate.sub h1+p{display:none}</style>
<div class="b"><img src="icon-180.png" alt=""><h1>Mo<i>Knight</i></h1><p>متجر التطبيقات</p><div class="v"></div></div>`;
  document.body.append(g);
  const v = g.querySelector('.v');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let depth = 0;
  const view = (html, acts, level = 0) => {
    const dir = level < depth ? 1 : -1; depth = level;
    v.innerHTML = html; g.classList.toggle('sub', level > 0);
    if (!calm) [...v.children].forEach((el, i) => el.animate([{ opacity: 0, transform: `translateX(${dir * 48}px)` }, { opacity: 1, transform: 'none' }], { duration: 380, delay: i * 60, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }));
    for (const [id, fn] of Object.entries(acts)) v.querySelector('#' + id).onclick = fn; };
  const enter = () => {
    put('mk-gate', '1');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return g.remove();
    g.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(1.06)' }], { duration: 350, fill: 'forwards' }).onfinish = () => g.remove();
  };
  const start = msg => view(`<p role="status">${msg || 'هتدخل إزاي؟'}</p>
<button class="main" id="u"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>مستخدم<small>أحمّل وأقيّم التطبيقات</small></button>
<button id="d"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/></svg>مطور<small>أنزّل تطبيقاتي، بإذن صاحب الموقع</small></button>`, { u: () => google('user'), d: () => google('dev') }, 0);
  const google = role => view(`<h2>${role == 'dev' ? 'دخول المطور' : 'دخول المستخدم'}</h2><button class="main" id="go">المتابعة بحساب Google</button><button id="b">رجوع</button>`, {
    b: () => start(),
    go: () => {
      if (!on) return demo(role);
      put('mk-role', role);
      location.href = CONFIG.url + '/auth/v1/authorize?provider=google&prompt=select_account&redirect_to=' + encodeURIComponent(location.origin + location.pathname);
    }
  }, 1);
  // من غير Supabase: محاكاة بحسابات وهمية
  const demo = role => view(`<h2>اختار حساب</h2><p>محاكاة: دي حسابات وهمية، مش Google الحقيقي.</p><button id="a1">حساب تجريبي 1<small>test1@example.com</small></button><button id="a2">حساب تجريبي 2<small>test2@example.com</small></button><button id="b">رجوع</button>`,
    (pick => ({ a1: pick, a2: pick, b: () => google(role) }))(() => role == 'dev'
      ? view(`<h2>محتاج إذن صاحب الموقع</h2><button class="main" id="s">دخول كمطور (للمعاينة بس)</button><button id="b">رجوع</button>`, { s: enter, b: () => start() }, 3)
      : enter()), 2);
  if (on && back.get('access_token')) {
    const token = back.get('access_token'), role = get('mk-role');
    history.replaceState(null, '', location.pathname);
    try {
      const user = await AUTH.call('/auth/v1/user', { method: 'GET', headers: { Authorization: 'Bearer ' + token } });
      AUTH.keep({ access_token: token, refresh_token: back.get('refresh_token'), expires_in: +back.get('expires_in'), user });
      if (role == 'dev') {
        if (!await AUTH.rpc('is_admin')) { AUTH.ses = null; return start('الحساب ده مش حساب المطور، محتاج إذن صاحب الموقع'); }
        put('mk-gate', '1');
        location.href = 'admin.html';
      } else { put('mk-gate', '1'); location.reload(); }
    } catch { start('الدخول ما تمش، جرّب تاني'); }
    return;
  }
  start(back.get('error') ? 'الدخول ما تمش، جرّب تاني' : '');
})();
