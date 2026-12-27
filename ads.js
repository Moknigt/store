// مساحات الإعلانات بين التطبيقات. بيانات AdSense بتتكتب في config.js
(() => {
    const ads = CONFIG.ads || {};
    if (!ads.client || !ads.slot || location.hostname == 'app.moknight.local') return; // مخفية لحد ما تضيف الإعلانات (وفي التطبيق لسه مفيش إعلانات)
    const list = document.getElementById('list'), { client, slot } = CONFIG.ads || {}, live = client && slot && location.hostname != 'app.moknight.local'; // AdSense للموقع بس
    if (live) {
        const s = document.createElement('script');
        s.async = true; s.crossOrigin = 'anonymous';
        s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + client;
        document.head.append(s);
    }
    const make = () => {
        const d = document.createElement('div');
        d.className = 'adslot';
        d.style.cssText = 'grid-column:1/-1;width:100%;min-height:100px;margin:10px 0';
        if (live) d.innerHTML = `<ins class="adsbygoogle" style="display:block" data-ad-client="${client}" data-ad-slot="${slot}" data-ad-format="auto" data-full-width-responsive="true"></ins>`;
        else { d.textContent = 'مساحة إعلان'; d.style.cssText += ';display:grid;place-items:center;border:1px dashed;border-radius:16px;opacity:.5'; }
        return d;
    };
    const place = () => {
        if (list.querySelector('.adslot')) return;
        const cards = [...list.children].filter(c => !c.matches('.empty'));
        // إعلان بعد كل 3 تطبيقات، ولو أقل من 3 يبقى بعد آخر واحد
        cards.forEach((c, i) => {
            if (i % 3 != 2 && !(cards.length < 3 && i == cards.length - 1)) return;
            const d = make();
            c.after(d);
            if (live) (window.adsbygoogle = window.adsbygoogle || []).push({});
        });
    };
    new MutationObserver(place).observe(list, { childList: true });
    place();
})();
