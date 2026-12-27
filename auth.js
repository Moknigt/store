// الحساب: تسجيل ودخول عن طريق Supabase، والأدمن هو الإيميل المحدد في Supabase
const AUTH = {
    get ses() { try {
        return JSON.parse(localStorage.getItem('mk-ses'));
    }
    catch {
        return null;
    } },
    set ses(s) { try {
        s ? localStorage.setItem('mk-ses', JSON.stringify(s)) : localStorage.removeItem('mk-ses');
    }
    catch { } },
    async call(path, opt = {}) {
        const r = await fetch(CONFIG.url + path, { method: 'POST', ...opt, headers: { apikey: CONFIG.key, 'Content-Type': 'application/json', ...opt.headers } }), t = await r.text();
        let j = {};
        try {
            j = JSON.parse(t);
        }
        catch { }
        this.status = r.status;
        if (!r.ok)
            throw j.error_description || j.msg || j.error || j.message || r.status;
        return j;
    },
    keep(j) { this.ses = { t: j.access_token, r: j.refresh_token, exp: Date.now() + (j.expires_in - 300) * 1000, email: j.user.email }; },
    async token() {
        const s = this.ses;
        if (!s)
            return null;
        if (Date.now() < s.exp)
            return s.t;
        // طلب تجديد واحد بس، ولو الجلسة باظت نخرج بدل ما تفضل معلّقة
        this.renew ??= this.call('/auth/v1/token?grant_type=refresh_token', { body: JSON.stringify({ refresh_token: s.r }) }).then(j => { this.keep(j); return this.ses.t; }, e => { if ([400, 401, 403].includes(this.status))
            this.ses = null; throw e; }).finally(() => this.renew = null);
        return this.renew;
    },
    async rpc(fn) { const t = await this.token(); return this.call('/rest/v1/rpc/' + fn, { body: '{}', headers: t ? { Authorization: 'Bearer ' + t } : {} }); },
    async login(email, password, signup) {
        const j = await this.call(signup ? '/auth/v1/signup' : '/auth/v1/token?grant_type=password', { body: JSON.stringify({ email, password }) });
        if (!j.access_token)
            return false;
        this.keep(j);
        return true;
    }
};
