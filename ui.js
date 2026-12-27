// الشكل والإعدادات
window.mkBye = done => {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return done();
  const o = document.createElement('dialog'), src = document.querySelector('main h1 img').src;
  o.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;max-width:100%;max-height:100%;margin:0;border:0;padding:0;background:radial-gradient(circle at 50% 44%,#152660,#070b22 52%,#02030a);display:grid;place-content:center;justify-items:center;gap:18px;color:#fff;font-size:26px';
  o.innerHTML = `<img src="${src}" alt="" style="width:160px;height:160px;border-radius:40px"><b>مع السلامة</b>`;
  document.body.append(o); o.showModal(); o.oncancel = e => e.preventDefault();
  o.animate([{clipPath:'circle(0% at 50% 44%)'},{clipPath:'circle(150% at 50% 44%)'}],{duration:450,easing:'ease-out'});
  o.querySelector('b').animate([{opacity:0,translate:'0 20px'},{opacity:1,translate:'0 0'}],{duration:400,delay:250,fill:'both'});
  o.querySelector('img').animate([{scale:6,opacity:0},{scale:1,opacity:1,offset:.35},{scale:1.1,rotate:'0deg',opacity:1,offset:.65},{scale:0,rotate:'-200deg',opacity:0}],{duration:1600,easing:'ease-in-out',fill:'forwards'}).onfinish = done;
};
(() => {
    const $ = s => document.querySelector(s), h = $('main h1'), row = h.nextElementSibling, src = h.querySelector('img').getAttribute('src');
    const mark = `<span class="wm"><b>Mo<i>Knight</i></b><small>متجر التطبيقات</small></span>`;
    h.innerHTML = `<img src="${src}" alt="" width="46" height="46">${mark}`;
    const d = document.createElement('dialog');
    d.id = 'set';
    d.setAttribute('aria-label', 'الإعدادات');
    d.innerHTML = `<div class="sh"><h2>الإعدادات</h2><button id="setx" aria-label="قفل">×</button></div><h3>الحساب</h3><div id="acc"></div><h3>المظهر</h3><label class="sr"><span>أنيميشن الدخول</span><input type="checkbox" id="sp" role="switch"></label>`;
    document.body.append(d);
    $('#acc').append($('#tools'));
    if (!(CONFIG.url && CONFIG.key))
        $('#acc').previousElementSibling.textContent = 'التطبيق';
    const tl = $('#ttl'), th = document.createElement('div');
    th.id = 'th';
    tl.before(th);
    th.append(tl, $('#view'));
    const css = document.createElement('style');
    css.textContent = `#th{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:20px 0 10px}#th h2{margin:0}
#mode,#view,#gear{flex:none;border-radius:14px;background:var(--s)}
#set[open]{animation:setin .5s cubic-bezier(.2,1.25,.35,1)}#set[open]::backdrop{animation:fade .35s both}
#set[open]>*{animation:item .4s cubic-bezier(.22,1,.36,1) backwards}#set>:nth-child(2){animation-delay:.08s!important}#set>:nth-child(3){animation-delay:.13s!important}#set>:nth-child(4){animation-delay:.18s!important}#set>:nth-child(5){animation-delay:.23s!important}
#set.bye{animation:setin .25s ease-in reverse forwards!important}#set.bye::backdrop{animation:fade .25s reverse forwards}
@keyframes setin{from{opacity:0;translate:0 60px;scale:.86}}@keyframes fade{from{opacity:0}}@keyframes item{from{opacity:0;translate:0 22px}}
@media(prefers-reduced-motion:reduce){#set,#set>*,#set::backdrop{animation-duration:.01s!important;animation-delay:0s!important}}`;
    document.head.append(css);
    const shut = () => { if (!d.open || d.classList.contains('bye'))
        return; d.classList.add('bye'); setTimeout(() => { d.close(); d.classList.remove('bye'); }, 240); };
    d.addEventListener('cancel', e => { e.preventDefault(); shut(); });
    const g = document.createElement('button');
    g.id = 'gear';
    g.setAttribute('aria-label', 'الإعدادات');
    g.innerHTML = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>';
    row.append(g);
    g.onclick = () => d.showModal();
    $('#setx').onclick = shut;
    d.addEventListener('click', e => { if (e.target == d || e.target.closest('#tools button'))
        shut(); });
    const s = $('#sp');
    try {
        s.checked = !localStorage.getItem('mk-nosplash');
    }
    catch (e) {
        s.checked = true;
    }
    s.onchange = () => { try {
        s.checked ? localStorage.removeItem('mk-nosplash') : localStorage.setItem('mk-nosplash', '1');
    }
    catch (e) { } };
    const gate = $('#gb');
    if (gate) {
        const fix = () => { const t = gate.querySelector('h1'); if (t && !t.querySelector('.wm'))
            t.innerHTML = mark; };
        new MutationObserver(fix).observe(gate, { childList: true });
        fix();
    }
})();
{
    const css = document.createElement('style');
    css.textContent = '#list{position:relative}#list .app::before{width:100%;transition:width .55s cubic-bezier(.22,1,.36,1),height .55s cubic-bezier(.22,1,.36,1)}#list.rows .app::before{height:100%}';
    document.head.append(css);
    let undo = () => { };
    $('#view').onclick = () => {
        undo();
        const L = $('#list'), cards = [...L.querySelectorAll('.app')];
        const textBox = e => { const l = [...e.children].map(c => { const n = document.createRange(); n.selectNodeContents(c); return n.getBoundingClientRect(); }); const x = Math.min(...l.map(r => r.left)), y = Math.min(...l.map(r => r.top)); return { left: x, top: y, width: Math.max(...l.map(r => r.right)) - x + 2, height: Math.max(...l.map(r => r.bottom)) - y }; };
        const snap = () => { const o = L.getBoundingClientRect(); return cards.map(c => { const b = c.getBoundingClientRect(); return { c, b, o, kids: [...c.children].filter(k => k.offsetWidth).map(k => [k, k.matches('div:not(.ic)') ? textBox(k) : k.getBoundingClientRect()]) }; }); };
        const a = snap(), h = L.offsetHeight;
        rows = !rows;
        keep('mk-view', rows);
        view();
        if (calm() || !cards.length)
            return;
        const z = snap(), H = L.offsetHeight, anims = [], touched = [L, ...cards, ...z.flatMap(s => s.kids.map(k => k[0]))], saved = touched.map(e => e.getAttribute('style'));
        const box = (r, p, edge = 0) => ({ left: r.left - p.left - edge + 'px', top: r.top - p.top - edge + 'px', width: r.width + 'px', height: r.height + 'px' });
        const pin = (e, s) => Object.assign(e.style, s, { position: 'absolute', right: 'auto', bottom: 'auto', margin: '0', boxSizing: 'border-box', minWidth: '0', minHeight: '0' });
        const move = (e, from, to, delay) => { pin(e, to); anims.push(e.animate([from, to], { duration: 560, delay, easing: 'cubic-bezier(.3,1.2,.4,1)', fill: 'backwards' })); };
        anims.push(L.animate([{ height: h + 'px' }, { height: H + 'px' }], { duration: 560, easing: 'ease-in-out' }));
        L.style.height = H + 'px';
        z.forEach((s, i) => {
            const f = a[i], d = Math.min(i, 6) * 40;
            s.kids.forEach(([k, r]) => { const old = f.kids.find(x => x[0] == k); if (old)
                move(k, box(old[1], f.b, s.c.clientLeft), box(r, s.b, s.c.clientLeft), d); });
            move(s.c, box(f.b, f.o), box(s.b, s.o), d);
        });
        const mine = undo = () => { anims.forEach(x => x.cancel()); touched.forEach((e, i) => saved[i] == null ? e.removeAttribute('style') : e.setAttribute('style', saved[i])); undo = () => { }; };
        Promise.all(anims.map(x => x.finished)).then(() => { if (undo == mine)
            mine(); }, () => { });
    };
}
// الفلاتر والتقييمات واللقطات
// إضافات التصميم المدمج: الفلاتر المتحركة، ملخص التقييمات، وعرض اللقطات
(() => {
    const q = s => document.querySelector(s), chips = q('#chips');
    chips.style.setProperty('--n', chips.children.length);
    [...chips.children].forEach((b, i) => b.addEventListener('click', () => chips.style.setProperty('--i', i)));
    document.querySelectorAll('.hero button').forEach(b => { const a = A.find(x => x[0] == b.dataset.h); if (a) {
        b.style.setProperty('--c1', a[2]);
        b.style.setProperty('--c2', a[3]);
    } });
    const inner = q('#in');
    new MutationObserver(m => {
        const box = q('#revs');
        if (!box || !m.some(x => x.target === box))
            return;
        q('#sum')?.remove();
        const rate = q('#rate'), all = [...box.querySelectorAll('.item .row span')].map(s => s.querySelectorAll('svg').length);
        if (rate)
            rate.textContent = all.length ? (all.reduce((a, b) => a + b, 0) / all.length).toFixed(1) + ' ★' : '—';
        const n = [...box.querySelectorAll('.item .row span')].map(s => s.querySelectorAll('svg').length), c = n.length;
        if (!c)
            return;
        const d = document.createElement('div');
        d.id = 'sum';
        d.className = 'gp';
        d.innerHTML = `<div><strong>${(n.reduce((a, b) => a + b, 0) / c).toFixed(1)}</strong><small>${c == 50 ? 'آخر 50 تقييم' : c + ' تقييم'}</small></div><div class="bars">${[5, 4, 3, 2, 1].map(s => `<div>${s}<i style="--w:${n.filter(x => x == s).length * 100 / c}%"></i></div>`).join('')}</div>`;
        q('#page .rev').before(d);
    }).observe(inner, { childList: true, subtree: true });
    const v = document.createElement('dialog');
    v.id = 'sh';
    v.setAttribute('aria-label', 'لقطة الشاشة');
    v.innerHTML = '<button aria-label="قفل">×</button><img alt="">';
    document.body.append(v);
    v.onclick = () => v.close();
    v.onkeydown = e => e.stopPropagation();
    inner.addEventListener('click', e => { if (e.target.matches('.shots img')) {
        v.querySelector('img').src = e.target.src;
        v.showModal();
    } });
})();
// بلاغ المشاكل للمطور
document.querySelector('#in').addEventListener('click', e => {
    const b = e.target.closest('#bs');
    if (!b)
        return;
    const t = document.querySelector('#bt'), body = t.value.trim(), a = A.find(x => x[0] == document.querySelector('#in>h2').textContent);
    if (!body)
        return toast('اكتب المشكلة الأول');
    const ok = m => { t.value = ''; toast(m); };
    if (!ONLINE)
        return toast('الإرسال لسه مش متفعّل');
    b.disabled = true;
    api('bugs', { app: a.id, body }).then(() => ok('البلاغ وصل للمطور'), () => toast('ماتبعتش، جرّب تاني')).finally(() => b.disabled = false);
});
// العنوان بيتغير مع الوقت
(() => {
    const s = document.querySelector('.wm small');
    if (!s)
        return;
    const l = ['متجر التطبيقات', 'حمّل وجرّب', 'ألعاب وأدوات', 'قول رأيك'];
    let i = 0;
    setInterval(() => {
        if (document.hidden)
            return;
        if (calm())
            return s.textContent = l[++i % l.length];
        s.animate([{ opacity: 1, translate: '0 0' }, { opacity: 0, translate: '0 -10px' }], { duration: 260, fill: 'forwards' }).onfinish = x => { s.textContent = l[++i % l.length]; x.target.cancel(); s.animate([{ opacity: 0, translate: '0 10px' }, { opacity: 1, translate: '0 0' }], 300); };
    }, 3500);
})();
// التمرير بقى جوه main علشان شريط الجنب يختفي
document.querySelectorAll('nav button').forEach(b => b.addEventListener('click', () => document.querySelector('main').scrollTop = 0));

// لقطة التطبيق خلفية للكارت المميز
document.querySelectorAll('.hero button').forEach(b => {
    const a = A.find(x => x[0] == b.dataset.h), s = a && a.shots[0];
    if (s) b.style.setProperty('background', `linear-gradient(#0005,#000b),url("${encodeURI(s)}") center/cover`, 'important');
});


