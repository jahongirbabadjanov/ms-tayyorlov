(function(){
const esc = x => String(x == null ? "" : x).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt = n => String(n || 0).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const toast = m => { const d = document.createElement("div"); d.textContent = m; d.style.cssText = "position:fixed;left:50%;bottom:110px;transform:translateX(-50%);background:#0f1a4d;color:#fff;padding:10px 16px;border-radius:14px;font:700 14px system-ui,sans-serif;z-index:400;max-width:90%;text-align:center"; document.body.appendChild(d); setTimeout(() => d.remove(), 3200); };
document.head.insertAdjacentHTML("beforeend", "<style>"
+ ".cfg>*:not(#cfwall){display:none!important}"
+ "#cfwall{margin:14px 0;padding:22px 18px;border-radius:28px;text-align:center;background:linear-gradient(160deg,#fff7e6,#ffeccc);border:1.5px solid #ffd99a;box-shadow:0 14px 28px rgba(224,122,31,.16)}"
+ "#cfwall .ic{width:78px;height:78px;margin:0 auto 12px;border-radius:24px;display:grid;place-items:center;font-size:38px;background:linear-gradient(160deg,#ffc15a,#e07a1f);box-shadow:0 10px 20px rgba(224,122,31,.35),inset 0 2px 0 rgba(255,255,255,.5)}"
+ "#cfwall h3{margin:0;font-size:21px;color:#5c3500}#cfwall p{margin:6px 0 0;color:#8a5d1a;font-size:13.5px;line-height:1.45}"
+ "#cfwall .pr{margin:16px 0 4px;font-size:34px;font-weight:900;color:#c25e00}#cfwall .pr small{font-size:16px;font-weight:800}"
+ "#cfwall .bl{display:flex;justify-content:space-between;margin:14px 0;padding:12px 14px;border-radius:16px;background:rgba(255,255,255,.7);font-weight:800;font-size:14px;color:#5c3500}"
+ "#cfwall .bl.no b{color:#c0392b}"
+ "#cfwall button{display:flex!important;align-items:center;justify-content:center;text-align:center!important;padding:0 16px!important;width:100%;height:54px;border:0;border-radius:99px;font:900 17px system-ui,sans-serif;color:#fff;background:linear-gradient(#f59a3b,#d9690a);box-shadow:0 10px 20px rgba(217,105,10,.35)}"
+ "#cfwall button.tp{background:linear-gradient(#3a58ee,#2440d6);box-shadow:0 10px 20px rgba(36,64,214,.3)}#cfwall button[disabled]{opacity:.6}"
+ ".cfb{display:flex;align-items:center;gap:12px;margin:12px 0;padding:14px;border-radius:20px;background:linear-gradient(135deg,#e6f9ee,#d6f3e3);border:1.5px solid #9fdcb8}.cfb i{font-style:normal;font-size:26px}.cfb b{display:block;font-size:15px;color:#0f6b3c}.cfb small{display:block;color:#2f8a5a;font-size:12.5px;margin-top:2px}"
+ ".cfl{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid #e3e8f8;border-radius:20px;padding:16px;margin-bottom:10px;cursor:pointer}.cfl b{flex:1;font-size:16px}.cfl span{color:#9aa3c4;font-size:20px}"
+ "</style>");
let F = {fee: 0, balance: 0, free: false, credits: 0, loaded: false};
try{ const c = JSON.parse(localStorage.getItem("cf_cache") || "null"); if(c && typeof c.fee === "number") F = Object.assign(c, {loaded: true}); }catch(e){}
const root = () => document.getElementById("v-create");
async function refresh(){
  try{ F = Object.assign({loaded: true}, await call("/api/create/fee", {})); try{ localStorage.setItem("cf_cache", JSON.stringify(F)); }catch(e){} }catch(e){}
  draw();
}
function goProfile(){
  const b = [...document.querySelectorAll("nav *, #nav *, .tabbar *")].find(x => x.children.length === 0 && /^Profil$/i.test((x.textContent || "").trim()));
  if(b) b.click();
  toast("Profil › Hisobni to'ldirish");
}
async function pay(btn){
  btn.disabled = true;
  try{ await call("/api/create/pay", {}); toast("To'lov qabul qilindi ✅"); await refresh(); }
  catch(e){ toast("To'lab bo'lmadi. Balansni tekshiring"); await refresh(); }
  btn.disabled = false;
}
function draw(){
  const r = root(); if(!r) return;
  const gate = !F.loaded || (!F.free && F.fee > 0 && F.credits < 1);
  let w = document.getElementById("cfwall");
  r.classList.toggle("cfg", gate);
  const old = document.getElementById("cfb");
  if(!gate){
    if(w) w.remove();
    const host = document.getElementById("rtg") || (document.getElementById("essay") && (document.getElementById("essay").closest("label") || document.getElementById("essay").parentElement));
    if(host && !F.free && F.fee > 0){
      const d = old || document.createElement("div");
      d.id = "cfb"; d.className = "cfb";
      const h = "<i>✅</i><div><b>To'langan</b><small>Test yaratish huquqi: " + F.credits + " ta</small></div>";
      if(d.dataset.h !== h){ d.dataset.h = h; d.innerHTML = h; }
      if(!old) host.after(d);
    } else if(old) old.remove();
    return;
  }
  if(old) old.remove();
  if(!F.loaded){
    if(!w){ w = document.createElement("div"); w.id = "cfwall"; r.insertBefore(w, r.firstChild); }
    if(w.dataset.k !== "load"){ w.dataset.k = "load"; w.innerHTML = '<div class="ic">💳</div><h3>Yuklanmoqda…</h3>'; }
    return;
  }
  const low = F.balance < F.fee;
  if(!w){ w = document.createElement("div"); w.id = "cfwall"; r.insertBefore(w, r.firstChild); }
  const key = F.fee + "|" + F.balance;
  if(w.dataset.k === key && w.firstChild) return;
  w.dataset.k = key;
  w.innerHTML = '<div class="ic">💳</div><h3>Test yaratish pullik</h3><p>To\'lovdan keyin test yaratish oynasi ochiladi. Bitta to\'lov — bitta test.</p>'
    + '<div class="pr">' + fmt(F.fee) + ' <small>so\'m</small></div>'
    + '<div class="bl' + (low ? " no" : "") + '"><span>Sizning balansingiz</span><b>' + fmt(F.balance) + " so'm</b></div>"
    + (low ? '<button class="tp" type="button" id="cft">Hisobni to\'ldirish</button>' : '<button type="button" id="cfp">' + fmt(F.fee) + ' so\'m to\'lash</button>');
  const p = w.querySelector("#cfp"), t = w.querySelector("#cft");
  if(p) p.onclick = () => pay(p);
  if(t) t.onclick = goProfile;
}
let last = 0;
{ let n = 0; const pf = setInterval(() => { if(typeof call === "function" && document.getElementById("v-create")){ clearInterval(pf); refresh(); } else if(++n > 40) clearInterval(pf); }, 250); }
let vis = false;
new MutationObserver(() => {
  const r = root(); const v = !!(r && r.offsetParent);
  if(v && !vis){ draw(); last = Date.now(); refresh(); }
  vis = v;
}).observe(document.body, {attributes: true, subtree: true, attributeFilter: ["class", "style"]});
setInterval(() => {
  const r = root(); if(!r || !r.offsetParent) return;
  if(Date.now() - last > 4000){ last = Date.now(); refresh(); } else draw();
}, 800);
const w = () => {
  const o = window.call;
  if(!o || o.__cf) return false;
  const n = async function(path, body){
    try{
      const r = await o.call(this, path, body);
      if(path === "/api/tests/create2") refresh();
      return r;
    }catch(e){
      if(path === "/api/tests/create2"){ await refresh(); toast("Avval to'lov qiling"); }
      throw e;
    }
  };
  n.__cf = 1; window.call = n; return true;
};
let k = 0; const iv = setInterval(() => { if(w() || ++k > 40) clearInterval(iv); }, 250);
function screen(){
  const d = document.createElement("div");
  d.className = "adm2";
  d.innerHTML = '<div class="ah"><button class="ab" type="button">‹</button><div><b>Test yaratish narxi</b><small>Pullik test yaratish</small></div></div><div class="body"><p class="sub">Yuklanmoqda...</p></div>';
  d.querySelector(".ab").onclick = () => d.remove();
  document.body.appendChild(d);
  return d;
}
async function open(){
  const s = screen(), b = s.querySelector(".body");
  let cur = 0;
  try{ cur = (await call("/api/create/fee", {})).fee || 0; }catch(e){ b.innerHTML = '<p class="sub">Yuklab bo\'lmadi.</p>'; return; }
  b.innerHTML = '<p class="sub" style="font-size:13px">Foydalanuvchi test yaratganda shu summa balansidan yechiladi. 0 yozsangiz, test yaratish bepul bo\'ladi. Admin uchun doim bepul.</p>'
    + '<div class="sf"><label>Narx (so\'m)</label><input id="cfv" inputmode="numeric" value="' + esc(cur) + '" placeholder="0"></div>'
    + '<div class="tpl" style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 12px">' + [0, 5000, 10000, 20000, 50000].map(v => '<button type="button" class="cfq" data-v="' + v + '" style="border:0;border-radius:99px;padding:9px 14px;background:#eef2ff;color:#2440d6;font:800 13px system-ui,sans-serif">' + (v ? fmt(v) : "Bepul") + '</button>').join("") + '</div>'
    + '<button class="sbtn" id="cfs" type="button">Saqlash</button>';
  const inp = b.querySelector("#cfv");
  b.querySelectorAll(".cfq").forEach(x => x.onclick = () => { inp.value = x.dataset.v; });
  b.querySelector("#cfs").onclick = async () => {
    const v = parseInt(String(inp.value).replace(/\D/g, "") || "0", 10);
    try{ await call("/api/admin/create_fee", {fee: v}); toast(v ? "Saqlandi: " + fmt(v) + " so'm" : "Saqlandi: bepul"); s.remove(); }
    catch(e){ toast("Saqlab bo'lmadi"); }
  };
}
const mo = new MutationObserver(() => {
  document.querySelectorAll(".adm2").forEach(a => {
    const t = a.querySelector(".ah b");
    const body = a.querySelector(".body");
    if(!t || t.textContent !== "Sozlamalar" || !body || body.querySelector("#cflink") || !body.querySelector("#sst")) return;
    const d = document.createElement("div");
    d.id = "cflink"; d.className = "cfl";
    d.innerHTML = '<span style="font-size:22px">💰</span><b>Test yaratish narxi</b><span>›</span>';
    d.onclick = open;
    body.insertBefore(d, body.firstChild);
  });
});
mo.observe(document.body, {childList: true, subtree: true});
})();
