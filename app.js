const P = { 'music': '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>', 'note': '<path d="M5 3h10l4 4v14H5zM15 3v4h4M8 12h8M8 16h6"/>', 'game': '<path d="M7 7h10a5 5 0 0 1 5 5v3a3 3 0 0 1-5.5 1.6L15 15H9l-1.5 1.6A3 3 0 0 1 2 15v-3a5 5 0 0 1 5-5zM7 10v4M5 12h4M16 11h.01M18 13h.01"/>', 'paint': '<path d="M12 3a9 9 0 1 0 0 18c3 0 1-3 3-4s6 1 6-5c0-5-4-9-9-9zM7 12h.01M9 8h.01M13 7h.01M17 10h.01"/>', 'calc': '<path d="M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>', 'phone': '<path d="M7 2h10v20H7zM11 18h2"/>', 'spark': '<path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/>', 'gear': '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>', 'trophy': '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 4 0 0 0 3 5M17 6h3a3 4 0 0 1-3 5M12 14v4M8 21h8M9 18h6"/>', 'books': '<path d="M4 4h4v16H4zM10 4h4v16h-4zM16 5l3-1 3 15-3 1z"/>', 'moon': '<path d="M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z"/>', 'search': '<circle cx="11" cy="11" r="6"/><path d="M16 16l5 5"/>', 'heart': '<path d="M12 20S3 14.5 3 8.5C3 4 9 3 12 7c3-4 9-3 9 1.5C21 14.5 12 20 12 20z"/>', 'star': '<path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.3L12 17.5l-5.6 2.9 1.1-6.3L3 9.7l6.2-.9z"/>', 'back': '<path d="M6 6l12 12M18 6L6 18"/>' };
const svg = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const A = APPS.filter(x => x.id != 'moknight-store').map(x => Object.assign([x.name, x.icon, x.c1, x.c2, x.type, x.desc, x.apk], { shots: [], changes: [], perms: [] }, x));
const $ = s => document.querySelector(s), fav = new Set, mine = new Set;
let tab = 0, cat = 'الكل', px = 200, py = 300, timer, tt, src;
addEventListener('pointerdown', e => { px = e.clientX; py = e.clientY; }, true);
const load = k => { try {
    return JSON.parse(localStorage.getItem(k));
}
catch (e) {
    return null;
} }, keep = (k, v) => { try {
    localStorage.setItem(k, JSON.stringify(v));
}
catch (e) { } };
const save = () => { keep('mk-fav', [...fav].map(a => a[0])); keep('mk-mine', [...mine].map(a => a[0])); };
A.forEach(a => a.cat = { tool: 'أدوات', game: 'ألعاب' }[a.type] || 'ترفيه');
[['mk-fav', fav], ['mk-mine', mine]].forEach(([k, set]) => [].concat(load(k) || []).forEach(n => { const a = A.find(x => x[0] == n); if (a)
    set.add(a); }));
function toast(m) { const t = $('#toast'); t.textContent = m; t.className = 'on'; clearTimeout(tt); tt = setTimeout(() => t.className = '', 1800); }
const art = a => a.img ? `<img src="${esc(a.img)}" alt="">` : svg(a[1]);
const grad = a => `background:linear-gradient(#0003,#0003),linear-gradient(160deg,${a[2]},${a[3]})`, icon = a => `<div class="ic" style="${grad(a)}">${art(a)}</div>`;
function burst(h) {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches)
        return;
    const r = h.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const add = (c, html) => { const e = document.createElement('span'); e.className = c; e.style.left = x + 'px'; e.style.top = y + 'px'; e.innerHTML = html; document.body.append(e); return e; };
    const go = (e, f, ms) => e.animate(f, { duration: ms, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'forwards' }).onfinish = () => e.remove();
    go(add('fx ring', ''), [{ scale: .4, opacity: 1 }, { scale: 3.5, opacity: 0 }], 500);
    for (let i = 0; i < 10; i++) {
        const g = i * Math.PI / 5, d = 40 + Math.random() * 30, dx = Math.cos(g) * d, dy = Math.sin(g) * d;
        go(add('fx', svg('heart')), [{ translate: '0 0', scale: .3, opacity: 1 }, { translate: dx + 'px ' + dy + 'px', scale: .6 + Math.random() * .6, opacity: 1, offset: .6 }, { translate: dx * 1.2 + 'px ' + (dy - 28) + 'px', scale: .2, opacity: 0 }], 750 + Math.random() * 250);
    }
    h.animate([{ scale: 1 }, { scale: 1.5 }, { scale: .85 }, { scale: 1 }], { duration: 450 });
}
const mineRate = a => { if (ONLINE)
    return Number(STATS[a.id]?.rating) || 0; const l = REV[a[0]] || []; return l.length ? l.reduce((s, r) => s + r.n, 0) / l.length : 0; };
