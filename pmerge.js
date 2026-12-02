// Tushgan savol qo'shish oynasiga javob kalitini (yopiq, ochiq, vaqt, Rash) shu oynaning o'ziga qo'shadi. akey.js o'rniga.
(function(){
  const esc = x => String(x == null ? "" : x).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const DUR = {"Matematika":150,"Fizika":150,"Geografiya":150,"Tarix":90,"Kimyo":180,"Biologiya":180,"Ona tili va adabiyot":180};
  const toast = m => { const d = document.createElement("div"); d.textContent = m; d.style.cssText = "position:fixed;left:50%;bottom:110px;transform:translateX(-50%);background:#0f1a4d;color:#fff;padding:10px 16px;border-radius:14px;font:700 14px system-ui,sans-serif;z-index:99999;max-width:90%;text-align:center"; document.body.appendChild(d); setTimeout(() => d.remove(), 2600); };
  document.head.insertAdjacentHTML("beforeend", "<style>.pmt{display:flex;align-items:center;gap:12px;margin-top:14px;padding:14px;border-radius:18px;background:linear-gradient(135deg,#fff7dc,#ffeeb0);color:#3d2d00;font:800 15px system-ui,sans-serif}.pmt input{width:22px;height:22px;flex:none}.pmt small{display:block;font-weight:700;font-size:12.5px;opacity:.8;margin-top:2px}</style>");
  let P = null, snap = null;
  const $ = id => document.getElementById(id);
  function build(){
    const b = $("padd"); if(!b || $("pmk")) return;
    const old = $("akr"); if(old) old.remove();
    P = Array.from({length: 10}, () => [""]);
    const w = document.createElement("div"); w.id = "pmw";
    w.innerHTML = '<label class="pmt"><input type="checkbox" id="pmc" checked><span>🔑 Javoblarni shu yerda kiritish<small>Yopiq, ochiq javoblar, vaqt va Rash</small></span></label><div id="pmk">'
      + '<div class="sf"><label>Yopiq javoblar (1–35)</label><input id="kc" autocapitalize="characters" autocomplete="off" placeholder="BDACABCD..." style="text-transform:uppercase;letter-spacing:1px"><div id="kn" style="margin-top:6px;font:800 13.5px system-ui,sans-serif"></div><div class="pkc" id="kg"></div></div>'
      + '<div class="sf"><label>Ochiq javoblar (36–45)</label><div id="ko"></div><p class="sub" style="font-size:12.5px;margin:0">Savolda bir necha qism bo\'lsa «＋» bosing. Ishlatmaydigan savolni bo\'sh qoldiring.</p></div>'
      + '<div class="sf"><label>Vaqt (daqiqa)</label><input id="km" type="number" inputmode="numeric" value="180"><label>Boshlanishi (ixtiyoriy)</label><input id="ks" type="datetime-local"><label>Tugashi (ixtiyoriy)</label><input id="ke" type="datetime-local"></div>'
      + '<div class="sw"><div class="tx"><b>Rash ball hisoblansin</b><small>Yoqilsa, ishtirokchilardan keyin ball Rash usulida qayta hisoblanadi.</small></div><button class="tg on" id="kr" type="button"></button></div></div>';
    b.before(w);
    const ko = $("ko"), inp = $("kc");
    const drawO = () => { ko.innerHTML = P.map((a, i) => '<div class="pkq"><div class="pkh"><span>' + (36 + i) + '-savol</span><button type="button" class="pp1" data-q="' + i + '" data-d="1">＋</button><button type="button" class="pp2" data-q="' + i + '" data-d="-1">－</button></div>' + a.map((v, j) => '<div class="pko okey"><b>' + (j + 1) + ')</b><input data-q="' + i + '" data-p="' + j + '" value="' + esc(v) + '" placeholder="To\'g\'ri javob"></div>').join("") + "</div>").join(""); };
    ko.oninput = e => { const t = e.target; if(t.dataset.p != null) P[+t.dataset.q][+t.dataset.p] = t.value; };
    ko.onclick = e => { const t = e.target.closest("[data-d]"); if(!t) return; const a = P[+t.dataset.q]; if(t.dataset.d === "1"){ if(a.length < 6) a.push(""); } else if(a.length > 1) a.pop(); drawO(); };
    drawO();
    const grid = () => {
      const v = inp.value.toUpperCase().replace(/[^A-F]/g, "").slice(0, 35); if(v !== inp.value) inp.value = v;
      let bad = 0, h = "";
      for(let i = 0; i < 35; i++){ const c = v[i], wr = c && i < 32 && !"ABCD".includes(c); if(wr) bad++; h += '<span class="' + (wr ? "x" : !c ? "e" : i >= 32 ? "y" : "") + '"><small>' + (i + 1) + "</small>" + (c || "·") + "</span>"; }
      $("kg").innerHTML = h; $("kn").innerHTML = '<span style="color:' + (v.length === 35 && !bad ? "#1e8a4c" : "#c0392b") + '">' + v.length + " / 35</span>" + (bad ? " · 1–32 da faqat A–D" : "");
      return v.length === 35 && !bad;
    };
    inp.oninput = grid; grid();
    $("kr").onclick = e => e.target.classList.toggle("on");
    $("pmc").onchange = e => { $("pmk").style.display = e.target.checked ? "" : "none"; };
    const sb = $("psb"), setM = () => { if(sb && DUR[sb.value]) $("km").value = DUR[sb.value]; };
    if(sb){ sb.addEventListener("change", setM); setM(); }
  }
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("#padd"); if(!a || !$("pmc")) return;
    if(!$("pmc").checked){ snap = null; return; }
    if(!$("kc").oninput || $("kc").value.length !== 35 || [...$("kc").value].some((c, i) => i < 32 && !"ABCD".includes(c))){ e.stopPropagation(); e.preventDefault(); toast("Yopiq javoblar 35 ta bo'lsin"); $("kc").scrollIntoView({block: "center"}); return; }
    const iso = s => s ? new Date(s).toISOString() : "";
    snap = {closed: $("kc").value, open: P.map(a => a.map(x => x.trim()).filter(Boolean).join(";")), minutes: parseInt($("km").value, 10) || 180, rash: $("kr").classList.contains("on"), starts_at: iso($("ks").value), ends_at: iso($("ke").value), title: $("ptt").value.trim()};
  }, true);
  function wrap(){
    const o = window.call; if(typeof o !== "function") return false; if(o.__pm) return true;
    const f = async function(path, body){
      const s = path === "/api/papers/create" ? snap : null;
      const r = await o.apply(this, arguments);
      if(path === "/api/papers/key_get" && r && !r.closed && !r.subj_done){
        try{ const L = (await o.call(this, "/api/papers/list", {})).papers || []; const p = L.find(x => x.id === body.id); if(p && DUR[p.subject]) r.minutes = DUR[p.subject]; }catch(e){}
      }
      if(s){
        snap = null;
        try{
          const L = (await o.call(this, "/api/papers/list", {fresh: true})).papers || [];
          const p = L.filter(x => String(x.title).trim() === s.title).sort((a, b) => b.id - a.id)[0];
          if(!p) throw 0;
          await o.call(this, "/api/papers/key_save", Object.assign({id: p.id}, s, {title: undefined}));
        }catch(e){ toast("Qo'shildi, lekin javoblar saqlanmadi: «🔑 Javoblar» orqali kiriting"); }
      }
      return r;
    };
    f.__pm = 1; Object.keys(o).forEach(k => { f[k] = o[k]; }); window.call = f; return true;
  }
  let n = 0; const iv = setInterval(() => { if(wrap() || ++n > 60) clearInterval(iv); }, 250);
  setInterval(build, 400);
})();
      
