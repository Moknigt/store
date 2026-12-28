(() => {
    const bar = document.getElementById('tools'), on = !!(CONFIG.url && CONFIG.key);
    const add = (text, fn) => { const b = document.createElement('button'); b.textContent = text; b.onclick = fn; bar.append(b); return b; };
    const box = document.createElement('dialog');
    box.id = 'box';
    document.body.append(box);
    const show = html => { box.innerHTML = html + '<button id="x">خروج</button>'; box.querySelector('#x').onclick = () => box.close(); if (!box.open)
        box.showModal(); };
    if (!on)
        return;
    // زائر واحد لكل موبايل، سواء من الموقع أو من الأيقونة
    try {
        if (!localStorage.getItem('mk-vis')) {
            const id = crypto.randomUUID();
            AUTH.call('/rest/v1/visits', { body: JSON.stringify({ visitor: id }), headers: { Prefer: 'return=minimal' } }).then(() => localStorage.setItem('mk-vis', id)).catch(() => { });
        }
    }
    catch { }
    let admin = false;
    const getStore = async () => {
        const s = await fetch(CONFIG.url + '/rest/v1/settings?select=*', { headers: { apikey: CONFIG.key } }).then(r => r.json()).catch(() => []);
        const link = s[0]?.store_apk || CONFIG.storeApk || '';
        if (link.startsWith('https://')) location.href = link;
        else toast('نسخة الأندرويد لسه ما اترفعتش');
    };
    if (location.hostname != 'app.moknight.local') {
        add('حمّل تطبيق المتجر للأندرويد', getStore);
        // كارت المتجر أول «مميز»، وبيفتح صفحة تطبيق زي أي تطبيق
        const store = Object.assign(['MoKnight Store', 'music', '#07403b', '#3b5bdb', 'tool', 'تطبيق متجر MoKnight للأندرويد.', ''],
            { id: 'moknight-store', name: 'MoKnight Store', img: document.querySelector('main h1 img').getAttribute('src'), cat: 'أدوات', apk: CONFIG.storeApk || '', version: '1.0', size: '', shots: [], changes: [], perms: [] });
        // بيانات آخر تحديث اترفع من «تحديث المتجر»
        const up = APPS.find(x => x.id == 'moknight-store');
        if (up) { Object.assign(store, up, { name: 'MoKnight Store', cat: 'أدوات', img: up.img || store.img }); store[5] = up.desc || store[5]; store[6] = up.apk || store[6]; }
        window.STORE = store;
        fetch(CONFIG.url + '/rest/v1/settings?select=*', { headers: { apikey: CONFIG.key } }).then(r => r.json()).then(s => { if (s[0]?.store_apk?.startsWith('https://')) store.apk = store[6] = s[0].store_apk; }).catch(() => { });
        const card = document.createElement('button');
        card.id = 'store';
        card.dataset.h = store[0];
        card.innerHTML = '<em>' + art(store) + '</em><b>MoKnight Store</b><span>تطبيق المتجر للأندرويد، دوس وحمّله</span>';
        card.onclick = () => open_(store, card);
        if ((window.FEATURED || []).includes('moknight-store')) document.getElementById('hero').before(card);
    }
    const account = add('دخول', () => {
        const s = AUTH.ses;
        if (s) {
            show('<h2>حسابك</h2><p></p>');
            box.querySelector('p').textContent = s.email;
            return;
        }
        show('<h2>دخول أو حساب جديد</h2><input id="em" type="email" placeholder="الإيميل"><input id="pw" type="password" placeholder="الباسورد (6 حروف على الأقل)"><button id="in">دخول</button><button id="up">حساب جديد</button><p id="er" role="status"></p>');
        const go = async (signup) => { const er = box.querySelector('#er'); try {
            if (await AUTH.login(box.querySelector('#em').value.trim(), box.querySelector('#pw').value, signup))
                location.reload();
            else
                er.textContent = 'أكد الإيميل وبعدين ادخل.';
        }
        catch (e) {
            er.textContent = 'حصل خطأ: ' + e;
        } };
        box.querySelector('#in').onclick = () => go(false);
        box.querySelector('#up').onclick = () => go(true);
        box.querySelector('#pw').onkeydown = e => { if (e.key == 'Enter')
            go(false); };
    });
    if (AUTH.ses)
        account.innerHTML = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.400 3.600-7 8-7s8 2.600 8 7"/></svg> حسابي <small></small>', account.lastChild.textContent = AUTH.ses.email;
    const stats = add('التحميلات', async () => {
        const l = await AUTH.call('/rest/v1/app_stats?select=*', { method: 'GET' }).catch(() => []);
        show('<h2>التحميلات</h2><p id="v"></p><ul></ul>');
        for (const s of l) {
            const li = document.createElement('li');
            li.textContent = (APPS.find(a => a.id === s.app)?.name || s.app) + ': ' + s.downloads;
            box.querySelector('ul').append(li);
        }
        if (admin)
            AUTH.rpc('visitors').then(n => box.querySelector('#v').textContent = 'عدد الزوار: ' + n).catch(() => { });
    });
    stats.hidden = true; // عدد التحميلات للأدمن بس
    AUTH.call('/rest/v1/app_stats?select=downloads', { method: 'GET' }).then(l => stats.innerHTML = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V11M10 20V4M16 20v-7M3 20h18"/></svg> عدد التحميلات: ' + l.reduce((n, s) => n + Number(s.downloads), 0)).catch(() => stats.innerHTML = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V11M10 20V4M16 20v-7M3 20h18"/></svg> التحميلات');
    if (AUTH.ses)
        AUTH.rpc('is_admin').then(ok => { if (!ok)
            return; admin = true; stats.hidden = false; document.body.classList.add('adm');
            add('التحميلات بالأسبوع', async () => {
                show('<h2>التحميلات بالأسبوع</h2><ul></ul>');
                const ul = box.querySelector('ul'), line = t => { const li = document.createElement('li'); li.textContent = t; ul.append(li); };
                try {
                    const l = await AUTH.rpc('download_stats');
                    l.forEach(x => line(x.week + ' · ' + x.app + ' ' + x.version + ': ' + x.total));
                    if (!l.length) line('لسه مفيش تحميلات.');
                } catch (e) { line('شغّل supabase-7.sql الأول (' + e + ')'); }
            });
            const rest = async (path, method = 'GET', body) => {
                const r = await fetch(CONFIG.url + '/rest/v1/' + path, { method, body: body && JSON.stringify(body), headers: { apikey: CONFIG.key, Authorization: 'Bearer ' + await AUTH.token(), 'Content-Type': 'application/json' } });
                if (!r.ok) throw r.status;
                return method == 'GET' ? r.json() : null;
            };
            add('البلاغات والتقييمات والطلبات', () => {
                show('<h2>البلاغات والتقييمات والطلبات</h2><div class="tabs"></div><div class="rows"></div>');
                const tabs = box.querySelector('.tabs'), rows = box.querySelector('.rows');
                let turn = 0;
                const button = (parent, text, fn) => { const b = document.createElement('button'); b.textContent = text; b.onclick = fn; parent.append(b); return b; };
                const open = async (table, tab) => {
                    const now = ++turn;
                    [...tabs.children].forEach(x => x.classList.toggle('on', x == tab));
                    rows.textContent = '...';
                    try {
                        const l = await rest(table + '?select=*&order=created_at.desc&limit=50');
                        if (now != turn) return;
                        rows.textContent = l.length ? '' : 'مفيش حاجة.';
                        l.forEach(r => {
                            const d = document.createElement('div'), p = document.createElement('p');
                            p.textContent = (r.app ? r.app + (r.stars ? ' (' + r.stars + '★)' : '') + ': ' : '') + r.body;
                            d.append(p);
                            button(d, 'مسح', async () => { if (!confirm('تمسحه؟')) return; try { await rest(table + '?id=eq.' + r.id, 'DELETE'); d.remove(); } catch (e) { toast('حصل خطأ: ' + e); } });
                            if (table == 'reviews') button(d, 'رد', async () => { const t = prompt('ردك', r.reply || ''); if (t === null) return; try { r.reply = t.trim().slice(0, 300); await rest('reviews?id=eq.' + r.id, 'PATCH', { reply: r.reply }); toast('اترد'); } catch (e) { toast('حصل خطأ: ' + e); } });
                            rows.append(d);
                        });
                    } catch (e) { if (now == turn) rows.textContent = 'ما قدرتش أحمّل: ' + e; }
                };
                [['bugs', 'البلاغات'], ['reviews', 'التقييمات'], ['requests', 'الطلبات']].forEach(([t, n]) => { const b = button(tabs, n, () => open(t, b)); });
                tabs.firstChild.click();
            });
            // زرار القلم جوه صفحة التطبيق: تعديل وحذف
            const inner = document.getElementById('in');
            const send = async (action, app) => AUTH.call('/functions/v1/publish', { headers: { apikey: CONFIG.key, Authorization: 'Bearer ' + await AUTH.token() }, body: JSON.stringify({ action, app }) });
            const done = msg => { box.close(); inner.querySelector('#back')?.click(); draw(); toast(msg); };
            const menu = a => {
                show('<h2></h2><label class="sr"><span>اعرضه في «مميز»</span><input type="checkbox" id="ft" role="switch"></label><button id="ed">تعديل</button><button id="del">حذف</button>');
                box.querySelector('h2').textContent = a.name;
                const ft = box.querySelector('#ft');
                ft.checked = a.featured ?? (window.FEATURED || []).includes(a.id);
                ft.onchange = async () => {
                    try { await send('edit', { id: a.id, featured: ft.checked }); a.featured = ft.checked; toast('اتحفظ، هيظهر بعد ما الاستضافة تحدّث'); }
                    catch (e) { ft.checked = !ft.checked; toast('حصل خطأ: ' + e); }
                };
                box.querySelector('#ed').onclick = async () => {
                    const n = { id: a.id };
                    for (const [k, t] of [['name', 'الاسم'], ['desc', 'الوصف'], ['age', 'العمر']]) {
                        const v = prompt(t, a[k] || ''); if (v === null) return; n[k] = v.trim() || a[k] || '';
                    }
                    try { await send('edit', n); Object.assign(a, n); a[0] = n.name; a[5] = n.desc; done('اتعدّل، هيظهر للكل بعد ما الاستضافة تحدّث'); }
                    catch (e) { toast('حصل خطأ: ' + e); }
                };
                box.querySelector('#del').onclick = async () => {
                    if (!confirm('تحذف ' + a.name + ' من المتجر؟')) return;
                    try { await send('delete', { id: a.id }); A.splice(A.indexOf(a), 1); done('اتحذف'); }
                    catch (e) { toast('حصل خطأ: ' + e); }
                };
            };
            const pen = () => {
                const back = inner.querySelector('#back');
                if (!back || inner.querySelector('#pen') || inner.querySelector('h2')?.textContent == 'MoKnight Store') return;
                const p = document.createElement('button');
                p.id = 'pen'; p.setAttribute('aria-label', 'تعديل أو حذف'); p.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round"><path d="M4 20l1-4L16 5a2.100 2.100 0 0 1 3 3L8 19zM14 7l3 3"/></svg>';
                p.style.cssText = 'position:sticky;top:calc(12px + env(safe-area-inset-top,0px));z-index:2;display:block;width:48px;height:48px;margin:-48px auto 0 0;padding:0;place-items:center;display:grid;box-shadow:0 6px 18px #0003;border-radius:50%;border:0;background:var(--s);color:var(--t);font-size:22px';
                p.onclick = () => { const a = A.find(x => x[0] == inner.querySelector('h2').textContent); if (a) menu(a); };
                back.after(p);
            };
            new MutationObserver(pen).observe(inner, { childList: true });
            pen();
            const b = add('＋', () => {
                const r = b.getBoundingClientRect(), g = document.createElement('div');
                g.style.cssText = 'position:fixed;inset:0;z-index:2147482000;background:linear-gradient(180deg,#07403b,#0b7a6e)';
                document.body.append(g);
                g.animate([{ clipPath: `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round 24px)` }, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }], { duration: matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 520, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' }).onfinish = () => { setTimeout(() => g.remove(), 500); location.href = 'admin.html'; };
            }); b.setAttribute('aria-label', 'رفع تطبيق');b.id='add';b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path class="ar" d="M12 15V4M7.500 8.500L12 4l4.500 4.500"/><path d="M5 15v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3"/></svg> تطبيق جديد';document.body.append(b); }).catch(() => { });
})();
