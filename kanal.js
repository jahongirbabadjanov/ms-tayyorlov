// Admin: "Kanal" oynasi (yangi post, avto, tarix)
(function(){
  const E = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const toast = m => { const d = document.createElement("div"); d.textContent = m; d.style.cssText = "position:fixed;left:50%;bottom:110px;transform:translateX(-50%);background:#0f1a4d;color:#fff;padding:11px 18px;border-radius:99px;font:700 14px system-ui,sans-serif;z-index:99999"; document.body.appendChild(d); setTimeout(() => d.remove(), 2200); };
  const TPL = {
    "🆕 Yangi test": "🆕 <b>Yangi test qo'shildi!</b>\n\n📝 35 yopiq + 10 ochiq savol\n✅ Javob kaliti bor, natija darrov\n\n👇 Hoziroq yeching",
    "📚 Tushgan savol": "🔥 <b>Tushgan savollar yuklandi!</b>\n\n📝 Savollar va yechimlar tayyor\n\n👇 Hoziroq yeching",
    "🏆 Natijalar": "🏆 <b>Natijalar e'lon qilindi!</b>\n\n📊 Ballingizni ilovada ko'ring\n\n👇 Hoziroq tekshiring",
    "🎁 Aksiya": "🎁 <b>Aksiya!</b>\n\nHisobni to'ldirganlarga bonus beriladi.\n\n👇 Batafsil ilovada"
  };
  document.head.insertAdjacentHTML("beforeend", "<style>.kn .tb{display:flex;gap:6px;background:#e8edfb;border-radius:14px;padding:4px;margin-bottom:12px}.kn .tb button{flex:1;height:38px;border:0;border-radius:11px;background:transparent;color:#5b6684;font:800 14px system-ui,sans-serif}.kn .tb button.on{background:#fff;color:#2440d6;box-shadow:0 2px 6px rgba(36,64,214,.15)}.kn .ch{display:flex;flex-wrap:wrap;gap:7px;margin:6px 0 12px}.kn .ch button{border:1px solid #d9e0f5;background:#fff;border-radius:99px;padding:8px 13px;font:700 13px system-ui,sans-serif;color:#2b3350}.kn .ch button.on{background:#2440d6;color:#fff;border-color:#2440d6}.kn textarea,.kn input{width:100%;box-sizing:border-box;border:1px solid #d9e0f5;border-radius:14px;padding:12px;font:600 15px system-ui,sans-serif;background:#fff}.kn textarea{min-height:150px;resize:vertical}.kn label{display:block;margin:10px 0 4px;color:#6b7699;font:700 13px system-ui,sans-serif}.kn .fm{display:flex;gap:6px;margin:8px 0}.kn .fm button{flex:1;height:38px;border:0;border-radius:11px;background:#e8edfb;color:#2440d6;font:900 14px system-ui,sans-serif}.kn .act{display:flex;gap:8px;margin-top:14px}.kn .act button{flex:1;height:50px;border:0;border-radius:16px;font:900 15px system-ui,sans-serif}.kn .act .a{background:#e8edfb;color:#2440d6}.kn .act .b{background:linear-gradient(#7c5cff,#5b3fd6);color:#fff}.kn .pv{background:#fff;border:1px solid #d9e0f5;border-radius:16px;padding:12px;margin-top:10px;white-space:pre-wrap;font:500 14.5px/1.45 system-ui,sans-serif}.kn .row{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #e3e8f8;border-radius:16px;padding:12px;margin-bottom:8px}.kn .row div{flex:1;min-width:0}.kn .row b{display:block;font-size:14.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kn .row small{color:#7a84a8;font-size:12.5px}.kn .tg{flex:none;width:52px;height:30px;border:0;border-radius:99px;background:#cfd6ee;position:relative}.kn .tg:after{content:'';position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#fff;transition:.15s}.kn .tg.on{background:#1f9d55}.kn .tg.on:after{left:25px}.kn .st{font:800 12px system-ui,sans-serif;padding:3px 9px;border-radius:99px;background:#dff5e8;color:#1a8a4a}.kn .st.w{background:#fff1cc;color:#8a5a00}</style>");
  let D = null, S = {tab: "new", tg: "channel", when: "now", at: 0, code: "", btn: "🚀 Ilovada ochish", text: TPL["🆕 Yangi test"]};
  const fmt = t => new Date(t * 1000).toLocaleString("ru-RU", {day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit"});
  function open(){
    const d = document.createElement("div"); d.className = "adm2 kn";
    d.innerHTML = '<div class="ah"><button class="ab" type="button">‹</button><div><b>📣 Kanal</b><small>Post · avto · tarix</small></div></div><div class="tb"></div><div class="bd"></div>';
    document.body.appendChild(d); d.querySelector(".ab").onclick = () => d.remove();
    const draw = async () => {
      d.querySelector(".tb").innerHTML = [["new", "Yangi post"], ["auto", "Avto"], ["hist", "Tarix"]].map(x => '<button data-t="' + x[0] + '" class="' + (S.tab === x[0] ? "on" : "") + '">' + x[1] + "</button>").join("");
      d.querySelectorAll(".tb button").forEach(b => b.onclick = () => { keep(d); S.tab = b.dataset.t; draw(); });
      try{ D = await call("/api/admin/kn_get", {}); }catch(e){ d.querySelector(".bd").innerHTML = "<p>Yuklab bo'lmadi</p>"; return; }
      ({new: pNew, auto: pAuto, hist: pHist})[S.tab](d, draw);
    };
    draw();
  }
  function keep(d){ const t = d.querySelector("#kt"); if(t) S.text = t.value; const c = d.querySelector("#kc"), b = d.querySelector("#kb"); if(c) S.code = c.value; if(b) S.btn = b.value; }
  function chips(arr, cur, key){ return '<div class="ch" data-k="' + key + '">' + arr.map(x => '<button type="button" data-v="' + x[0] + '" class="' + (cur === x[0] ? "on" : "") + '">' + x[1] + "</button>").join("") + "</div>"; }
  function pNew(d, draw){
    const b = d.querySelector(".bd");
    b.innerHTML = "<label>Shablon</label><div class='ch' data-k='tpl'>" + Object.keys(TPL).map(k => '<button type="button" data-v="' + E(k) + '">' + k + "</button>").join("") + "</div>"
      + '<label>Matn</label><textarea id="kt">' + E(S.text) + '</textarea><div class="fm"><button data-f="b">B</button><button data-f="i">I</button><button data-f="a">🔗</button></div>'
      + '<label>Tugma matni (bo\'sh = tugmasiz)</label><input id="kb" value="' + E(S.btn) + '"><label>Test kodi (ixtiyoriy)</label><input id="kc" inputmode="numeric" value="' + E(S.code) + '" placeholder="masalan 1234">'
      + "<label>Qayerga</label>" + chips([["channel", "Kanal"], ["users", "Bot foydalanuvchilari"], ["both", "Ikkalasi"]], S.tg, "tg")
      + "<label>Qachon</label>" + chips([["now", "Hozir"], ["19", "Bugun 19:00"], ["pick", S.at && S.when === "pick" ? fmt(S.at) : "Tanlash…"]], S.when, "when")
      + '<div class="pv" id="kpv" hidden></div><div class="act"><button class="a" id="kpr">👁 Ko\'rish</button><button class="b" id="ksd">Yuborish</button></div>';
    b.querySelectorAll("[data-k=tpl] button").forEach(x => x.onclick = () => { S.text = TPL[x.dataset.v]; pNew(d, draw); });
    const ta = b.querySelector("#kt");
    b.querySelectorAll(".fm button").forEach(x => x.onclick = () => {
      const s = ta.selectionStart, e = ta.selectionEnd, sel = ta.value.slice(s, e) || "matn", f = x.dataset.f;
      let r = f === "b" ? "<b>" + sel + "</b>" : f === "i" ? "<i>" + sel + "</i>" : '<a href="' + (prompt("Havola:", "https://t.me/MSTayyorlovBot") || "#") + '">' + sel + "</a>";
      ta.value = ta.value.slice(0, s) + r + ta.value.slice(e); S.text = ta.value;
    });
    b.querySelectorAll("[data-k=tg] button").forEach(x => x.onclick = () => { keep(d); S.tg = x.dataset.v; pNew(d, draw); });
    b.querySelectorAll("[data-k=when] button").forEach(x => x.onclick = () => {
      keep(d); const v = x.dataset.v;
      if(v === "pick"){ const s = prompt("Sana va vaqt (KK.OO SS:DD), masalan 05.12 19:30"); const m = s && s.match(/^(\d\d)\.(\d\d) (\d\d):(\d\d)$/); if(!m){ toast("Format noto'g'ri"); return; } const t = new Date(new Date().getFullYear(), +m[2] - 1, +m[1], +m[3], +m[4]); S.at = Math.floor(t / 1e3); }
      else if(v === "19"){ const t = new Date(); t.setHours(19, 0, 0, 0); if(t < Date.now()) t.setDate(t.getDate() + 1); S.at = Math.floor(t / 1e3); }
      else S.at = 0;
      S.when = v; pNew(d, draw);
    });
    b.querySelector("#kpr").onclick = () => { keep(d); const p = b.querySelector("#kpv"); p.hidden = false; p.innerHTML = S.text.replace(/<(?!\/?(b|i|a)\b)[^>]*>/g, "").replace(/\n/g, "<br>") + (S.btn ? '<div style="margin-top:10px;text-align:center;background:#e8edfb;color:#2440d6;border-radius:10px;padding:9px;font-weight:800">' + E(S.btn) + "</div>" : ""); };
    b.querySelector("#ksd").onclick = async () => {
      keep(d); if(!S.text.trim()){ toast("Matn yozing"); return; }
      if(!D.chat && S.tg !== "users"){ toast("Avval «Avto» bo'limida kanal @nomini kiriting"); return; }
      if(!confirm((S.at ? "Rejalashtirilsinmi?" : "Hozir yuborilsinmi?"))) return;
      try{ const r = await call("/api/admin/kn_post", {text: S.text, target: S.tg, code: S.code.trim(), btn: S.btn.trim(), at: S.at}); toast(r.scheduled ? "Rejalashtirildi ✅" : "Yuborildi ✅"); S.tab = "hist"; draw(); }
      catch(e){ toast("Yuborib bo'lmadi: bot kanalda admin bo'lishi kerak"); }
    };
  }
  function pAuto(d, draw){
    const b = d.querySelector(".bd"), a = D.auto || {};
    const row = (k, t, s) => '<div class="row"><div><b>' + t + "</b><small>" + s + '</small></div><button class="tg' + (a[k] ? " on" : "") + '" data-a="' + k + '"></button></div>';
    b.innerHTML = '<label>Kanal @nomi (post yuboriladigan kanal)</label><div style="display:flex;gap:8px"><input id="kch" value="' + E(D.chat) + '" placeholder="@kanal_nomi"><button class="act" id="kcs" style="flex:none;width:96px;height:48px;border:0;border-radius:14px;background:#2440d6;color:#fff;font:800 14px system-ui,sans-serif">Saqlash</button></div>'
      + '<p style="color:#7a84a8;font-size:12.5px">Bot kanalda administrator bo\'lishi shart.</p><label>Avtopost</label>'
      + row("newtest", "Yangi test qo'shilganda", "Test yaratilsa kanalga post chiqadi") + row("papers", "Tushgan savol yuklanganda", "Yangi to'plam qo'shilsa post chiqadi");
    b.querySelector("#kcs").onclick = async () => { try{ await call("/api/admin/kn_set", {chat: b.querySelector("#kch").value}); toast("Saqlandi ✅"); draw(); }catch(e){ toast("Noto'g'ri @nom"); } };
    b.querySelectorAll(".tg").forEach(x => x.onclick = async () => { const on = !x.classList.contains("on"); x.classList.toggle("on", on); try{ await call("/api/admin/kn_set", {auto: {[x.dataset.a]: on}}); }catch(e){ x.classList.toggle("on", !on); toast("Saqlanmadi"); } });
  }
  function pHist(d, draw){
    const b = d.querySelector(".bd"), tn = {channel: "Kanal", users: "Foydalanuvchilar", both: "Kanal + bot"};
    const sc = (D.sched || []).map(x => '<div class="row"><div><b>' + E((x.text || "").replace(/<[^>]+>/g, "").slice(0, 50)) + "</b><small>" + fmt(x.at) + " · " + tn[x.target] + '</small></div><span class="st w">Rejada</span><button data-at="' + x.at + '" style="border:0;background:#fde4e5;color:#b3262b;border-radius:10px;padding:8px 10px;font-weight:800">✕</button></div>').join("");
    const h = (D.hist || []).map(x => '<div class="row"><div><b>' + E(x.title) + "</b><small>" + fmt(x.t) + " · " + tn[x.target] + '</small></div><span class="st">Yuborildi' + (x.target !== "channel" ? " " + x.sent : "") + "</span></div>").join("");
    b.innerHTML = (sc + h) || '<p style="color:#7a84a8;text-align:center;margin-top:30px">Hali post yuborilmagan</p>';
    b.querySelectorAll("[data-at]").forEach(x => x.onclick = async () => { await call("/api/admin/kn_cancel", {at: +x.dataset.at}); draw(); });
  }
  function inject(){
    const g = document.querySelector(".adm .gr"); if(!g || g.querySelector('[data-k="kn"]')) return;
    const f = g.querySelector("button.tl"); if(!f) return;
    const n = f.cloneNode(true); n.dataset.k = "kn";
    const b = n.querySelector("b"), sm = n.querySelector("small"), em = n.querySelector("em");
    if(em) em.remove(); if(b) b.textContent = "Kanal"; if(sm) sm.textContent = "Post · avto · tarix"; g.appendChild(n);
  }
  document.addEventListener("click", e => { const t = e.target.closest && e.target.closest('button.tl[data-k="kn"]'); if(t){ e.stopImmediatePropagation(); e.preventDefault(); if(!document.querySelector(".kn")) open(); } }, true);
  new MutationObserver(inject).observe(document.body, {childList: true, subtree: true}); inject();
})();
        
