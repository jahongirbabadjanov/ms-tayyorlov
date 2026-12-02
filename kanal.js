// Admin: "Kanal" oynasi v2 (kz- prefiks, PDF biriktirish)
(function(){
  const E = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const toast = m => { const d = document.createElement("div"); d.textContent = m; d.style.cssText = "position:fixed;left:50%;bottom:110px;transform:translateX(-50%);background:#0f1a4d;color:#fff;padding:11px 18px;border-radius:99px;font:700 14px system-ui,sans-serif;z-index:99999"; document.body.appendChild(d); setTimeout(() => d.remove(), 2200); };
  const TPL = {
    "🆕 Yangi test": "🆕 <b>Yangi test qo'shildi!</b>\n\n📝 35 yopiq + 10 ochiq savol\n✅ Javob kaliti bor, natija darrov\n\n👇 Hoziroq yeching",
    "📚 Tushgan savol": "🔥 <b>Tushgan savollar yuklandi!</b>\n\n📝 Savollar va yechimlar tayyor\n\n👇 Hoziroq yeching",
    "🏆 Natijalar": "🏆 <b>Natijalar e'lon qilindi!</b>\n\n📊 Ballingizni ilovada ko'ring\n\n👇 Hoziroq tekshiring",
    "🎁 Aksiya": "🎁 <b>Aksiya!</b>\n\nHisobni to'ldirganlarga bonus beriladi.\n\n👇 Batafsil ilovada"
  };
  const C = "display:flex;align-items:center;justify-content:center;";
  document.head.insertAdjacentHTML("beforeend", "<style>"
  + ".kz-w{padding:14px 16px 40px;font-family:system-ui,sans-serif;color:#0f1a4d}"
  + ".kz-t{display:flex;gap:6px;background:#e8edfb;border-radius:99px;padding:4px;margin:12px 16px 0}.kz-t button{flex:1;height:38px;border:0;border-radius:99px;background:transparent;color:#5b6684;font:800 14px system-ui,sans-serif;" + C + "cursor:pointer}.kz-t button.on{background:#fff;color:#2440d6;box-shadow:0 2px 6px rgba(36,64,214,.15)}"
  + ".kz-w label{display:block;margin:14px 2px 6px;font:800 13px system-ui,sans-serif;color:#6b7699}"
  + ".kz-w input,.kz-w textarea{width:100%;box-sizing:border-box;border:1.5px solid #dfe5f6;border-radius:14px;padding:12px;font:600 15px system-ui,sans-serif;color:#0f1a4d;background:#fff;outline:0}.kz-w textarea{min-height:150px;resize:vertical}"
  + ".kz-ch{display:flex;flex-wrap:wrap;gap:8px}.kz-ch button{border:1.5px solid #dfe5f6;background:#fff;color:#0f1a4d;border-radius:99px;padding:9px 14px;font:800 13.5px system-ui,sans-serif;" + C + "cursor:pointer}.kz-ch button.on{background:#2440d6;border-color:#2440d6;color:#fff}"
  + ".kz-fm{display:flex;gap:6px;margin-top:6px}.kz-fm button{width:42px;height:36px;border:1.5px solid #dfe5f6;background:#fff;border-radius:10px;font:900 14px system-ui,sans-serif;" + C + "}"
  + ".kz-pv{margin-top:12px;background:#f3f5fd;border-radius:16px;padding:14px;font-size:14.5px;line-height:1.5}"
  + ".kz-bt{display:flex;gap:10px;margin-top:18px}.kz-bt button{flex:1;height:52px;border:0;border-radius:99px;font:900 15.5px system-ui,sans-serif;" + C + "cursor:pointer}.kz-bt .a{background:#eef1fb;color:#2440d6}.kz-bt .b{background:linear-gradient(#3a58ee,#2440d6);color:#fff;box-shadow:0 8px 18px rgba(36,64,214,.3)}"
  + ".kz-big{width:100%;height:52px;margin-top:14px;border:0;border-radius:99px;background:linear-gradient(#3a58ee,#2440d6);color:#fff;font:900 16px system-ui,sans-serif;" + C + "cursor:pointer;box-shadow:0 8px 18px rgba(36,64,214,.3)}"
  + ".kz-row{display:flex;align-items:center;gap:10px;background:#fff;border:1.5px solid #e3e8f8;border-radius:18px;padding:13px 14px;margin-bottom:10px}.kz-row>div{flex:1;min-width:0}.kz-row b{display:block;font-size:14.5px}.kz-row small{display:block;color:#6b7699;font-size:12.5px;margin-top:2px}"
  + ".kz-st{font:800 11.5px system-ui,sans-serif;background:#dff5e8;color:#1a8a4a;border-radius:99px;padding:4px 10px;white-space:nowrap}.kz-st.w{background:#fff1cc;color:#8a5a00}"
  + ".kz-sw{flex:none;width:50px;height:30px;border:0;border-radius:99px;background:#d5dbee;position:relative;cursor:pointer;padding:0}.kz-sw:after{content:'';position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#fff;transition:.2s}.kz-sw.on{background:#2440d6}.kz-sw.on:after{left:23px}"
  + ".kz-pd{display:flex;align-items:center;gap:12px;background:#f3f5fd;border:1.5px dashed #b9c4ee;border-radius:18px;padding:12px;margin-top:8px}.kz-pd.ok{background:#eefaf3;border:1.5px solid #8fd8ad}"
  + ".kz-pi{flex:none;width:44px;height:52px;border-radius:10px;background:linear-gradient(#ff7a7a,#e03131);color:#fff;font:900 11px system-ui,sans-serif;" + C + "}"
  + ".kz-pd div.m{flex:1;min-width:0}.kz-pd b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kz-pd small{display:block;color:#6b7699;font-size:12.5px;margin-top:2px}"
  + ".kz-pd .x{flex:none;width:34px;height:34px;border:0;border-radius:50%;background:#fde4e5;color:#b3262b;font:900 15px system-ui,sans-serif;" + C + "padding:0}"
  + ".kz-fl{display:flex;align-items:center;gap:10px;width:100%;border:1.5px solid #e3e8f8;background:#fff;border-radius:16px;padding:10px 12px;margin-top:8px;text-align:left;cursor:pointer}.kz-fl div{flex:1;min-width:0}.kz-fl b{display:block;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kz-fl small{display:block;color:#6b7699;font-size:12px}"
  + ".kz-fl em{font-style:normal;font:900 10.5px system-ui,sans-serif;background:#e8edff;color:#2440d6;border-radius:99px;padding:3px 9px;white-space:nowrap}"
  + "</style>");
  let D = null, F = null, S = {tab: "new", tg: "channel", when: "now", at: 0, code: "", btn: "🚀 Ilovada ochish", text: TPL["🆕 Yangi test"], pdf: null, kind: "all", pick: false};
  const fmt = t => new Date(t * 1000).toLocaleString("ru-RU", {day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit"});
  const KIND = [["all", "Hammasi"], ["q", "Savollar"], ["a", "Javoblar"], ["p", "Tushgan savol"], ["none", "PDFsiz"]];
  function open(){
    const d = document.createElement("div"); d.className = "adm2 kn";
    d.innerHTML = '<div class="ah"><button class="ab" type="button">‹</button><div><b>📣 Kanal</b><small>Post · avto · tarix</small></div></div><div class="kz-t"></div><div class="kz-w"></div>';
    document.body.appendChild(d); d.querySelector(".ab").onclick = () => d.remove();
    const draw = async () => {
      d.querySelector(".kz-t").innerHTML = [["new", "Yangi post"], ["auto", "Avto"], ["hist", "Tarix"]].map(x => '<button type="button" data-t="' + x[0] + '" class="' + (S.tab === x[0] ? "on" : "") + '">' + x[1] + "</button>").join("");
      d.querySelectorAll(".kz-t button").forEach(b => b.onclick = () => { keep(d); S.tab = b.dataset.t; draw(); });
      const P = {new: pNew, auto: pAuto, hist: pHist}[S.tab];
      let c = null; try{ c = JSON.parse(localStorage.getItem("kz_D")); }catch(e){}
      if(c){ D = c; P(d, draw); }
      let f; try{ f = await call("/api/admin/kn_get", {}); }catch(e){ if(!c) d.querySelector(".kz-w").innerHTML = "<p>Yuklab bo'lmadi</p>"; return; }
      const same = JSON.stringify(f) === JSON.stringify(c); D = f;
      try{ localStorage.setItem("kz_D", JSON.stringify(f)); }catch(e){}
      if(!same && d.isConnected && d.querySelector(".kz-t .on").dataset.t === S.tab && !(d.querySelector("input:focus,textarea:focus"))) P(d, draw);
    };
    draw();
  }
  function keep(d){ const t = d.querySelector("#kt"); if(t) S.text = t.value; const c = d.querySelector("#kc"), b = d.querySelector("#kb"); if(c) S.code = c.value; if(b) S.btn = b.value; }
  function chips(arr, cur, key){ return '<div class="kz-ch" data-k="' + key + '">' + arr.map(x => '<button type="button" data-v="' + x[0] + '" class="' + (cur === x[0] ? "on" : "") + '">' + x[1] + "</button>").join("") + "</div>"; }
  function pdfBlock(){
    const p = S.pdf;
    if(!p) return '<div class="kz-pd"><div class="kz-pi">PDF</div><div class="m"><b>PDF biriktirilmagan</b><small>Post faqat matn bo\'ladi</small></div></div><button class="kz-big" id="kpa" type="button" style="height:46px;margin-top:10px;background:#eef1fb;color:#2440d6;box-shadow:none">📎 PDF biriktirish</button>';
    return '<div class="kz-pd ok"><div class="kz-pi">PDF</div><div class="m"><b>' + E(p.title) + '</b><small>' + E(p.label) + (p.subject ? " · " + E(p.subject) : "") + (p.code ? " · test " + E(p.code) : "") + '</small></div><button class="x" id="kpx" type="button">✕</button></div>';
  }
  function list(){
    const L = (F || []).filter(x => S.kind === "all" || S.kind === x.k || (S.kind === "p" && x.k === "pa"));
    return L.length ? L.map((x, i) => '<button type="button" class="kz-fl" data-i="' + F.indexOf(x) + '"><div class="kz-pi" style="width:36px;height:42px;font-size:10px">PDF</div><div><b>' + E(x.title) + '</b><small>' + E(x.subject) + (x.code ? " · test " + E(x.code) : "") + '</small></div><em>' + E(x.label) + '</em></button>').join("") : '<p style="color:#7a84a8;text-align:center">PDF topilmadi</p>';
  }
  async function pNew(d, draw){
    const b = d.querySelector(".kz-w");
    if(S.pick){
      if(!F){ b.innerHTML = '<p style="text-align:center">Yuklanmoqda…</p>'; try{ F = (await call("/api/admin/kn_files", {})).files || []; }catch(e){ F = null; b.innerHTML = '<p style="text-align:center;color:#b3262b">Server javob bermadi. kanal.py yangilanganini tekshiring.</p><button class="kz-big" id="kbk" type="button" style="background:#eef1fb;color:#2440d6;box-shadow:none">Orqaga</button>'; b.querySelector("#kbk").onclick = () => { S.pick = false; pNew(d, draw); }; return; } }
      b.innerHTML = '<label>PDF turi</label>' + chips(KIND, S.kind, "kind") + '<div id="kfl">' + (S.kind === "none" ? "" : list()) + '</div><button class="kz-big" id="kbk" type="button" style="background:#eef1fb;color:#2440d6;box-shadow:none">Orqaga</button>';
      b.querySelectorAll("[data-k=kind] button").forEach(x => x.onclick = () => { S.kind = x.dataset.v; if(S.kind === "none"){ S.pdf = null; S.pick = false; } pNew(d, draw); });
      b.querySelectorAll(".kz-fl").forEach(x => x.onclick = () => { S.pdf = F[+x.dataset.i]; if(S.pdf.code && !S.code) S.code = S.pdf.code; S.pick = false; pNew(d, draw); });
      b.querySelector("#kbk").onclick = () => { S.pick = false; pNew(d, draw); };
      return;
    }
    b.innerHTML = "<label>Shablon</label><div class='kz-ch' data-k='tpl'>" + Object.keys(TPL).map(k => '<button type="button" data-v="' + E(k) + '">' + k + "</button>").join("") + "</div>"
      + '<label>Matn</label><textarea id="kt">' + E(S.text) + '</textarea><div class="kz-fm"><button type="button" data-f="b">B</button><button type="button" data-f="i">I</button><button type="button" data-f="a">🔗</button></div>'
      + '<label>PDF</label>' + pdfBlock()
      + '<label>Tugma matni (bo\'sh = tugmasiz)</label><input id="kb" value="' + E(S.btn) + '"><label>Test kodi (ixtiyoriy)</label><input id="kc" inputmode="numeric" value="' + E(S.code) + '" placeholder="masalan 1234">'
      + "<label>Qayerga</label>" + chips([["channel", "Kanal"], ["users", "Bot foydalanuvchilari"], ["both", "Ikkalasi"]], S.tg, "tg")
      + "<label>Qachon</label>" + chips([["now", "Hozir"], ["19", "Bugun 19:00"], ["pick", S.at && S.when === "pick" ? fmt(S.at) : "Tanlash…"]], S.when, "when")
      + '<div class="kz-pv" id="kpv" hidden></div><div class="kz-bt"><button type="button" class="a" id="kpr">👁 Ko\'rish</button><button type="button" class="b" id="ksd">Yuborish</button></div>';
    const pa = b.querySelector("#kpa"); if(pa) pa.onclick = () => { keep(d); S.pick = true; pNew(d, draw); };
    const px = b.querySelector("#kpx"); if(px) px.onclick = () => { keep(d); S.pdf = null; pNew(d, draw); };
    b.querySelectorAll("[data-k=tpl] button").forEach(x => x.onclick = () => { S.text = TPL[x.dataset.v]; keep2(d); pNew(d, draw); });
    const ta = b.querySelector("#kt");
    b.querySelectorAll(".kz-fm button").forEach(x => x.onclick = () => {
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
    b.querySelector("#kpr").onclick = () => { keep(d); const p = b.querySelector("#kpv"); p.hidden = false; p.innerHTML = (S.pdf ? '<div style="margin-bottom:8px;font-weight:800">📎 ' + E(S.pdf.title) + " — " + E(S.pdf.label) + "</div>" : "") + S.text.replace(/<(?!\/?(b|i|a)\b)[^>]*>/g, "").replace(/\n/g, "<br>") + (S.btn ? '<div style="margin-top:10px;text-align:center;background:#e8edfb;color:#2440d6;border-radius:10px;padding:9px;font-weight:800">' + E(S.btn) + "</div>" : ""); };
    b.querySelector("#ksd").onclick = async () => {
      keep(d); if(!S.text.trim()){ toast("Matn yozing"); return; }
      if(!D.chat && S.tg !== "users"){ toast("Avval «Avto» bo'limida kanal @nomini kiriting"); return; }
      if(!confirm(S.at ? "Rejalashtirilsinmi?" : "Hozir yuborilsinmi?")) return;
      try{ const r = await call("/api/admin/kn_post", {text: S.text, target: S.tg, code: S.code.trim(), btn: S.btn.trim(), at: S.at, pdf: S.pdf ? S.pdf.url : ""}); toast(r.scheduled ? "Rejalashtirildi ✅" : "Yuborildi ✅"); S.tab = "hist"; S.pdf = null; draw(); }
      catch(e){ toast("Yuborib bo'lmadi: bot kanalda admin bo'lishi kerak"); }
    };
  }
  function keep2(){}
  function pAuto(d, draw){
    const b = d.querySelector(".kz-w"), a = D.auto || {};
    const row = (k, t, s) => '<div class="kz-row"><div><b>' + t + "</b><small>" + s + '</small></div><button type="button" class="kz-sw' + (a[k] ? " on" : "") + '" data-a="' + k + '"></button></div>';
    b.innerHTML = '<label>Kanal @nomi (post yuboriladigan kanal)</label><input id="kch" value="' + E(D.chat) + '" placeholder="@kanal_nomi">'
      + '<button class="kz-big" id="kcs" type="button">Saqlash</button>'
      + '<p style="color:#7a84a8;font-size:12.5px;text-align:center">Bot kanalda administrator bo\'lishi shart.</p><label>Avtopost</label>'
      + row("newtest", "Yangi test qo'shilganda", "Test yaratilsa kanalga post chiqadi") + row("papers", "Tushgan savol yuklanganda", "Yangi to'plam qo'shilsa post chiqadi");
    b.querySelector("#kcs").onclick = async () => { try{ await call("/api/admin/kn_set", {chat: b.querySelector("#kch").value}); toast("Saqlandi ✅"); draw(); }catch(e){ toast("Noto'g'ri @nom"); } };
    b.querySelectorAll(".kz-sw").forEach(x => x.onclick = async () => { const on = !x.classList.contains("on"); x.classList.toggle("on", on); try{ await call("/api/admin/kn_set", {auto: {[x.dataset.a]: on}}); }catch(e){ x.classList.toggle("on", !on); toast("Saqlanmadi"); } });
  }
  function pHist(d, draw){
    const b = d.querySelector(".kz-w"), tn = {channel: "Kanal", users: "Foydalanuvchilar", both: "Kanal + bot"};
    const sc = (D.sched || []).map(x => '<div class="kz-row"><div><b>' + E((x.text || "").replace(/<[^>]+>/g, "").slice(0, 50)) + "</b><small>" + fmt(x.at) + " · " + tn[x.target] + '</small></div><span class="kz-st w">Rejada</span><button type="button" data-at="' + x.at + '" style="border:0;background:#fde4e5;color:#b3262b;border-radius:10px;padding:8px 10px;font-weight:800">✕</button></div>').join("");
    const h = (D.hist || []).map(x => '<div class="kz-row"><div><b>' + E(x.title) + "</b><small>" + fmt(x.t) + " · " + tn[x.target] + '</small></div><span class="kz-st">Yuborildi' + (x.target !== "channel" ? " " + x.sent : "") + "</span></div>").join("");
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
  document.addEventListener("click", e => { const t = e.target.closest && e.target.closest('button.tl[data-k="kn"]'); if(t){ e.stopImmediatePropagation(); e.preventDefault(); F = null; if(!document.querySelector(".kn")) open(); } }, true);
  new MutationObserver(inject).observe(document.body, {childList: true, subtree: true}); inject();
})();
      