const meta = a => [a.cat, mineRate(a) ? (ONLINE ? 'التقييم ' : 'تقييمك ') + mineRate(a).toFixed(1) : '', a.size].filter(Boolean).join('، ');
let last;
const got = load('mk-ver') || {}, ONLINE = !!(CONFIG.url && CONFIG.key), STATS = {};
const api = (path, body) => fetch(CONFIG.url + '/rest/v1/' + path, { method: body ? 'POST' : 'GET', keepalive: !!body, headers: { apikey: CONFIG.key, 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) }).then(r => { if (!r.ok)
    throw r.status; return body ? null : r.json(); });
// «قريباً»: دوسة تسجّل إنك عايز إشعار لما التطبيق ينزل
const waiting = () => { try { return JSON.parse(localStorage.getItem('mk-wait')) || []; } catch { return []; } };
const setWaiting = l => { try { localStorage.setItem('mk-wait', JSON.stringify(l)); } catch { } };
const label = a => !a.apk ? (waiting().includes(a.id) ? 'هيوصلك إشعار' : 'قريباً') : !got[a.id] ? 'تحميل' : a.version && got[a.id] != a.version ? 'تحديث' : 'تحميل تاني';
const sync = () => ONLINE ? api('app_stats?select=*').then(l => { l.forEach(s => STATS[s.app] = s); draw(); }).catch(() => { }) : 0;
const cards = new Map, calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
let turn = 0, lastTtl = '';
const vt = fn => document.startViewTransition && !calm() ? document.startViewTransition(fn) : fn();
const items = () => { const q = $('#q').value.trim().toLowerCase(); const l = A.filter(a => (cat == 'الكل' || a.cat == cat) && (a[0] + ' ' + a[5]).toLowerCase().includes(q) && (tab != 2 || fav.has(a) || mine.has(a))); if (tab == 1)
    l.sort((x, y) => mineRate(y) - mineRate(x)); return l; };
