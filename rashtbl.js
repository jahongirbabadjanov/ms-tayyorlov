// Admin: "Savol qiyinligi (Rash)" oynasi
(function(){
  const CSS = ".rq .pc small{display:block;color:var(--muted);font-size:12.5px;margin-top:3px}.rq .pc b{display:block}.rq .tb{width:100%;border-collapse:collapse;font-size:13.5px}.rq .tb th{font-size:11.5px;color:var(--muted);text-align:left;padding:6px 4px}.rq .tb td{padding:7px 4px;border-top:1px solid var(--line);vertical-align:middle}.rq .bar{height:8px;border-radius:99px;background:#e8edfb;overflow:hidden;min-width:70px}.rq .bar i{display:block;height:100%;border-radius:99px}.rq .lv{display:inline-block;padding:2px 8px;border-radius:99px;font-size:11px;font-weight:800}.rq .fl{color:#b3262b;font-weight:900}.rq .tabs{display:flex;gap:8px;margin:10px 0}.rq .tabs button{flex:1;height:40px;border:0;border-radius:12px;background:#e8edfb;color:#2440d6;font:800 14px system-ui,sans-serif}.rq .tabs button.on{background:#2440d6;color:#fff}.rq .ti{display:flex;gap:8px}.rq .ti input{flex:1;min-width:0;box-sizing:border-box;height:46px;border:1px solid var(--line);border-radius:14px;padding:0 12px;font:600 15px system-ui,sans-serif}.rq .ti button{flex:none;box-sizing:border-box;height:46px;padding:0 16px;border:0;border-radius:14px;background:#2440d6;color:#fff;font:800 14px system-ui,sans-serif}.rq .rc{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.rq .rc button{border:0;border-radius:99px;background:#fff;border:1px solid var(--line);padding:6px 11px;font:700 12.5px system-ui,sans-serif;color:var(--text)}";
  const LV = {"Juda oson":["#dff5e8","#1a8a4a","#1f9d55"],"Oson":["#e6f5d8","#4a8a1a","#6bb52a"],"O'rtacha":["#fff1cc","#8a5a00","#e0a800"],"Qiyin":["#ffe3cf","#a8480a","#ee7a1f"],"Juda qiyin":["#fde4e5","#b3262b","#d93a3f"]};
  const E = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  let st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
  function open(){
    const d = document.createElement("div"); d.className = "adm2 rq";
    d.innerHTML = '<div class="ah"><button class="ab" type="button">‹</button><div><b>Savol qiyinligi</b><small>Rash jadvali</small></div></div>'
      + '<div class="pc"><div class="ti"><input id="rqc" placeholder="Test kodi"><button id="rqg" type="button">Ochish</button></div><div class="rc" id="rqr"></div></div><div id="rqb"></div>';
    document.body.appendChild(d);
    d.querySelector(".ab").onclick = () => d.remove();
    const go = async code => {
      const b = d.querySelector("#rqb"); b.innerHTML = '<div class="pc">Yuklanmoqda…</div>';
      try{ draw(b, await call("/api/admin/rq_items", {code})); }
      catch(e){ b.innerHTML = '<div class="pc">Xatolik: test topilmadi</div>'; }
    };
    d.querySelector("#rqg").onclick = () => { const c = d.querySelector("#rqc").value.trim(); if(c) go(c); };
    call("/api/admin/rq_list", {}).then(r => {
      d.querySelector("#rqr").innerHTML = (r.tests || []).slice(0, 12).map(t => '<button type="button" data-c="' + E(t.code) + '">' + E(t.title || t.code) + '</button>').join("");
      d.querySelectorAll("#rqr button").forEach(x => x.onclick = () => { d.querySelector("#rqc").value = x.dataset.c; go(x.dataset.c); });
    }).catch(() => {});
    return d;
  }
  function draw(b, r){
    if(!r.n){ b.innerHTML = '<div class="pc"><b>' + E(r.title) + '</b><small>Hali ishlaganlar yo\'q</small></div>'; return; }
    const head = '<div class="pc"><b>' + E(r.title) + '</b><small>' + r.n + ' ishtirokchi · o\'rtacha to\'g\'ri: ' + r.mean + ' / ' + r.m + '</small>'
      + (r.ready ? '' : '<small style="color:#8a5a00">Rash uchun kamida ' + r.min_n + ' kishi kerak</small>')
      + '</div><div class="tabs"><button class="on" data-t="i" type="button">Savollar</button><button data-t="b" type="button">Ball jadvali</button></div><div id="rqt"></div>';
    b.innerHTML = head;
    const items = () => '<div class="pc"><table class="tb"><tr><th>№</th><th>To\'g\'ri</th><th></th><th>Rash</th><th>Daraja</th></tr>' + r.items.map(x => {
      const c = LV[x.lvl] || LV["O'rtacha"];
      return '<tr><td><b>' + E(x.q) + '</b>' + (x.flag ? ' <span class="fl" title="Kalit shubhali">!</span>' : '') + '</td><td>' + x.pct + '%</td><td><div class="bar"><i style="width:' + x.pct + '%;background:' + c[2] + '"></i></div></td><td>' + (x.b == null ? '—' : x.b) + '</td><td><span class="lv" style="background:' + c[0] + ';color:' + c[1] + '">' + E(x.lvl) + '</span></td></tr>';
    }).join("") + '</table><small style="color:var(--muted)">! — kuchli ishtirokchilar xato, kuchsizlar to\'g\'ri topgan: kalitni tekshiring</small></div>';
    const bal = () => r.table.length ? '<div class="pc"><table class="tb"><tr><th>To\'g\'ri</th><th>Ball</th><th>Daraja</th></tr>' + r.table.map(x => '<tr><td>' + x[0] + '</td><td><b>' + x[1] + '</b></td><td>' + E(x[2] || "—") + '</td></tr>').join("") + '</table></div>' : '<div class="pc">Rash hali hisoblanmagan</div>';
    const t = b.querySelector("#rqt"); t.innerHTML = items();
    b.querySelectorAll(".tabs button").forEach(x => x.onclick = () => {
      b.querySelectorAll(".tabs button").forEach(y => y.classList.toggle("on", y === x));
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
