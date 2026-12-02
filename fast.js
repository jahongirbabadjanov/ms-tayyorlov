// Tezlashtirish: bir xil so'rovlarni birlashtirish, qisqa kesh, oldindan yuklash.
(function(){
  const READ = ["/api/tests/list", "/api/papers/list", "/api/me", "/api/create/fee"];
  const TTL = 30000;
  const cache = new Map(), pend = new Map();
  const orig = window.call;
  if(typeof orig !== "function" || orig.__fast) return;
  const clone = v => { try{ return JSON.parse(JSON.stringify(v)); }catch(e){ return v; } };
  const n = function(path, body){
    const rd = READ.includes(path) && !(body && body.fresh);
    if(!rd){
      if(!/^\/api\/(admin\/rq_|tests\/get|me)/.test(path)) cache.clear();
      return orig.apply(this, arguments);
    }
    const k = path + "|" + JSON.stringify(body || {});
    const c = cache.get(k);
    if(c && Date.now() - c.t < TTL) return Promise.resolve(clone(c.v));
    if(pend.has(k)) return pend.get(k).then(clone);
    const p = orig.apply(this, arguments).then(v => { cache.set(k, {t: Date.now(), v: clone(v)}); pend.delete(k); return v; },
                                               e => { pend.delete(k); throw e; });
    pend.set(k, p);
    return p.then(clone);
  };
  n.__fast = true;
  window.call = n;
  // Ilova ochilishi bilan asosiy ro'yxatlarni oldindan yuklash
  setTimeout(() => { READ.forEach(p => { try{ window.call(p, {}).catch(() => {}); }catch(e){} }); }, 600);
})();