// «قريباً»: الدوسة بتسجّل إنك عايز إشعار، والزر بيتقلب للكلام الجديد
function soon(a, button, text) {
    if (button.dataset.flip)
        return;
    const l = waiting(), on = l.includes(a.id);
    setWaiting(on ? l.filter(x => x != a.id) : [...l, a.id]);
    if (!on && window.Notification && Notification.permission == 'default')
        Notification.requestPermission();
    const paint = () => { text.textContent = label(a); const c = cards.get(a)?.querySelector('.get'); if (c)
        c.textContent = label(a); };
    if (calm())
        return paint();
    button.dataset.flip = 1;
    const turnX = d => ({ transform: `perspective(400px) rotateX(${d}deg)` });
    button.animate([turnX(0), turnX(90)], { duration: 160, easing: 'ease-in' }).onfinish = () => {
        paint();
        button.animate([turnX(-90), turnX(0)], { duration: 420, easing: 'cubic-bezier(.3,1.5,.5,1)' }).onfinish = () => delete button.dataset.flip;
    };
}
function card(a) {
    let d = cards.get(a);
    if (d)
        return d;
    d = document.createElement('div');
    d.className = 'app';
    d.style.setProperty('--c1', a[2]);
    d.style.setProperty('--c2', a[3]);
    d.dataset.n = a[0];
    d.tabIndex = 0;
    d.innerHTML = '<span class="rank"></span>' + icon(a) + `<div><b>${esc(a[0])}</b><small></small></div><button class="heart" aria-label="مفضلة">${svg('heart', fav.has(a) ? 'on' : '')}</button><button class="get"></button>`;
    d.onclick = e => { const h = e.target.closest('.heart'), g = e.target.closest('.get'); if (g && !a.apk)
        return soon(a, g, g); if (!h)
        return open_(a, d); if (fav.delete(a)) {
        h.firstChild.classList.remove('on');
        toast('اتشال من المفضلة');
    }
    else {
        fav.add(a);
        h.firstChild.classList.add('on');
        burst(h);
        toast('اتضاف للمفضلة');
    } save(); if (tab == 2)
        draw(); };
    d.onkeydown = e => { if (e.key == 'Enter' && e.target == d)
        open_(a, d); };
    d.addEventListener('animationend', e => { if (e.target == d)
        d.style.animation = 'none'; });
    cards.set(a, d);
    return d;
}
function home(show) {
    const h = $('#home'), off = h.getAnimations().find(x => x.id == 'off');
    if (show) {
        const was = h.hidden || off;
        off?.cancel();
        h.hidden = false;
        if (was && !calm())
            h.animate([{ height: '0px', opacity: 0, overflow: 'hidden' }, { height: h.offsetHeight + 'px', opacity: 1, overflow: 'hidden' }], { duration: 300, easing: 'ease' });
        return;
    }
    if (h.hidden || off)
        return;
    if (calm()) {
        h.hidden = true;
        return;
    }
    const x = h.animate([{ height: h.offsetHeight + 'px', opacity: 1, overflow: 'hidden' }, { height: '0px', opacity: 0, overflow: 'hidden' }], { duration: 280, easing: 'ease', fill: 'forwards' });
    x.id = 'off';
    x.onfinish = () => { h.hidden = true; x.cancel(); };
}
function draw() {
    const L = $('#list'), now = ++turn, keepSet = new Set(items());
    home(tab == 0 && !$('#q').value.trim());
    const t = ['مقترحة ليك', ONLINE ? 'الأعلى تقييماً' : 'أعلى تقييماتك', 'المفضلة والمحمّلة'][tab];
    if (t != lastTtl) {
        $('#ttl').textContent = lastTtl = t;
        if (!calm())
            $('#ttl').animate([{ opacity: 0, translate: '0 12px' }, { opacity: 1, translate: '0 0' }], 300);
    }
    const gone = [...cards].filter(([a, d]) => d.isConnected && !keepSet.has(a)).map(x => x[1]);
    const apply = () => {
        if (now != turn)
            return;
        const old = new Map([...L.querySelectorAll('.app')].map(d => [d, d.getBoundingClientRect()]));
        gone.forEach(d => { d.getAnimations().forEach(x => x.id == 'bye' && x.cancel()); d.remove(); d.style.animation = ''; });
        L.querySelector('.empty')?.remove();
        const l = items();
        l.forEach((a, n) => {
            const d = card(a);
            d.getAnimations().forEach(x => x.id == 'bye' && x.cancel());
            d.querySelector('.rank').textContent = tab == 1 ? n + 1 : '';
            d.querySelector('small').textContent = meta(a);
            d.querySelector('.get').textContent = label(a);
            if (!d.isConnected)
                d.style.animationDelay = n * 60 + 'ms';
            if (L.children[n] != d)
                L.insertBefore(d, L.children[n] || null);
            const r = old.get(d);
            if (r && !calm()) {
                const z = d.getBoundingClientRect(), x = r.left - z.left, y = r.top - z.top;
                if (x || y)
                    d.animate([{ translate: x + 'px ' + y + 'px' }, { translate: '0 0' }], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' });
            }
        });
        if (!l.length) {
            const p = document.createElement('p');
            p.className = 'empty';
            p.textContent = !A.length ? 'لسه مفيش تطبيقات.' : tab == 2 ? 'حمّل تطبيق أو دوس على القلب وهيظهر هنا.' : 'مفيش نتيجة، جرّب اسم تاني.';
            L.append(p);
        }
    };
    if (gone.length && !calm()) {
        gone.forEach(d => { d.style.animation = 'none'; d.animate([{ opacity: 1, scale: 1 }, { opacity: 0, scale: .8 }], { duration: 180, fill: 'forwards' }).id = 'bye'; });
        setTimeout(apply, 180);
    }
    else
        apply();
}
const REV = load('mk-rev') || {};
function reviews(a) {
    let n = 0;
    const st = [...document.querySelectorAll('.stars button')], txt = $('#txt'), box = $('#revs');
    const paint = () => st.forEach((b, i) => { b.className = i < n ? 'on' : ''; b.setAttribute('aria-pressed', i == n - 1); });
    const list = () => { if (!ONLINE)
        return show(REV[a[0]] || []); api('reviews?select=stars,body,reply&order=created_at.desc&limit=50&app=eq.' + a.id).then(l => show(l.map(r => ({ n: r.stars, t: r.body + (r.reply ? '\n↩ رد المطور: ' + r.reply : '') })))).catch(() => { box.textContent = 'التقييمات مش راضية تحمّل، اتأكد من النت.'; }); };
    const show = l => { box.textContent = ''; l.forEach((r, i) => { const d = document.createElement('div'); d.className = 'item'; d.innerHTML = `<div class="row"><span>${svg('star').repeat(r.n)}</span><button>مسح</button></div><p></p>`; d.querySelector('p').textContent = r.t; if (ONLINE)
        d.querySelector('button').remove(); if (!ONLINE)
        d.querySelector('button').onclick = () => { const gone = () => { const k = REV[a[0]].indexOf(r); if (k < 0)
            return; REV[a[0]].splice(k, 1); keep('mk-rev', REV); list(); draw(); }; d.animate([{ height: d.offsetHeight + 'px', opacity: 1, overflow: 'hidden' }, { height: '0px', opacity: 0, padding: '0px', margin: '0px', overflow: 'hidden' }], { duration: calm() ? 1 : 300, fill: 'forwards' }).onfinish = gone; }; box.append(d); }); };
    st.forEach((b, i) => b.onclick = () => { n = i + 1; paint(); st.slice(0, n).forEach((x, k) => x.animate([{ scale: 1 }, { scale: 1.45, rotate: '20deg' }, { scale: 1 }], { duration: 350, delay: k * 60 })); });
    $('#send').onclick = () => {
        if (!n)
            return toast('اختار عدد النجوم الأول');
        const r = { n, t: txt.value.trim() }, ok = () => { n = 0; txt.value = ''; paint(); list(); draw(); toast('تقييمك اتسجل'); };
        if (ONLINE) {
            const s = $('#send');
            s.disabled = true;
            api('reviews', { app: a.id, stars: r.n, body: r.t }).then(() => { ok(); sync(); }, () => toast('التقييم ماتبعتش، يمكن وصلت للحد اليومي')).finally(() => s.disabled = false);
        }
        else {
            (REV[a[0]] = REV[a[0]] || []).unshift(r);
            keep('mk-rev', REV);
            ok();
        }
    };
    list();
}
function open_(a, el) {
    const p = $('#page');
    p.getAnimations({ subtree: true }).forEach(x => x.animationName || x.cancel());
    closing = false;
    document.querySelectorAll('[data-n],[data-h]').forEach(x => x.style.visibility = '');
    src = [el.dataset.h ? 'h' : 'n', a[0]];
    p.style.setProperty('--c1', a[2]);
    p.style.setProperty('--c2', a[3]);
    $('#fi').innerHTML = art(a);
    $('#fi').style.background = grad(a).slice(11);
    $('#in').innerHTML = `<button id="back" aria-label="خروج">${svg('back')}</button>${icon(a)}<h2>${esc(a[0])}</h2><div class="stats">${[['الإصدار', a.version], ['التقييم', mineRate(a) && mineRate(a).toFixed(1) + ' ★', 'rate'], ['القسم', a.cat], ['الحجم', a.size], ['التحميلات', ONLINE ? STATS[a.id]?.downloads || '0' : a.downloads, 'dlc'], ['العمر', a.age]].map(x => `<span><b${x[2] ? ' id="' + x[2] + '"' : ''}>${esc(x[1] || '—')}</b><br>${x[0]}</span>`).join('')}</div><button id="load"><i></i><span>تحميل</span></button>${a.shots.length ? `<h2>لقطات</h2><div class="shots">${a.shots.map(s => `<img src="${esc(s)}" alt="لقطة من ${esc(a[0])}">`).join('')}</div>` : ''}<h2>عن التطبيق</h2><p>${esc(a[5])}</p>${a.changes.length ? `<h2>الجديد</h2><ul>${a.changes.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}<h2>قبل ما تحمّل</h2>${a.android ? `<p>محتاج أندرويد ${esc(a.android)} أو أحدث.</p>` : ''}${a.perms.length ? `<p>الصلاحيات: ${esc(a.perms.join('، '))}</p>` : ''}<p>افتح ملف APK بعد التحميل. لو الموبايل منعه، فعّل «تثبيت تطبيقات غير معروفة» للمتصفح، واقفلها بعد التثبيت.</p><h2>قيّم التطبيق</h2><div class="rev"><div class="stars" role="group" aria-label="التقييم بالنجوم">${[1, 2, 3, 4, 5].map(n => `<button aria-label="${n} من 5" aria-pressed="false">${svg('star')}</button>`).join('')}</div><textarea id="txt" rows="3" maxlength="300" placeholder="اكتب تعليقك (اختياري)" aria-label="تعليقك"></textarea><button id="send" class="get">انشر التعليق</button></div><h2>التعليقات</h2><div id="revs"></div><h2>لقيت مشكلة؟</h2><div class="rev"><textarea id="bt" rows="3" maxlength="500" placeholder="اكتب المشكلة اللي حصلت" aria-label="وصف المشكلة"></textarea><button id="bs" class="get">ابعت للمطور</button></div><p><button id="share" class="get">مشاركة</button></p>${ONLINE ? '' : '<p><small>تقييمك محفوظ على جهازك بس.</small></p>'}`;
    reviews(a);
    p.scrollTop = 0;
    p.classList.add('on');
    last = el;
    $('main').inert = $('nav').inert = true;
    $('main').classList.add('dim');
    fly(el, false);
    $('#back').focus({ preventScroll: true });
    try {
        history[history.state ? 'replaceState' : 'pushState'](1, '', '#' + a.id);
    }
    catch (e) { }
    $('#back').onclick = close_;
    $('#share').onclick = () => {
        const url = location.href, t = a[0] + ' - MoKnight Store ' + url, copy = () => navigator.clipboard ? navigator.clipboard.writeText(t).then(() => toast('اتنسخ'), () => toast('النسخ متمّش')) : toast('النسخ مش متاح هنا');
        if (navigator.share)
            navigator.share({ title: a[0], url }).catch(e => { if (e.name != 'AbortError')
                copy(); });
        else
            copy();
    };
    const b = $('#load');
    b.lastChild.textContent = label(a);
    b.disabled = false;
    b.onclick = () => { if (!a.apk)
        return soon(a, b, b.lastChild); if (b.classList.contains('busy')) return; clearInterval(timer); b.className = 'busy'; let n = 0; b.lastChild.textContent = 'بيتجهز...';
    timer = setInterval(() => { b.firstChild.style.width = (n += 4) + '%'; if (n < 100) return; clearInterval(timer); b.className = 'done'; mine.add(a); got[a.id] = a.version || '-'; keep('mk-ver', got); save(); draw(); b.lastChild.textContent = label(a); if (ONLINE)
        api('downloads', { app: a.id, version: a.version }).catch(() => { }); location.href = a.apk; }, 50); };
}
let closing = false, ghosts = [], hid = [];
const clearGhosts = () => { ghosts.forEach(g => g.remove()); hid.forEach(x => x.style.visibility = ''); ghosts = []; hid = []; };
// نسخة طايرة من عنصر بنفس شكله بالظبط
function ghost(node, r) {
    const g = node.cloneNode(true), from = [node, ...node.querySelectorAll('*')], copy = [g, ...g.querySelectorAll('*')];
    from.forEach((x, i) => { const cs = getComputedStyle(x); for (const k of cs) copy[i].style.setProperty(k, cs.getPropertyValue(k)); copy[i].style.animation = copy[i].style.transition = 'none'; });
    Object.assign(g.style, { position: 'fixed', left: r.left + 'px', top: r.top + 'px', right: 'auto', bottom: 'auto', width: r.width + 'px', height: r.height + 'px', minWidth: 0, minHeight: 0, margin: 0, zIndex: 6, visibility: 'visible', pointerEvents: 'none', translate: 'none', scale: 'none', rotate: 'none', transform: 'none' });
    g.removeAttribute('id');
    delete g.dataset.n;
    delete g.dataset.h;
    document.body.append(g);
    ghosts.push(g);
    return g;
}
function fly(el, out) {
    const p = $('#page'), to = $('#in>.ic'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const done = () => { p.classList.remove('on'); p.getAnimations({ subtree: true }).forEach(x => x.animationName || x.cancel()); to.style.visibility = ''; closing = false; clearGhosts(); if (el) { el.style.visibility = ''; el.classList.remove('land'); } last?.focus({ preventScroll: true }); };
    clearGhosts();
    if (!el) {
        p.animate([{ opacity: 1, translate: '0 0', scale: 1 }, { opacity: 0, translate: '0 70px', scale: .93 }], { duration: calm ? 1 : 300, easing: 'ease-in', fill: 'forwards' }).onfinish = done;
        return;
    }
    // الكارت بيتفرد لصفحة، والأيقونة نفسها بتطير لمكانها من غير ما شكلها يتغير
    el.style.visibility = '';
    if (out)
        el.classList.add('land'); // نوقف حركة الكارت عشان الأيقونة تنزل في مكانها بالظبط
    to.style.visibility = '';
    const b = el.getBoundingClientRect(), W = p.offsetWidth, H = p.offsetHeight;
    const src_ = el.querySelector('.ic,em'), s = src_.getBoundingClientRect(), t = to.getBoundingClientRect();
    const radius = getComputedStyle(el).borderTopLeftRadius;
    const card = ghost(el, b);
    card.querySelector('.ic,em').style.visibility = 'hidden';
    const icon = ghost(to, t);
    el.style.visibility = 'hidden';
    to.style.visibility = 'hidden';
    const timing = { duration: calm ? 1 : 560, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both', direction: out ? 'reverse' : 'normal' };
    const an = p.animate([{ clipPath: `inset(${b.top}px ${W - b.right}px ${H - b.bottom}px ${b.left}px round ${radius})` }, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }], timing);
    card.animate([{ opacity: 1 }, { opacity: 0, offset: .4 }, { opacity: 0 }], timing);
    // مسار قوس متصل: 31 نقطة عشان الحركة تبقى واحدة من غير وقفات
    const k = s.width / t.width, dx = s.left + s.width / 2 - t.left - t.width / 2, dy = s.top + s.height / 2 - t.top - t.height / 2;
    icon.animate(Array.from({ length: 31 }, (_, i) => { const q = i / 30, up = Math.sin(Math.PI * q); return { offset: q, transform: `translate(${dx * (1 - q)}px,${dy * (1 - q) - 36 * up}px) rotate(${-8 * up}deg) scale(${k + (1 - k) * q})` }; }), timing);
    $('#ban').animate([{ opacity: 0 }, { opacity: .85 }], timing);
    // باقي الصفحة بيدخل عنصر ورا عنصر، وبيخرج مع قفل الصفحة
    [...$('#in').children].filter(n => n != to).forEach((n, i) => n.animate(out ? [{ opacity: 1, translate: '0 0' }, { opacity: 0, translate: '0 30px' }] : [{ opacity: 0, translate: '0 30px' }, { opacity: 1, translate: '0 0' }], calm ? { duration: 1 } : out ? { duration: 250, fill: 'forwards' } : { duration: 420, delay: 220 + Math.min(i, 7) * 55, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }));
    an.onfinish = out ? done : () => { clearGhosts(); el.style.visibility = ''; to.style.visibility = ''; an.cancel(); };
}
function hide() {
    clearInterval(timer);
    const p = $('#page');
    if (closing || !p.classList.contains('on'))
        return;
    closing = true;
    p.scrollTop = 0; // عشان الخروج يبقى عكس الدخول حتى لو نازل تحت في الصفحة
    $('main').classList.remove('dim');
    $('main').inert = $('nav').inert = false;
    const el = last?.isConnected && last.offsetParent ? last : [...document.querySelectorAll(`[data-${src[0]}]`)].find(x => x.dataset[src[0]] == src[1] && x.offsetParent);
    p.getAnimations({ subtree: true }).forEach(x => x.animationName || x.cancel());
    fly(el, true);
}
function close_() { if (closing || !$('#page').classList.contains('on'))
    return; let h; try {
    h = history.state;
}
catch (e) { } hide(); if (h)
    history.back(); }
addEventListener('popstate', hide);
const PICKED = (window.FEATURED || []).filter(id => id !== 'moknight-store' && A.some(a => a.id === id));
if (!PICKED.length) {
    const last = A.filter(a => a.id !== 'moknight-store' && a.updated).sort((x, y) => y.updated.localeCompare(x.updated))[0];
    if (last) PICKED.push(last.id);
}
PICKED.map(id => A.find(a => a.id === id)).filter(Boolean).forEach(a => { const b = document.createElement('button'); b.style.cssText = grad(a); b.dataset.h = a[0]; b.innerHTML = `<em>${art(a)}</em><b>${esc(a[0])}</b><span>${esc(a[5])}</span>`; b.onclick = () => open_(a, b); $('#hero').append(b); });
const fresh = A.filter(a => a.updated && !PICKED.includes(a.id)).sort((x, y) => y.updated.localeCompare(x.updated)).slice(0, 5);
if (fresh.length) {
    const h = document.createElement('h2'), w = document.createElement('div');
    h.textContent = 'جديد ومحدّث';
    w.className = 'hero';
    fresh.forEach(a => { const b = document.createElement('button'); b.style.cssText = grad(a); b.dataset.h = a[0]; b.innerHTML = `<em>${art(a)}</em><b>${esc(a[0])}</b><span>${esc(a.updated)}</span>`; b.onclick = () => open_(a, b); w.append(b); });
    $('#home').append(h, w);
}
['الكل', 'أدوات', 'ترفيه', 'ألعاب'].forEach((n, i) => { const b = document.createElement('button'); b.textContent = n; b.className = i ? '' : 'on'; b.onclick = () => { cat = n; [...$('#chips').children].forEach(x => x.className = x == b ? 'on' : ''); draw(); }; $('#chips').append(b); });
document.querySelectorAll('nav button').forEach((b, i) => b.onclick = () => { const dir = Math.sign(i - tab); tab = i; if (dir && !matchMedia('(prefers-reduced-motion:reduce)').matches)
    $('#list').animate([{ opacity: 0, translate: -dir * 60 + 'px 0' }, { opacity: 1, translate: '0 0' }], { duration: 380, easing: 'cubic-bezier(.3,.8,.2,1)' }); document.querySelectorAll('#goo i').forEach(g => g.style.right = i * 33.33 + '%'); scrollTo(0, 0); draw(); });
$('#q').oninput = draw;
const R = document.documentElement;
if (matchMedia('(prefers-color-scheme:dark)').matches)
    R.dataset.theme = 'dark';
$('#mode').onclick = () => vt(() => { R.dataset.theme = R.dataset.theme == 'dark' ? 'light' : 'dark'; keep('mk-theme', R.dataset.theme); });
const th = load('mk-theme');
if (th)
    R.dataset.theme = th;
const VIEW = { grid: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>', rows: '<path d="M4 4h16v6H4zM4 14h16v6H4z"/>' };
let rows = load('mk-view') === true;
const view = () => { $('#list').classList.toggle('rows', rows); $('#view').innerHTML = `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${VIEW[rows ? 'grid' : 'rows']}</svg>`; };
view();
addEventListener('keydown', e => e.key == 'Escape' && close_());
draw();
const linked = A.find(a => '#' + a.id == location.hash);
if (linked) {
    try {
        history.replaceState(null, '', location.pathname + location.search);
    }
    catch (e) { }
    open_(linked, cards.get(linked));
}
sync();

// اللي كان مستني ونزل
setTimeout(() => {
    const l = waiting(), ready = A.filter(a => a.apk && l.includes(a.id));
    if (!ready.length) return;
    setWaiting(l.filter(id => !ready.some(a => a.id == id)));
    ready.forEach(a => {
        toast(a.name + ' نزل، تقدر تحمّله');
        try { if (Notification.permission == 'granted') new Notification(a.name + ' نزل', { body: 'تقدر تحمّله دلوقتي', icon: 'icon-180.png' }); } catch { }
    });
}, 4000);
