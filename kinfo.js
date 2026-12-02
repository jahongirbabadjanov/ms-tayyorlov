// Admin: ko'k banner bosilganda "Kanal ma'lumotlari" oynasi
(function(){
  const E = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const N = x => Math.round(x || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  document.head.insertAdjacentHTML("beforeend", "<style>.ki .tb{display:flex;gap:6px;background:#e8edfb;border-radius:14px;padding:4px;margin-bottom:12px}.ki .tb button{flex:1;height:38px;border:0;border-radius:11px;background:transparent;color:#5b6684;font:800 13.5px system-ui,sans-serif}.ki .tb button.on{background:#fff;color:#2440d6;box-shadow:0 2px 6px rgba(36,64,214,.15)}.ki .g2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px}.ki .cd{background:#fff;border:1px solid #e3e8f8;border-radius:20px;padding:14px}.ki .cd small{display:block;color:#7a84a8;font-size:12.5px}.ki .cd b{display:block;font-size:24px;margin:4px 0;color:#16203a}.ki .dl{font:800 12.5px system-ui,sans-serif}.ki .dl.u{color:#1a8a4a}.ki .dl.d{color:#b3262b}.ki .dl.z{color:#7a84a8}.ki h3{margin:6px 2px 8px;font-size:15px;color:#16203a}.ki .br{margin:9px 0}.ki .br div{display:flex;justify-content:space-between;font:700 13.5px system-ui,sans-serif;color:#2b3350}.ki .br i{display:block;height:9px;border-radius:99px;background:linear-gradient(90deg,#7c5cff,#2440d6);margin-top:5px}.ki .tp{display:flex;justify-content:space-between;padding:9px 0;border-top:1px solid #eef1fb;font:700 14px system-ui,sans-serif;color:#2b3350}.ki .tp:first-of-type{border-top:0}.adm .uc{cursor:pointer}.adm .uc .kb{display:inline-block;margin-left:8px;padding:3px 10px;border-radius:99px;background:rgba(255,255,255,.22);color:#fff;font:800 12px system-ui,sans-serif}</style>");
  let P = 7;
  const dl = (a, b) => { if(!b) return a ? '<span class="dl u">▲ yangi</span>' : '<span class="dl z">—</span>'; const p = Math.round((a - b) * 100 / b); return '<span class="dl ' + (p > 0 ? "u" : p < 0 ? "d" : "z") + '">' + (p > 0 ? "▲ " : p < 0 ? "▼ " : "") + Math.abs(p) + "% oldingi davrga nisbatan</span>"; };
  function chart(s){
    const mx = Math.max(1, ...s), w = 320, h = 110, st = w / Math.max(1, s.length - 1);
    const pts = s.map((v, i) => [Math.round(i * st), Math.round(h - 8 - v * (h - 22) / mx)]);
    const ln = pts.map(p => p.join(",")).join(" ");
    return '<svg viewBox="0 0 ' + w + " " + h + '" width="100%" style="display:block"><defs><linearGradient id="kg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2440d6" stop-opacity=".25"/><stop offset="1" stop-color="#2440d6" stop-opacity="0"/></linearGradient></defs><polygon points="0,' + h + " " + ln + " " + w + "," + h + '" fill="url(#kg)"/><polyline points="' + ln + '" fill="none" stroke="#2440d6" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>';
  }
  function open(){
    const d = document.createElement("div"); d.className = "adm2 ki";
    d.innerHTML = '<div class="ah"><button class="ab" type="button">‹</button><div><b>📊 Kanal ma\'lumotlari</b><small>Umumiy statistika</small></div></div><div class="tb"></div><div class="bd"><p class="sub">Yuklanmoqda…</p></div>';
    document.body.appendChild(d); d.querySelector(".ab").onclick = () => d.remove();
    const tabs = () => { d.querySelector(".tb").innerHTML = [[1, "Bugun"], [7, "7 kun"], [30, "30 kun"], [0, "Hammasi"]].map(x => '<button data-p="' + x[0] + '" class="' + (P === x[0] ? "on" : "") + '">' + x[1] + "</button>").join(""); d.querySelectorAll(".tb button").forEach(b => b.onclick = () => { P = +b.dataset.p; load(); }); };
    const load = async () => {
      tabs(); const bd = d.querySelector(".bd"); bd.innerHTML = '<p class="sub">Yuklanmoqda…</p>';
      let r; try{ r = await call("/api/admin/ki_stats", {days: P}); }catch(e){ bd.innerHTML = '<p class="sub">Yuklab bo\'lmadi</p>'; return; }
      const mx = Math.max(1, ...(r.fan || []).map(x => x[1]));
      bd.innerHTML = '<div class="g2"><div class="cd"><small>Foydalanuvchilar</small><b>' + N(r.users) + "</b>" + dl(r.new, r.new_prev).replace("oldingi davrga nisbatan", "") + '<small>+' + N(r.new) + ' yangi</small></div><div class="cd"><small>Kirim</small><b>' + N(r.income) + "</b>" + dl(r.income, r.income_prev) + "</div>"
        + '<div class="cd"><small>Faol foydalanuvchi</small><b>' + N(r.active) + "</b>" + dl(r.active, r.active_prev) + '</div><div class="cd"><small>Ishlangan testlar</small><b>' + N(r.done) + "</b>" + dl(r.done, r.done_prev) + "</div></div>"
        + '<div class="cd" style="margin-bottom:10px"><h3>Yangi foydalanuvchilar</h3>' + chart(r.series || [0, 0]) + "</div>"
        + '<div class="cd" style="margin-bottom:10px"><h3>Fanlar bo\'yicha</h3>' + ((r.fan || []).map(x => '<div class="br"><div><span>' + E(x[0]) + "</span><span>" + N(x[1]) + '</span></div><i style="width:' + Math.max(4, Math.round(x[1] * 100 / mx)) + '%"></i></div>').join("") || '<p class="sub">Ma\'lumot yo\'q</p>') + "</div>"
        + '<div class="cd"><h3>Eng ko\'p ishlangan testlar</h3>' + ((r.top || []).map(x => '<div class="tp"><span>' + E(x[0]) + "</span><b style=\"font-size:14px;margin:0\">" + N(x[1]) + "</b></div>").join("") || '<p class="sub">Ma\'lumot yo\'q</p>') + "</div>";
    };
    load();
  }
  function mark(){ const h = document.querySelector(".adm .uc .h1"); if(h && !h.querySelector(".kb")) h.insertAdjacentHTML("beforeend", '<span class="kb">Batafsil ›</span>'); }
  document.addEventListener("click", e => { const u = e.target.closest && e.target.closest(".adm .uc"); if(u && !document.querySelector(".ki")){ e.stopImmediatePropagation(); open(); } }, true);
  new MutationObserver(mark).observe(document.body, {childList: true, subtree: true}); mark();
})();
    
