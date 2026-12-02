// ⚡ Tez kalit kiritish v2: 1) usul tanlash 2) yopishtirish+tekshirish 3) tasdiqlash. Yaratish va Javoblar oynalarida.
(function(){
  const E = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const F = "display:flex;align-items:center;justify-content:center;";
  document.head.insertAdjacentHTML("beforeend", "<style>"
  + ".qkz{position:fixed;inset:0;z-index:90;background:linear-gradient(#f3f6ff,#fbf3ea);overflow:auto;padding:14px 16px 40px;font-family:system-ui,sans-serif;color:#0f1a4d}"
  + ".qkz-h{display:flex;align-items:center;gap:10px;margin-bottom:6px}.qkz-h h2{flex:1;margin:0;font-size:20px}.qkz-x{flex:none;width:40px;height:40px;border:0;border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(15,26,77,.12);font:800 18px system-ui,sans-serif;" + F + "padding:0}"
  + ".qkz-d{display:flex;gap:6px;margin:0 0 14px}.qkz-d i{flex:1;height:5px;border-radius:9px;background:#d9e0f5}.qkz-d i.on{background:linear-gradient(90deg,#7c5cff,#2ee6a6)}"
  + ".qkz-sub{color:#6b7699;font-size:13px;margin:0 0 12px;line-height:1.45}"
  + ".qkz-m{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:#fff;border:1.5px solid #e3e8f8;border-radius:20px;padding:13px 14px;margin-bottom:10px;position:relative;cursor:pointer;box-shadow:0 4px 12px rgba(36,64,214,.06)}"
  + ".qkz-m.rec{border-color:#7c5cff;box-shadow:0 8px 20px rgba(124,92,255,.22)}.qkz-m.off{opacity:.55}"
  + ".qkz-m span.i{flex:none;width:44px;height:44px;border-radius:14px;background:#eef1ff;font-size:22px;" + F + "}.qkz-m.rec span.i{background:linear-gradient(#7c5cff,#5b3fd6)}"
  + ".qkz-m div{flex:1;min-width:0}.qkz-m b{display:block;font-size:15.5px}.qkz-m small{display:block;color:#6b7699;font-size:12.5px;margin-top:2px}"
  + ".qkz-m em{flex:none;font:900 10px system-ui,sans-serif;font-style:normal;background:#2ee6a6;color:#05402c;border-radius:99px;padding:4px 9px}.qkz-m em.s{background:#eef1fb;color:#6b7699}"
  + ".qkz textarea{width:100%;box-sizing:border-box;min-height:120px;border:1.5px solid #d9e0f5;border-radius:16px;padding:12px;font:600 14px ui-monospace,monospace;background:#fff;color:#0f1a4d;outline:0}"
  + ".qkz input.qkz-i{width:100%;box-sizing:border-box;border:1.5px solid #d9e0f5;border-radius:14px;padding:13px;font:800 16px system-ui,sans-serif;background:#fff;color:#0f1a4d;outline:0}"
  + ".qkz-c{display:flex;flex-wrap:wrap;gap:7px;margin:12px 0}.qkz-c span{border-radius:99px;padding:7px 12px;font:800 13px system-ui,sans-serif;background:#dff5e8;color:#1a8a4a}.qkz-c .y{background:#fff1cc;color:#8a5a00}.qkz-c .r{background:#fde4e5;color:#b3262b}.qkz-c .b{background:#e8edff;color:#2440d6}"
  + ".qkz-g{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:6px 0 14px}.qkz-g button{height:54px;border:1.5px solid #dfe5f6;border-radius:14px;background:#fff;font:900 17px system-ui,sans-serif;color:#0f1a4d;padding:0;position:relative;" + F + "}"
  + ".qkz-g button small{position:absolute;top:3px;left:6px;font:700 9.5px system-ui,sans-serif;color:#8a94b8}.qkz-g .y{background:#fff6dc;border-color:#f0c64d}.qkz-g .r{background:#fde4e5;border-color:#f19a9d;color:#b3262b}.qkz-g .ch{border-color:#7c5cff;background:#f1edff}"
  + ".qkz-b{width:100%;height:52px;border:0;border-radius:99px;margin-top:10px;font:900 16px system-ui,sans-serif;" + F + "cursor:pointer;padding:0}.qkz-p{background:linear-gradient(#7c5cff,#5b3fd6);color:#fff;box-shadow:0 8px 18px rgba(91,63,214,.35)}.qkz-s{background:#fff;color:#2440d6;border:1.5px solid #dfe5f6}"
  + ".qkz-o{display:flex;align-items:center;gap:10px;margin-bottom:8px}.qkz-o b{flex:none;width:34px;text-align:center}.qkz-o input{flex:1;min-width:0;border:1.5px solid #d9e0f5;border-radius:12px;padding:10px;font:700 15px system-ui,sans-serif;background:#fff}.qkz-o input.y{background:#fff6dc;border-color:#f0c64d}"
  + "</style>");
  const opts = i => i >= 32 ? "abcdef" : "abcd";
  function parse(text, nOpen){
    const t = text.replace(/[–—]/g, "-");
    const C = Array(35).fill(null), W = new Set(); let f = "raqam-harf";
    const re = /(?:^|[^\d])(\d{1,2})\s*[-.):=]*\s*([A-Fa-f])(?![A-Za-z])/g; let m, cnt = 0;
    const closedPart = t.split(/\n(?=\s*3[6-9]\s*[-.):]|\s*4\d\s*[-.):])/)[0];
    while((m = re.exec(closedPart))){ const n = +m[1]; if(n >= 1 && n <= 35){ const l = m[2].toLowerCase(); if(C[n - 1] && C[n - 1] !== l) W.add(n - 1); else C[n - 1] = l; cnt++; } }
    if(cnt < 20){ const L = closedPart.toLowerCase().replace(/[^a-f]/g, ""); f = "ketma-ket harflar"; for(let i = 0; i < 35 && i < L.length; i++) C[i] = L[i]; }
    C.forEach((l, i) => { if(l && !opts(i).includes(l)) W.add(i); });
    const O = Array.from({length: nOpen}, () => null);
    const ore = /(?:^|\s)(3[6-9]|4\d)\s*[-.):=]\s*([^\n]*?)(?=\s+(?:3[6-9]|4\d)\s*[-.):=]|\n|$)/g;
    while((m = ore.exec(t))){ const i = +m[1] - 36; if(i >= 0 && i < nOpen){ const v = m[2].trim(); if(v) O[i] = v.split(/\s*;\s*/); } }
    return {C, W, O, f};
  }
  // ---- adapterlar: joriy oynadagi kalit maydonlari ----
  function adapter(){
    const CREATE = () => {
    const q = document.getElementById("quick");
      if(q && typeof openAns !== "undefined") return {
        n: () => openAns.length, getC: () => closed.map(x => x || null), getO: () => openAns.map(a => a.slice()),
        set(C, O){ C.forEach((l, i) => { closed[i] = l; }); O.forEach((a, i) => { openAns[i] = a; }); renderClosed(); renderOpen(); }
      };
      return null;
    };
    const top = [...document.querySelectorAll(".adm2")].pop(); 
    const ci = top && top.querySelector("#kc, #tc"), oc = top && top.querySelector("#ko, #to"); if(!ci || !oc) return CREATE();
    const ev = (el, v) => { el.value = v; el.dispatchEvent(new Event("input", {bubbles: true})); };
    return {
      n: () => oc.querySelectorAll(".pkq").length || 10,
      getC: () => [...ci.value.toLowerCase().replace(/[^a-f]/g, "")].concat(Array(35).fill(null)).slice(0, 35),
      getO: () => [...oc.querySelectorAll(".pkq")].map((_, i) => [...oc.querySelectorAll('input[data-q="' + i + '"]')].map(x => x.value).filter(Boolean)),
      set(C, O){
        ev(ci, C.map(x => x || "").join("").toUpperCase());
        O.forEach((a, i) => {
          while(oc.querySelectorAll('input[data-q="' + i + '"]').length < a.length){ const b = oc.querySelector('[data-q="' + i + '"][data-d="1"]'); if(!b) break; const n0 = oc.querySelectorAll('input[data-q="' + i + '"]').length; b.click(); if(oc.querySelectorAll('input[data-q="' + i + '"]').length === n0) break; }
          a.forEach((v, j) => { const x = oc.querySelector('input[data-q="' + i + '"][data-p="' + j + '"]'); if(x) ev(x, v); });
        });
      }
    };
  }
  async function readPdf(f){
    if(!window.pdfjsLib){ await new Promise((ok, no) => { const s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"; }
    const pdf = await window.pdfjsLib.getDocument({data: await f.arrayBuffer()}).promise; let out = "";
    for(let p = 1; p <= Math.min(pdf.numPages, 8); p++){ const c = await (await pdf.getPage(p)).getTextContent(); out += c.items.map(x => x.str).join(" ") + "\n"; }
    if(out.trim().length < 20) throw new Error("matn yo'q");
    return {raw: out, pages: pdf.numPages};
  }
  // PDF matnidan «N-savol … Javob: X» qatorlarini yig'ib, qisqa kalit matniga aylantiradi
  function fromPdf(raw){
    const t = raw.replace(/[–—]/g, "-"), ms = [...t.matchAll(/(\d{1,2})\s*-\s*savol/gi)], C = {}, O = {};
    ms.forEach((m, i) => {
      const n = +m[1], seg = t.slice(m.index + m[0].length, i + 1 < ms.length ? ms[i + 1].index : t.length), j = seg.match(/Javob\s*:?\s*([^\n]*)/i);
      if(!j || n < 1 || n > 45) return;
      const v = j[1].trim();
      if(n <= 35){ const l = v.match(/^\(?([A-Fa-f])\b/); if(l) C[n] = l[1].toUpperCase(); }
      else { const o = v.slice(0, 30).replace(/\s{2,}.*/, "").trim(); if(o) O[n] = o; }
    });
    if(Object.keys(C).length >= 20) return {mode: "javob", text: Object.keys(C).map(k => k + "-" + C[k]).join(" ") + "\n" + Object.keys(O).map(k => k + ") " + O[k]).join("\n")};
    if(parse(t, 10).C.filter(Boolean).length >= 20) return {mode: "jadval", text: t};
    return {mode: "yo'q", text: ""};
  }
  function open(){
    const A = adapter(); if(!A) return;
    const d = document.createElement("div"); d.className = "qkz"; document.body.appendChild(d);
    const old = {C: A.getC(), O: A.getO()};
    let note = "", R = {C: Array(35).fill(null), W: new Set(), O: Array.from({length: A.n()}, () => null), f: ""}, text = "";
    const dots = n => '<div class="qkz-d">' + [1, 2, 3].map(i => '<i class="' + (i <= n ? "on" : "") + '"></i>').join("") + "</div>";
    const head = (t, n) => '<div class="qkz-h"><h2>' + t + '</h2><button class="qkz-x" type="button" id="qx">✕</button></div>' + dots(n);
    const $ = id => d.querySelector("#" + id);
    const done = () => d.remove();
    function s1(){
      d.innerHTML = head("⚡ Tez kalit kiritish", 1) + '<p class="qkz-sub">Kalitni qaysi usulda kiritasiz?</p>'
        + '<button class="qkz-m rec" type="button" data-m="pdf"><span class="i">📄</span><div><b>PDFdan o\'qilsin</b><small>Javoblar PDF yuklang, o\'zi o\'qiydi</small></div><em>TAVSIYA</em></button>'
        + '<button class="qkz-m" type="button" data-m="txt"><span class="i">📋</span><div><b>Matnni yopishtirish</b><small>1-A 2-C 3-B yoki abcd… ko\'rinishida</small></div></button>'
        + '<button class="qkz-m" type="button" data-m="bot"><span class="i">🤖</span><div><b>Botga yuborish</b><small>Kalitni bot chatiga yozasiz yoki PDF tashlaysiz</small></div></button>'
        + '<button class="qkz-m" type="button" data-m="cp"><span class="i">📑</span><div><b>Boshqa testdan nusxa</b><small>Test kodini yozing, kalit ko\'chiriladi</small></div></button>'
        + '<button class="qkz-m" type="button" data-m="man"><span class="i">✍️</span><div><b>Qo\'lda kiritish</b><small>Katakchalarga o\'zingiz yozasiz</small></div></button>'
        + '<input id="qpf" type="file" accept="application/pdf" hidden>';
      $("qx").onclick = done;
      $("qpf").onchange = async e => { const f = e.target.files[0]; if(!f) return; const b = d.querySelector('[data-m="pdf"] small'); b.textContent = "O'qilmoqda…"; try{ const r = await readPdf(f), p = fromPdf(r.raw); text = p.text; note = p.mode === "yo'q" ? "⚠️ Bu PDFda javoblar topilmadi (savollar PDF bo'lishi mumkin). Javoblar PDF yuklang yoki matn yopishtiring." : "📄 " + f.name + " · " + r.pages + " bet · " + (p.mode === "javob" ? "«Javob:» qatorlari bo'yicha o'qildi" : "javoblar jadvali topildi"); s2(); }catch(x){ b.textContent = "Matn topilmadi (rasm bo'lishi mumkin). Matnni yopishtiring."; } };
      d.querySelectorAll(".qkz-m").forEach(b => b.onclick = () => {
        const m = b.dataset.m;
        if(m === "pdf") $("qpf").click(); else if(m === "txt"){ text = ""; note = ""; s2(); } else if(m === "cp") sc(); else if(m === "man") done();
        else if(m === "bot") sbot();
      });
    }
    function sbot(){
      d.innerHTML = head("🤖 Botga yuborish", 1) + '<p class="qkz-sub">@MSTayyorlovBot chatiga kalitni yuboring: matn (1-A 2-C … yoki abcd…) yoki javoblar PDF.</p><div class="qkz-c"><span class="b" id="qbs">⏳ Kutilmoqda…</span></div><button class="qkz-b qkz-p" id="qbo" type="button">Botni ochish</button><button class="qkz-b qkz-s" id="qbb" type="button">Orqaga</button>';
      let live = true, tm = null;
      const stop = () => { live = false; clearTimeout(tm); };
      $("qx").onclick = () => { stop(); done(); }; $("qbb").onclick = () => { stop(); s1(); };
      $("qbo").onclick = () => { const u = "https://t.me/MSTayyorlovBot", t = window.Telegram && Telegram.WebApp; t && t.openTelegramLink ? t.openTelegramLink(u) : window.open(u, "_blank"); };
      const poll = async () => {
        if(!live) return;
        try{ const r = await call("/api/admin/qk_poll", {}); if(r.state === "got"){ stop(); text = r.text; s2(); return; } if(r.state === "off"){ $("qbs").textContent = "⚠️ Muddat tugadi, orqaga qayting"; return; } }catch(e){}
        tm = setTimeout(poll, 2000);
      };
      call("/api/admin/qk_arm", {}).then(poll).catch(() => { $("qbs").textContent = "⚠️ Server javob bermadi"; });
    }
    function sc(){
      d.innerHTML = head("📑 Nusxa olish", 1) + '<p class="qkz-sub">Kalit ko\'chiriladigan test kodi:</p><input class="qkz-i" id="qcc" inputmode="numeric" placeholder="Masalan: 1234"><div id="qce" class="qkz-sub" style="color:#b3262b"></div><button class="qkz-b qkz-p" id="qcg" type="button">Ko\'chirish</button><button class="qkz-b qkz-s" id="qcb" type="button">Orqaga</button>';
      $("qx").onclick = done; $("qcb").onclick = s1;
      $("qcg").onclick = async () => {
        try{ const k = await call("/api/admin/test_get", {code: $("qcc").value.trim()});
          text = String(k.closed || "").toUpperCase().split("").map((l, i) => (i + 1) + "-" + l).join(" ") + "\n" + (k.open || []).map((v, i) => (36 + i) + ") " + v).join("\n"); s2();
        }catch(e){ $("qce").textContent = "Test topilmadi"; }
      };
    }
    function s2(){
      d.innerHTML = head("📋 Kalitni yopishtiring", 2) + (note ? '<div class="qkz-c"><span class="' + (note[0] === "⚠" ? "y" : "b") + '" style="white-space:normal;line-height:1.4">' + E(note) + "</span></div>" : "") + '<textarea id="qt" placeholder="1-A 2-C 3-B ... yoki 1a2c3b... yoki abcdabcd...\n36) 2;3  37) 1.5"></textarea><div id="qr"></div>'
        + '<button class="qkz-b qkz-p" id="qn" type="button">Tekshirishga o\'tish</button><button class="qkz-b qkz-s" id="qb" type="button">Orqaga</button>';
      $("qt").value = text; $("qx").onclick = done; $("qb").onclick = () => { note = ""; s1(); };
      const upd = () => { text = $("qt").value; R = parse(text, A.n()); drawChk(); };
      function drawChk(){
        const ok = R.C.filter((l, i) => l && !R.W.has(i)).length, miss = 35 - R.C.filter(Boolean).length;
        $("qr").innerHTML = text.trim() ? '<div class="qkz-c"><span>✅ ' + ok + ' ta aniq</span><span class="y">⚠️ ' + R.W.size + ' ta shubhali</span><span class="r">❌ ' + miss + ' ta yo\'q</span></div><p class="qkz-sub">Format: «' + R.f + '»</p>'
          + '<div class="qkz-g">' + R.C.map((l, i) => '<button type="button" class="' + (!l ? "r" : R.W.has(i) ? "y" : "") + '"><small>' + (i + 1) + "</small>" + (l ? l.toUpperCase() + (R.W.has(i) ? "?" : "") : "—") + "</button>").join("") + "</div>" : "";
      }
      $("qt").oninput = upd; upd();
      $("qn").onclick = () => { if(!text.trim()){ return; } if(R.C.some(l => !l)){ alert("Yo'q javoblar bor (qizil kataklar). Matnni to'ldiring."); return; } s3(); };
    }
    function s3(){
      const chg = R.C.filter((l, i) => l !== old.C[i]).length, oOk = R.O.filter(Boolean).length;
      d.innerHTML = head("✅ Tekshirib saqlang", 3) + '<div class="qkz-c"><span>35/35 yopiq</span><span class="' + (oOk === R.O.length ? "" : "y") + '">' + oOk + "/" + R.O.length + ' ochiq</span><span class="b">' + chg + ' ta o\'zgardi</span></div>'
        + '<p class="qkz-sub">Katakni bossangiz harf almashadi.</p><div class="qkz-g">' + R.C.map((l, i) => '<button type="button" data-i="' + i + '" class="' + (l !== old.C[i] ? "ch" : "") + '"><small>' + (i + 1) + "</small>" + l.toUpperCase() + "</button>").join("") + "</div>"
        + '<b style="display:block;margin:6px 0 8px">Ochiq savollar</b>' + R.O.map((v, i) => '<div class="qkz-o"><b>' + (36 + i) + '</b><input data-o="' + i + '" value="' + E(v ? v.join(";") : "") + '" placeholder="topilmadi" class="' + (v ? "" : "y") + '"></div>').join("")
        + '<button class="qkz-b qkz-p" id="qs" type="button">💾 Saqlash</button><button class="qkz-b qkz-s" id="qb" type="button">Orqaga</button>';
      $("qx").onclick = done; $("qb").onclick = s2;
      d.querySelectorAll(".qkz-g button").forEach(b => b.onclick = () => { const i = +b.dataset.i, o = opts(i), n = o[(o.indexOf(R.C[i]) + 1) % o.length]; R.C[i] = n; b.lastChild.textContent = n.toUpperCase(); b.classList.toggle("ch", n !== old.C[i]); });
      $("qs").onclick = () => {
        const O = [...d.querySelectorAll("[data-o]")].map(x => x.value.split(";").map(s => s.trim()).filter(Boolean));
        if(O.some(a => !a.length)){ alert("Barcha ochiq javoblarni kiriting."); return; }
        A.set(R.C, O); done();
      };
    }
    s1();
  }
  function inject(){
    const mk = id => { const b = document.createElement("button"); if(id) b.id = id; b.className = "qkgo2"; b.type = "button"; b.textContent = "⚡ Tez kalit kiritish"; b.style.cssText = "width:100%;height:50px;border:0;border-radius:99px;background:linear-gradient(#7c5cff,#5b3fd6);color:#fff;font:900 15.5px system-ui,sans-serif;display:flex;align-items:center;justify-content:center;margin:0 0 12px;box-shadow:0 8px 18px rgba(91,63,214,.3);padding:0"; b.onclick = open; return b; };
    const q = document.getElementById("quick");
    if(q && q.offsetParent !== null){ if(!document.getElementById("qkgo")) (document.getElementById("qtext") || q).before(mk("qkgo")); return; }
    const top = [...document.querySelectorAll(".adm2")].pop(); if(!top) return;
    const ci = top.querySelector("#kc, #tc"); if(!ci || !top.querySelector("#ko, #to") || top.querySelector(".qkgo2")) return;
    const pv = ci.previousElementSibling; (pv && pv.tagName === "LABEL" ? pv : ci).before(mk());
  }
  new MutationObserver(inject).observe(document.body, {childList: true, subtree: true}); inject();
})();
        
