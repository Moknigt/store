// تحديث الكل وطلبات التطبيقات
(() => {
    const home = document.querySelector('#home'), css = document.createElement('style');
    css.textContent = '.item p{white-space:pre-line}.wide{display:block;width:100%;margin-top:12px;padding:12px;border-radius:16px;background:var(--s);color:inherit;font:inherit}#rq{width:min(92vw,400px);max-height:85vh;border:0;border-radius:24px;padding:18px;background:var(--bg);color:var(--t)}#rq::backdrop{background:#0008}#rq[open]{animation:boxin .5s cubic-bezier(.2,1.25,.35,1)}#rq h3{margin:0 0 12px;text-align:center}#rq .kind{display:flex;gap:8px}#rq .kind label{flex:1;text-align:center;padding:10px;border-radius:14px;background:var(--s)}#rq .kind input{position:absolute;opacity:0}#rq .kind label:has(:checked){background:#0b7a6e;color:#fff}#rq textarea{box-sizing:border-box;width:100%;margin:10px 0;padding:12px;border:1px solid #8885;border-radius:16px;background:var(--s);color:inherit;font:inherit;resize:none}#rq button{display:block;width:100%;margin:8px 0;padding:12px;border:0;border-radius:16px;background:var(--s);color:inherit;font:inherit}#rq button.send{background:#0b7a6e;color:#fff;font-weight:700}#rq p{background:var(--s);border-radius:14px;padding:8px}#rq p button{display:inline;width:auto;margin:0 0 0 8px;padding:6px 12px;background:#8882}';
    document.head.append(css);
    const make = (text, fn) => { const b = document.createElement('button'); b.innerHTML = text; b.className = 'wide'; b.onclick = fn; return b; };
    const old = A.filter(a => label(a) == 'تحديث');
    if (old.length) home.before(make('<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11M7 10l5 5 5-5M5 20h14"/></svg> ' + `تحديث الكل (${old.length})`, e => {
        e.currentTarget.remove();
        old.forEach((a, i) => setTimeout(() => { got[a.id] = a.version; keep('mk-ver', got); const l = document.createElement('a'); l.href = a.apk; l.click(); toast('بيحمّل ' + a[0]); draw(); }, i * 1500));
    }));
    if (!ONLINE) return;
    const d = document.createElement('dialog'); d.id = 'rq';
    d.innerHTML = '<h3>اطلب تطبيق أو ميزة</h3><div class="kind"><label><input type="radio" name="kind" value="تطبيق" checked>تطبيق جديد</label><label><input type="radio" name="kind" value="ميزة">ميزة</label></div><textarea rows="3" maxlength="180" placeholder="اكتب طلبك هنا" aria-label="طلبك"></textarea><button class="send">ابعت الطلب</button><div class="list"></div><button>خروج</button>';
    document.body.append(d);
    const input = d.querySelector('textarea'), list = d.querySelector('.list'), [send, close] = d.querySelectorAll('button');
    const load = () => api('request_list?select=*&order=votes.desc&limit=30').then(rows => {
        list.textContent = '';
        rows.forEach(r => { const p = document.createElement('p'), v = document.createElement('button'); v.innerHTML = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg> ' + Number(r.votes); p.append(v, ' ' + r.body); list.append(p);
            v.onclick = () => api('votes', { app: String(r.id) }).then(load, () => toast('صوّتّ قبل كده النهارده')); });
    }).catch(() => { list.textContent = 'ما قدرتش أحمّل الطلبات'; });
    send.onclick = () => { const body = input.value.trim(); if (body.length < 3) return toast('اكتب طلبك');
        api('requests', { body: d.querySelector('input:checked').value + ': ' + body }).then(() => { input.value = ''; load(); }, () => toast('ماتبعتش، جرّب بكرة')); };
    close.onclick = () => d.close();
    document.querySelector('main').append(make('<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg> طلبات التطبيقات والميزات', () => { d.showModal(); load(); }));
})();
