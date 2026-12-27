if ('serviceWorker' in navigator && location.hostname != 'app.moknight.local')
    navigator.serviceWorker.register('sw.js');
let ask;
const btn = document.getElementById('install');
btn.hidden = matchMedia('(display-mode: standalone)').matches || !/android/i.test(navigator.userAgent);
addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; });
addEventListener('appinstalled', () => btn.hidden = true);
btn.onclick = async () => {
    if (ask) {
        ask.prompt();
        await ask.userChoice;
        ask = null;
    }
    else
        alert('افتح قايمة Chrome ⋮ ودوس "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية".');
};
