// Tezlashtirish v2: kesh, oldindan yuklash, server uyg'onguncha qayta urinish, eski ro'yxatni ko'rsatish (xato chiqmaydi)
(function(){
  const READ = ["/api/tests/list", "/api/papers/list", "/api/me", "/api/create/fee"];
  const TTL = 30000, WAIT = [1200, 2500, 4000, 6000, 8000, 10000];
  const cache = new Map(), pend = new Map();
  const orig = window.call;
  if(typeof orig !== "function" || orig.__fast) return;
  const clone = v => { try{ return JSON.parse(JSON.stringify(v)); }catch(e){ return v; } };
  const sk = (path, body) => { const b = Object.assign({}, body || {}); delete b.initData; delete b.fresh; return "fc3_" + path + "|" + JSON.stringify(b); };
  const ls = (k, v) => { try{ if(v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); }catch(e){ return null; } };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const store = [];
  async function fetchRetry(self, args, path, body, stale){
    let err;
    for(let i = 0; i <= WAIT.length; i++){
      try{ const v = await orig.apply(self, args); ls(sk(path, body), v); return v; }
      catch(e){ err = e; if(stale) { bg(self, args, path, body, i); return clone(stale); } if(i < WAIT.length) await sleep(WAIT[i]); }
    }
    throw err;
  }
  // eski ma'lumot ko'rsatilgan bo'lsa, fonda qayta urinib keshni yangilaymiz
  async function bg(self, args, path, body, i){
    if(bg.on) return; bg.on = 1;
    for(const w of WAIT){ await sleep(w); try{ const v = await orig.apply(self, args); ls(sk(path, body), v); break; }catch(e){} }
    bg.on = 0;
  }
  const n = function(path, body){
    const rd = READ.includes(path) && !(body && body.fresh);
    if(!rd){
      if(!/^\/api\/(admin\/rq_|tests\/get|me)/.test(path)){ cache.clear(); try{ Object.keys(localStorage).filter(x => x.startsWith("fc3_")).forEach(x => localStorage.removeItem(x)); }catch(e){} }
      return orig.apply(this, arguments);
    }
    const k = path + "|" + JSON.stringify(body || {});
    const c = cache.get(k);
    if(c && Date.now() - c.t < TTL) return Promise.resolve(clone(c.v));
    if(pend.has(k)) return pend.get(k).then(clone);
    const stale = path === "/api/tests/list" || path === "/api/papers/list" ? ls(sk(path, body)) : null;
    if(stale){ // eski ro'yxatni darrov ko'rsatamiz, yangisini fonda olamiz
      const self = this, args = arguments;
      orig.apply(self, args).then(v => { ls(sk(path, body), v); cache.set(k, {t: Date.now(), v: clone(v)}); }).catch(() => {});
      cache.set(k, {t: Date.now() - TTL + 4000, v: clone(stale)});
      return Promise.resolve(clone(stale));
    }
    const p = fetchRetry(this, arguments, path, body, stale).then(v => { cache.set(k, {t: Date.now(), v: clone(v)}); pend.delete(k); return v; },
                                                                     e => { pend.delete(k); throw e; });
    pend.set(k, p);
    return p.then(clone);
  };
  n.__fast = true;
  window.call = n;
  setTimeout(() => { READ.forEach(p => { try{ window.call(p, {}).catch(() => {}); }catch(e){} }); }, 600);
})();
