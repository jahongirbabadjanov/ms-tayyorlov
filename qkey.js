// Test yaratishda "Tez kalit kiritish": yopishtirish yoki PDFdan o'qish + avto-tekshiruv
(function(){
  const E = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  document.head.insertAdjacentHTML("beforeend", "<style>.qk{position:fixed;inset:0;z-index:80;background:linear-gradient(#f3f6ff,#fbf3ea);overflow:auto;padding:14px 16px 40px;font-family:system-ui,sans-serif}.qk h2{margin:0 0 4px;font-size:21px}.qk .sub{color:#6b7699;font-size:13px;margin:0 0 12px}.qk textarea{width:100%;box-sizing:border-box;min-height:130px;border:1px solid #d9e0f5;border-radius:16px;padding:12px;font:600 14px ui-monospace,monospace;background:#fff}.qk .bt{display:block;width:100%;height:50px;border:0;border-radius:16px;font:900 15px system-ui,sans-serif;margin-top:10px}.qk .p{background:linear-gradient(#7c5cff,#5b3fd6);color:#fff}.qk .s{background:#e8edfb;color:#2440d6}.qk .st{display:flex;gap:6px;margin:12px 0}.qk .st span{flex:1;text-align:center;padding:9px 4px;border-radius:12px;font:800 12.5px system-ui,sans-serif}.qk .g{background:#dff5e8;color:#1a8a4a}.qk .y{background:#fff1cc;color:#8a5a00}.qk .r{background:#fde4e5;color:#b3262b}.qk .gr{display:grid;grid-template-columns:repeat(5,1fr);gap:7px}.qk .gr button{border:1px solid #e3e8f8;background:#fff;border-radius:12px;padding:7px 0;font:900 17px system-ui,sans-serif;color:#16203a}.qk .gr button small{display:block;font:700 11px system-ui,sans-serif;color:#8a93b0}.qk .gr button.y{background:#fff7e0;border-color:#f0c869;color:#8a5a00}.qk .gr button.r{background:#fff0f0;border-color:#f0a9ad;color:#b3262b}.qk h3{margin:14px 0 6px;font-size:15px}.qk .ro{display:flex;gap:8px;align-items:center;margin:5px 0}.qk .ro b{width:30px;color:#6b7699}.qk .ro input{flex:1;border:1px solid #d9e0f5;border-radius:12px;padding:10px;font:600 15px system-ui,sans-serif}.qk .ro input.y{background:#fff7e0}.qkb{margin:0 0 10px}</style>");
  const opts = i => i >= 32 ? "abcdef" : "abcd";
  function parse(text, nOpen){
    const t = text.replace(/[–—]/g, "-");
    const C = Array(35).fill(null), W = new Set(); let f = "raqam-harf";
    const re = /(?:^|[^\d])(\d{1,2})\s*[-.):=]*\s*([A-Fa-f])(?![A-Za-z])/g; let m, cnt = 0;
    const closedPart = t.split(/\n(?=\s*3[6-9]\s*[-.):]|\s*4\d\s*[-.):])/)[0];
    while((m = re.exec(closedPart))){ const n = +m[1]; if(n >= 1 && n <= 35){ const l = m[2].toLowerCase(); if(C[n - 1] && C[n - 1] !== l) W.add(n - 1); else C[n - 1] = l; cnt++; } }
    if(cnt < 20){
      const L = closedPart.toLowerCase().replace(/[^a-f]/g, ""); f = "ketma-ket harflar";
      for(let i = 0; i < 35 && i < L.length; i++) C[i] = L[i];
    }
    C.forEach((l, i) => { if(l && !opts(i).includes(l)){ W.add(i); } });
    const O = Array.from({length: nOpen}, () => null);
    const ore = /(?:^|\s)(3[6-9]|4\d)\s*[-.):=]\s*([^\n]*?)(?=\s+(?:3[6-9]|4\d)\s*[-.):=]|\n|$)/g;
    while((m = ore.exec(t))){ const i = +m[1] - 36; if(i >= 0 && i < nOpen){ const v = m[2].trim(); if(v) O[i] = v.split(/\s*;\s*/); } }
    return {C, W, O, f};
  }
  function open(){
    const d = document.createElement("div"); d.className = "qk";
    d.innerHTML = '<h2>⚡ Tez kalit kiritish</h2><p class="sub">Kalitni shu yerga yopishtiring yoki PDFdan o\'qing. Format avtomatik aniqlanadi.</p>'
      + '<textarea id="qkt" placeholder="1-A 2-C 3-B ... yoki 1a2c3b... yoki abcdabcd...\n36) 2;3  37) 1.5"></textarea>'
      + '<button class="bt s" id="qkf" type="button">📄 PDFdan o\'qish</button><input id="qkp" type="file" accept="application/pdf" hidden>'
      + '<div id="qkr"></div><button class="bt p" id="qkn" type="button">Tekshirishga o\'tish</button><button class="bt s" id="qkx" type="button">Bekor qilish</button>';
    document.body.appendChild(d);
    const $ = id => d.querySelector("#" + id);
    $("qkx").onclick = () => d.remove();
    $("qkf").onclick = () => $("qkp").click();
    $("qkp").onchange = async e => {
      const f = e.target.files[0]; if(!f) return; $("qkf").textContent = "O'qilmoqda…";
      try{
        if(!window.pdfjsLib){ await new Promise((ok, no) => { const s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"; }
        const pdf = await window.pdfjsLib.getDocument({data: await f.arrayBuffer()}).promise; let out = "";
        for(let p = 1; p <= Math.min(pdf.numPages, 8); p++){ const c = await (await pdf.getPage(p)).getTextContent(); out += c.items.map(x => x.str).join(" ") + "\n"; }
        if(out.trim().length < 20) throw new Error("matn yo'q");
        $("qkt").value = out; show();
      }catch(err){ $("qkr").innerHTML = '<div class="st"><span class="r">PDFdan matn topilmadi (rasm bo\'lishi mumkin). Matnni yopishtiring.</span></div>'; }
      $("qkf").textContent = "📄 PDFdan o'qish";
    };
    const nOpen = () => (typeof openAns !== "undefined" ? openAns.length : 10);
    let R = null;
    const show = () => { R = parse($("qkt").value, nOpen()); draw(); };
    function draw(){
      const ok = R.C.filter((l, i) => l && !R.W.has(i)).length, wr = R.W.size, miss = 35 - R.C.filter(Boolean).length;
      $("qkr").innerHTML = '<div class="st"><span class="g">✅ ' + ok + ' ta aniq</span><span class="y">⚠️ ' + wr + ' ta shubhali</span><span class="r">❌ ' + miss + ' ta yo\'q</span></div><p class="sub">Format: «' + R.f + '». Katakni bossangiz, tuzatasiz.</p>'
        + '<div class="gr">' + R.C.map((l, i) => '<button type="button" data-i="' + i + '" class="' + (!l ? "r" : R.W.has(i) ? "y" : "") + '">' + (l ? l.toUpperCase() + (R.W.has(i) ? "?" : "") : "—") + "<small>" + (i + 1) + "</small></button>").join("") + "</div>";
      d.querySelectorAll(".gr button").forEach(b => b.onclick = () => { const i = +b.dataset.i, v = (prompt((i + 1) + "-savol javobi (" + opts(i).toUpperCase().split("").join(", ") + "):", R.C[i] || "") || "").trim().toLowerCase(); if(v && opts(i).includes(v)){ R.C[i] = v; R.W.delete(i); draw(); } });
    }
    $("qkt").oninput = () => { show(); };
    $("qkn").onclick = () => {
      if(!R) show();
      if(R.C.some(l => !l)){ draw(); alert("Yo'q javoblarni belgilang (qizil kataklar)."); return; }
      const rows = R.O.map((v, i) => '<div class="ro"><b>' + (36 + i) + '</b><input data-o="' + i + '" value="' + E(v ? v.join(";") : "") + '" placeholder="topilmadi" class="' + (v ? "" : "y") + '"></div>').join("");
      $("qkr").innerHTML = '<h3>Ochiq savollar</h3><p class="sub">Bandlar «;» bilan ajratiladi (masalan 2;3).</p>' + rows;
      $("qkn").textContent = "💾 Qo'llash"; $("qkn").onclick = apply;
    };
    function apply(){
      const O = [...d.querySelectorAll("[data-o]")].map(x => x.value.split(";").map(s => s.trim()).filter(Boolean));
      if(O.some(a => !a.length)){ alert("Barcha ochiq javoblarni kiriting."); return; }
      R.C.forEach((l, i) => { closed[i] = l; });
      O.forEach((a, i) => { openAns[i] = a; });
      renderClosed(); renderOpen(); d.remove();
    }
  }
  function inject(){
    const q = document.getElementById("quick"); if(!q || document.getElementById("qkgo")) return;
    const b = document.createElement("button"); b.id = "qkgo"; b.type = "button"; b.className = "btn qkb"; b.textContent = "⚡ Tez kalit kiritish";
    b.style.cssText = "background:linear-gradient(#7c5cff,#5b3fd6);color:#fff;margin-bottom:10px";
    b.onclick = open; (document.getElementById("qtext") || q).before(b);
  }
  new MutationObserver(inject).observe(document.body, {childList: true, subtree: true}); inject();
})();
      
