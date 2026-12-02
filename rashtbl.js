// Admin: "Savol qiyinligi" oynasi (v2: o'z CSS prefiksi rz-)
(function(){
  const CSS = ".rz-w{padding:14px 16px 40px;font-family:system-ui,sans-serif;color:#0f1a4d}"
  + ".rz-c{background:#fff;border:1.5px solid #e3e8f8;border-radius:20px;padding:14px;margin-bottom:12px}"
  + ".rz-c b{display:block;font-size:15.5px}.rz-c small{display:block;color:#6b7699;font-size:12.5px;margin-top:3px}"
  + ".rz-s{display:flex;align-items:center;gap:8px;background:#f3f5fd;border:1.5px solid #dfe5f6;border-radius:99px;padding:5px 5px 5px 16px}"
  + ".rz-s input{flex:1;min-width:0;border:0;background:transparent;outline:0;font:800 16px system-ui,sans-serif;color:#0f1a4d;height:40px}"
  + ".rz-s button{flex:none;width:46px;height:46px;border:0;border-radius:50%;background:linear-gradient(#3a58ee,#2440d6);color:#fff;font:900 20px system-ui,sans-serif;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 14px rgba(36,64,214,.35);cursor:pointer;padding:0}"
  + ".rz-h{margin:14px 2px 8px;font:800 12.5px system-ui,sans-serif;color:#6b7699}"
  + ".rz-r{display:flex;flex-wrap:wrap;gap:8px}"
  + ".rz-r button{display:flex;align-items:center;gap:7px;border:1.5px solid #dfe5f6;background:#fff;border-radius:99px;padding:7px 12px 7px 8px;font:800 13px system-ui,sans-serif;color:#0f1a4d;cursor:pointer;max-width:100%}"
  + ".rz-r button i{font-style:normal;font-size:10.5px;font-weight:900;border-radius:99px;padding:3px 8px;background:#e8edff;color:#2440d6}"
  + ".rz-r button span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:150px}"
  + ".rz-t{display:flex;gap:6px;background:#eef1fb;border-radius:99px;padding:4px;margin:0 0 12px}"
  + ".rz-t button{flex:1;height:38px;border:0;border-radius:99px;background:transparent;font:800 14px system-ui,sans-serif;color:#6b7699;display:flex;align-items:center;justify-content:center;cursor:pointer}"
  + ".rz-t button.on{background:#fff;color:#2440d6;box-shadow:0 2px 8px rgba(36,64,214,.18)}"
  + ".rz-tb{width:100%;border-collapse:collapse;font-size:13.5px}.rz-tb th{font-size:11.5px;color:#6b7699;text-align:left;padding:6px 4px}"
  + ".rz-tb td{padding:7px 4px;border-top:1px solid #edf0fa;vertical-align:middle}"
  + ".rz-bar{height:8px;border-radius:99px;background:#e8edfb;overflow:hidden;min-width:60px}.rz-bar i{display:block;height:100%;border-radius:99px}"
  + ".rz-lv{display:inline-block;padding:2px 8px;border-radius:99px;font-size:11px;font-weight:800;white-space:nowrap}"
  + ".rz-fl{color:#b3262b;font-weight:900}"
  + ".rz-sb{width:100%;height:50px;margin-top:10px;border:0;border-radius:99px;background:linear-gradient(#3a58ee,#2440d6);color:#fff;font:900 15px system-ui,sans-serif;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;box-shadow:0 8px 18px rgba(36,64,214,.28)}.rz-sb.o{background:#eef1fb;color:#2440d6;box-shadow:none}";
  const LV = {"Juda oson":["#dff5e8","#1a8a4a","#1f9d55"],"Oson":["#e6f5d8","#4a8a1a","#6bb52a"],"O'rtacha":["#fff1cc","#8a5a00","#e0a800"],"Qiyin":["#ffe3cf","#a8480a","#ee7a1f"],"Juda qiyin":["#fde4e5","#b3262b","#d93a3f"]};
  const E = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
  function open(){
    const d = document.createElement("div"); d.className = "adm2 rq";
    d.innerHTML = '<div class="ah"><button class="ab" type="button">‹</button><div><b>Savol qiyinligi</b><small>Rash jadvali</small></div></div>'
      + '<div class="rz-w"><div class="rz-c"><div class="rz-s"><input id="rqc" placeholder="Test kodini yozing" inputmode="numeric" autocomplete="off"><button id="rqg" type="button" aria-label="Ochish">➜</button></div>'
      + '<div class="rz-h">So\'nggi testlar</div><div class="rz-r" id="rqr"></div></div><div id="rqb"></div></div>';
    document.body.appendChild(d);
    d.querySelector(".ab").onclick = () => d.remove();
    let cur = "";
    const go = async code => {
      cur = code;
      const b = d.querySelector("#rqb"); b.innerHTML = '<div class="rz-c">Yuklanmoqda…</div>';
      try{ draw(b, await call("/api/admin/rq_items", {code})); sendBtns(b, code); }
      catch(e){ b.innerHTML = '<div class="rz-c">Test topilmadi</div>'; }
    };
    const inp = d.querySelector("#rqc");
    const run = () => { const c = inp.value.trim(); if(c) go(c); };
    d.querySelector("#rqg").onclick = run;
    inp.onkeydown = e => { if(e.key === "Enter") run(); };
    call("/api/admin/rq_list", {}).then(r => {
      d.querySelector("#rqr").innerHTML = (r.tests || []).slice(0, 12).map(t => '<button type="button" data-c="' + E(t.code) + '"><i>' + E(({"Matematika":"Mat","Fizika":"Fiz","Kimyo":"Kimyo","Biologiya":"Bio","Tarix":"Tarix","Geografiya":"Geo","Ona tili va adabiyot":"Ona tili"})[t.subject] || "Test") + '</i><span>' + E(t.title || t.code) + '</span></button>').join("");
      d.querySelectorAll("#rqr button").forEach(x => x.onclick = () => { inp.value = x.dataset.c; go(x.dataset.c); });
    }).catch(() => {});
  }
  function sendBtns(b, code){
    if(!b.querySelector("#rqt")) return;
    b.insertAdjacentHTML("beforeend", '<button type="button" class="rz-sb" data-m="text">🤖 Jadvalni botga yuborish</button><button type="button" class="rz-sb o" data-m="pdf">📄 PDF qilib yuborish</button>');
    b.querySelectorAll(".rz-sb").forEach(x => x.onclick = async () => {
      const t = x.textContent; x.disabled = true; x.textContent = "Yuborilmoqda…";
      try{ await call("/api/admin/rq_send", {code, mode: x.dataset.m}); x.textContent = "✅ Botga yuborildi"; }
      catch(e){ x.textContent = "Yuborib bo'lmadi"; }
      setTimeout(() => { x.textContent = t; x.disabled = false; }, 2500);
    });
  }
  function draw(b, r){
    if(!r.n){ b.innerHTML = '<div class="rz-c"><b>' + E(r.title) + '</b><small>Hali ishlaganlar yo\'q</small></div>'; return; }
    b.innerHTML = '<div class="rz-c"><b>' + E(r.title) + '</b><small>' + r.n + ' ishtirokchi · o\'rtacha to\'g\'ri: ' + r.mean + ' / ' + r.m + '</small>'
      + (r.ready ? '' : '<small style="color:#8a5a00">Rash uchun kamida ' + r.min_n + ' kishi kerak</small>')
      + '</div><div class="rz-t"><button class="on" data-t="i" type="button">Savollar</button><button data-t="b" type="button">Ball jadvali</button></div><div id="rqt"></div>';
    const items = () => '<div class="rz-c"><table class="rz-tb"><tr><th>№</th><th>To\'g\'ri</th><th></th><th>Rash</th><th>Daraja</th></tr>' + r.items.map(x => {
      const c = LV[x.lvl] || LV["O'rtacha"];
      return '<tr><td><b style="display:inline">' + E(x.q) + '</b>' + (x.flag ? ' <span class="rz-fl">!</span>' : '') + '</td><td>' + x.pct + '%</td><td><div class="rz-bar"><i style="width:' + x.pct + '%;background:' + c[2] + '"></i></div></td><td>' + (x.b == null ? '—' : x.b) + '</td><td><span class="rz-lv" style="background:' + c[0] + ';color:' + c[1] + '">' + E(x.lvl) + '</span></td></tr>';
    }).join("") + '</table><small>! — kuchli ishtirokchilar xato, kuchsizlar to\'g\'ri topgan: kalitni tekshiring</small></div>';
    const bal = () => r.table.length ? '<div class="rz-c"><table class="rz-tb"><tr><th>To\'g\'ri</th><th>Ball</th><th>Daraja</th></tr>' + r.table.map(x => '<tr><td>' + x[0] + '</td><td><b style="display:inline">' + x[1] + '</b></td><td>' + E(x[2] || "—") + '</td></tr>').join("") + '</table></div>' : '<div class="rz-c">Rash hali hisoblanmagan</div>';
    const t = b.querySelector("#rqt"); t.innerHTML = items();
    b.querySelectorAll(".rz-t button").forEach(x => x.onclick = () => {
      b.querySelectorAll(".rz-t button").forEach(y => y.classList.toggle("on", y === x));
      t.innerHTML = x.dataset.t === "i" ? items() : bal();
    });
  }
  function inject(){
    const g = document.querySelector(".adm .gr");
    if(!g || g.querySelector('[data-k="rq"]')) return;
    const f = g.querySelector("button.tl"); if(!f) return;
    const n = f.cloneNode(true); n.dataset.k = "rq";
    const b = n.querySelector("b"), sm = n.querySelector("small"), em = n.querySelector("em");
    if(em) em.remove(); if(b) b.textContent = "Savol qiyinligi"; if(sm) sm.textContent = "Rash jadvali";
    g.appendChild(n);
  }
  document.addEventListener("click", e => {
    const t = e.target.closest && e.target.closest('button.tl[data-k="rq"]');
    if(t){ e.stopImmediatePropagation(); e.preventDefault(); if(!document.querySelector(".rq")) open(); }
  }, true);
  new MutationObserver(inject).observe(document.body, {childList:true, subtree:true});
  inject();
})();
