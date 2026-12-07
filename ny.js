/* MS Tayyorlov: Yangi yil shukuhi. Hech narsa o'zgarmaydi, faqat bezak qo'shiladi.
   Qor, Santa shapkasi, menyu va Top 10 ustida qor, osilgan o'yinchoqlar, chiroqlar, bosh sahifada kulba+archa.
   Test ishlash oynalarida (pastki menyu yo'q) bezak o'chadi, faqat yengil qor qoladi.
   O'chirish: nyToggle(false). Mavsum: 1-dekabr ... 15-yanvar. Sinash: ?ny=1 */
(function(){
  try{
    var d = new Date(), m = d.getMonth(), day = d.getDate();
    var season = (m === 11) || (m === 0 && day <= 15);
    if(/[?&]ny=1/.test(location.search)) season = true;
    var off = false; try{ off = localStorage.getItem("ny_off") === "1"; }catch(e){}
    if(!season || off || window.__nyOn) return;
    window.__nyOn = 1;
    var reduce = false; try{ reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; }catch(e){}

    /* ---------- CSS ---------- */
    var st = document.createElement("style");
    st.textContent =
      "@keyframes nysw{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}" +
      "@keyframes nytw{0%,100%{opacity:1}50%{opacity:.3}}" +
      "@keyframes nysm{0%{transform:translate(0,10px) scale(.6);opacity:0}25%{opacity:.7}100%{transform:translate(8px,-26px) scale(1.5);opacity:0}}" +
      "@keyframes nyau{from{transform:translateX(-14px);opacity:.7}to{transform:translateX(14px);opacity:1}}" +
      "@keyframes nyfk{0%,100%{opacity:1}45%{opacity:.78}70%{opacity:.95}}" +
      ".nybb{transform-origin:50% 0;animation:nysw 4.2s ease-in-out infinite;will-change:transform}" +
      ".nytw{animation:nytw 2.6s ease-in-out infinite}" +
      ".nysm{animation:nysm 6s ease-out infinite}.nyau{animation:nyau 14s ease-in-out infinite alternate}.nyfk{animation:nyfk 3s ease-in-out infinite}" +
      "@media (prefers-reduced-motion:reduce){.nybb,.nytw,.nysm,.nyau,.nyfk{animation:none!important}}";
    document.head.appendChild(st);

    /* ---------- qor yog'ishi ---------- */
    var cv = document.createElement("canvas");
    cv.setAttribute("aria-hidden", "true");
    cv.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:99999;";
    var cx = cv.getContext("2d");
    var W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 1.75);
    var calm = false;               // test ishlash oynasi: qor yengilroq
    // yumshoq, havorang xoshiyali dona: och va to'q fonda ham ko'rinadi
    function sprite(){
      var s = 64, c = document.createElement("canvas"); c.width = c.height = s;
      var g = c.getContext("2d"), r;
      // yumshoq ko'k-kulrang soya (och fonda ham ko'rinishi uchun)
      r = g.createRadialGradient(s/2, s*.56, 0, s/2, s*.56, s*.5);
      r.addColorStop(0, "rgba(110,140,205,.50)"); r.addColorStop(.55, "rgba(110,140,205,.30)"); r.addColorStop(1, "rgba(110,140,205,0)");
      g.fillStyle = r; g.fillRect(0, 0, s, s);
      // oppoq yumshoq dona
      r = g.createRadialGradient(s/2, s*.47, 0, s/2, s*.47, s*.34);
      r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(.7, "rgba(255,255,255,.96)"); r.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = r; g.fillRect(0, 0, s, s);
      return c;
    }
    function crystal(){
      var S = 72, c = document.createElement("canvas"); c.width = c.height = S;
      var g = c.getContext("2d"); g.translate(S/2, S/2);
      g.lineCap = "round";
      function arms(col, w, blur){
        g.strokeStyle = col; g.lineWidth = w; g.shadowColor = "rgba(95,125,195,.55)"; g.shadowBlur = blur; g.shadowOffsetY = 1.2;
        for(var k = 0; k < 6; k++){
          g.save(); g.rotate(k * Math.PI / 3);
          g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -27); g.stroke();
          g.beginPath(); g.moveTo(0, -11); g.lineTo(-7, -18); g.moveTo(0, -11); g.lineTo(7, -18);
          g.moveTo(0, -19); g.lineTo(-5, -24); g.moveTo(0, -19); g.lineTo(5, -24); g.stroke();
          g.restore();
        }
      }
      arms("rgba(255,255,255,.95)", 2.6, 4);
      g.shadowBlur = 0; g.shadowColor = "transparent";
      g.fillStyle = "rgba(255,255,255,1)"; g.beginPath(); g.arc(0, 0, 3.2, 0, 6.3); g.fill();
      return c;
    }
    var SP = sprite(), CR = crystal();
    var flakes = [];
    function make(initial){
      var z = Math.random(), L = z < .55 ? 0 : (z < .87 ? 1 : 2);
      var size = L === 0 ? 3 + Math.random() * 2 : (L === 1 ? 5.5 + Math.random() * 3 : 8 + Math.random() * 6);
      return {
        x: Math.random() * W, y: initial ? Math.random() * H : -size * 2,
        s: size, vy: (L === 0 ? .28 : L === 1 ? .55 : .95) * (.8 + Math.random() * .5),
        a: L === 0 ? .55 : L === 1 ? .85 : .38, ph: Math.random() * 6.28, cr: (L === 1 && Math.random() < .35) || (L === 2 && Math.random() < .2), rot: Math.random() * 6.28, rs: (Math.random() - .5) * .02,
        sw: (L === 0 ? 6 : L === 1 ? 12 : 20) * (.6 + Math.random() * .8), sp: .4 + Math.random() * .7
      };
    }
    function fit(){
      W = window.innerWidth; H = window.innerHeight;
      cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
      cx.setTransform(DPR, 0, 0, DPR, 0, 0);
      var n = Math.max(60, Math.min(150, Math.round(W * H / 3600)));
      if(calm) n = Math.round(n * .4);
      while(flakes.length < n) flakes.push(make(true));
      flakes.length = n;
    }
    fit(); window.addEventListener("resize", function(){ fit(); sched(); });
    var last = 0, t = 0, wind = 0, paused = false;
    function frame(ts){
      requestAnimationFrame(frame);
      if(document.hidden || paused) return;
      if(ts - last < 33) return;
      var dt = Math.min(2.2, (ts - last) / 16.7); last = ts; t += .016 * dt;
      wind = Math.sin(t * .35) * .22;
      cx.clearRect(0, 0, W, H);
      cx.globalAlpha = 1;
      var k = calm ? .65 : 1;
      for(var i = 0; i < flakes.length; i++){
        var f = flakes[i];
        f.y += f.vy * dt; f.ph += f.sp * .02 * dt;
        var x = f.x + Math.sin(f.ph) * f.sw + wind * f.y * .08;
        if(f.y > H + f.s){ flakes[i] = make(false); continue; }
        if(f.cr){
          f.rot += f.rs * dt; var z = f.s * 1.25;
          cx.save(); cx.translate(x, f.y); cx.rotate(f.rot); cx.globalAlpha = Math.min(1, f.a + .1) * k;
          cx.drawImage(CR, -z, -z, z * 2, z * 2); cx.restore();
        }else{
          cx.globalAlpha = f.a * k;
          cx.drawImage(SP, x - f.s, f.y - f.s, f.s * 2, f.s * 2);
        }
      }
      cx.globalAlpha = 1;
    }
    if(!reduce){ requestAnimationFrame(frame); }
    else{ /* harakat kamaytirilgan: qor yog'maydi */ cv.style.display = "none"; }

    /* ---------- bezaklar qatlami ---------- */
    var ov = document.createElement("div");
    ov.setAttribute("aria-hidden", "true");
    ov.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:99998;overflow:hidden;";
    function start(){ document.body.appendChild(ov); document.body.appendChild(cv); refresh(); }
    if(document.body) start(); else document.addEventListener("DOMContentLoaded", start);

    var HAT = '<svg viewBox="0 0 90 70" width="100%" style="display:block;overflow:visible"><defs>'
      + '<linearGradient id="nyrb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8413a"/><stop offset=".55" stop-color="#c4202c"/><stop offset="1" stop-color="#7e0f1c"/></linearGradient>'
      + '<radialGradient id="nyfr" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#eef2fa"/><stop offset="1" stop-color="#c9d2e4"/></radialGradient>'
      + '<filter id="nyfl" x="-20%" y="-30%" width="140%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G"/></filter>'
      + '<filter id="nyfb"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7" result="t"/><feColorMatrix in="t" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .22 0" result="tt"/><feComposite in="tt" in2="SourceAlpha" operator="in" result="g"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="g"/></feMerge></filter>'
      + '<filter id="nyhs" x="-20%" y="-20%" width="150%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="2.6" flood-color="#000" flood-opacity=".4"/></filter></defs>'
      + '<g filter="url(#nyhs)"><path d="M10 52 C12 22 32 6 62 14 C58 22 62 36 76 48 C60 56 30 58 10 52Z" fill="url(#nyrb)" filter="url(#nyfb)"/>'
      + '<path d="M22 50 C22 30 34 16 52 15" fill="none" stroke="#ff8e84" stroke-opacity=".35" stroke-width="3.5" stroke-linecap="round"/>'
      + '<path d="M44 52 C48 38 54 26 62 16" fill="none" stroke="#6b0b17" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>'
      + '<path d="M62 40 C66 44 70 46 76 48" fill="none" stroke="#5a0813" stroke-opacity=".5" stroke-width="2.4" stroke-linecap="round"/>'
      + '<g filter="url(#nyfl)"><rect x="3" y="47" width="78" height="15" rx="7.5" fill="url(#nyfr)"/><circle cx="12" cy="54" r="7.5" fill="url(#nyfr)"/><circle cx="73" cy="54" r="7.5" fill="url(#nyfr)"/>'
      + '<path d="M8 58 Q42 66 78 58" fill="none" stroke="#b9c4da" stroke-opacity=".7" stroke-width="2.4"/></g>'
      + '<g filter="url(#nyfl)"><circle cx="68" cy="14" r="10" fill="url(#nyfr)"/><circle cx="64" cy="11" r="5" fill="#fff" opacity=".8"/></g></g></svg>';

    function capSvg(w, id){
      var n = Math.max(12, Math.round(w / 3)), ph = [], k, t, top = [], bot = [], d;
      for(k = 0; k < 4; k++) ph.push(Math.random() * 6);
      for(k = 0; k <= n; k++){
        t = k / n; var e = Math.pow(Math.min(1, (t * w) / 22, ((1 - t) * w) / 22), .7);
        var h = (9 + 3.4 * Math.sin(t * 11 + ph[0]) + 2.6 * Math.sin(t * 27 + ph[1]) + 1.5 * Math.sin(t * 61 + ph[2])) * e;
        top.push([t * w, 18 - Math.max(h, .8)]);
      }
      for(k = n; k >= 0; k--){
        t = k / n; var e2 = Math.min(1, (t * w) / 16, ((1 - t) * w) / 16);
        bot.push([t * w, 18 + Math.max((2.4 + 1.8 * Math.sin(t * 19 + ph[3]) + 1.2 * Math.sin(t * 47)) * e2, .5)]);
      }
      d = "M0 18 " + top.map(function(p){ return "L" + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" ") + " L" + w + " 18 "
        + bot.map(function(p){ return "L" + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" ") + "Z";
      return '<svg width="' + w + '" height="28" viewBox="0 0 ' + w + ' 28" style="display:block;overflow:visible"><defs>'
        + '<linearGradient id="' + id + 'g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#f1f6ff"/><stop offset="1" stop-color="#c9d9f5"/></linearGradient>'
        + '<filter id="' + id + 's" x="-5%" y="-50%" width="110%" height="220%"><feGaussianBlur in="SourceAlpha" stdDeviation="1.6" result="b"/><feOffset dy="2.2" result="o"/><feFlood flood-color="#3b5aa3" flood-opacity=".45"/><feComposite in2="o" operator="in" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>'
        + '<path d="' + d + '" fill="url(#' + id + 'g)" filter="url(#' + id + 's)"/></svg>';
    }

    var P = {};   // yaratilgan bo'laklar
    function piece(name, css){
      if(!P[name]){ var e = document.createElement("div"); e.style.cssText = "position:absolute;pointer-events:none;"; ov.appendChild(e); P[name] = e; e.__k = ""; }
      return P[name];
    }
    function hide(name){ if(P[name]) P[name].style.display = "none"; }
    function setHTML(e, key, html){ if(e.__k !== key){ e.innerHTML = html; e.__k = key; } }

    /* ---------- elementlarni topish ---------- */
    var T = {nav: null, av: null, top: null, bal: null, hero: null, card: null};
    function rad(e){ return parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0; }
    function inOv(e){ return ov.contains(e) || (T.hero && T.hero.contains(e)); }
    function pillOf(n){
      var c = [n].concat([].slice.call(n.children));
      for(var i = 0; i < c.length; i++){
        var r = c[i].getBoundingClientRect();
        if(r.width > 200 && r.height > 40 && r.height < 160 && rad(c[i]) >= 18) return c[i];
      }
      return null;
    }
    function findNav(){
      var n = document.getElementById("nav");
      if(n && getComputedStyle(n).display !== "none" && !n.classList.contains("hidden")){
        var p = pillOf(n); if(p) return p;
      }
      var els = document.elementsFromPoint ? document.elementsFromPoint(window.innerWidth / 2, window.innerHeight - 40) : [];
      for(var i = 0; i < els.length; i++){
        for(var e = els[i], k = 0; e && e !== document.body && k < 5; e = e.parentElement, k++){
          var r = e.getBoundingClientRect(), tx = e.textContent || "";
          if(r.width > window.innerWidth * .7 && r.height > 50 && r.height < 160 && r.bottom > window.innerHeight * .75 && rad(e) >= 18 && tx.indexOf("Asosiy") > -1 && tx.indexOf("Profil") > -1 && tx.length < 120) return e;
        }
      }
      return null;
    }
    function findText(re){
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false), n;
      while((n = w.nextNode())){
        if(n.nodeValue.length < 60 && re.test(n.nodeValue)){
          var p = n.parentElement;
          if(p && !inOv(p) && p.getClientRects().length) return p;
        }
      }
      return null;
    }
    function climb(p, minH, maxH){
      for(var e = p, i = 0; e && e !== document.body && i < 9; e = e.parentElement, i++){
        var r = e.getBoundingClientRect();
        if(r.width >= window.innerWidth * .8 && r.height >= minH && r.height <= maxH && rad(e) >= 14) return e;
        if(r.height > maxH) break;
      }
      return null;
    }
    function findAvatar(){
      var list = document.querySelectorAll(".av, div, span, a, button"), c = 0;
      for(var i = 0; i < list.length && c < 900; i++, c++){
        var e = list[i];
        if(inOv(e)) continue;
        var r = e.getBoundingClientRect();
        if(r.width < 38 || r.width > 96 || Math.abs(r.width - r.height) > 4 || r.left > 100 || r.top < 0 || r.top > 320) continue;
        var tx = (e.textContent || "").trim();
        if(tx.length < 1 || tx.length > 3 || e.children.length > 2) continue;
        if(rad(e) < r.width * .45) continue;
        return e;
      }
      return null;
    }
    function ok(e){ return e && e.isConnected && e.getClientRects().length; }

    function scan(){
      if(!ok(T.nav) || !T.nav.getBoundingClientRect().width) T.nav = findNav();
      else { var q = findNav(); T.nav = q; }
      var navOn = !!T.nav;
      if(navOn !== !calm){ calm = !navOn; fit(); }
      if(!navOn){ T.av = T.top = T.bal = T.card = null; removeHero(); return; }
      if(!ok(T.av)) T.av = findAvatar();
      var tp = findText(/^\s*Top\s*10\s*$/i); T.top = tp ? climb(tp, 56, 220) : null;
      var bl = findText(/^\s*Balans\s*$/i); T.bal = bl ? climb(bl, 100, 420) : null;
      var tc = findText(/Testni tanlang/i); T.card = tc ? climb(tc, 90, 420) : null;
    }

    /* ---------- osilgan o'yinchoqlar ---------- */
    var COLS = [["#ffd1d8","#e8334f","#7a0f26"],["#fff3b0","#f5b81c","#8a5a00"],["#c9f3ff","#2aa6e0","#0b3d6e"],["#e5d6ff","#7c5cff","#2b1a7a"],["#d5ffe9","#1fbf7a","#0a5a3a"]];
    function baubles(){
      var e = piece("bb"), w = window.innerWidth;
      if(e.__w === w){ e.style.display = "block"; return; }
      e.__w = w; e.style.cssText = "position:absolute;pointer-events:none;left:0;top:0;width:100%;height:0";
      var spec = [[.50,5,7.5,4,4.4,0],[.60,13,9.5,0,3.7,-1.1],[.70,6,8,2,5.1,-2.3],[.80,17,10.5,1,4.0,-.6],[.90,8,8.5,3,4.8,-3.1]], h = "";
      for(var i = 0; i < spec.length; i++){
        var s = spec[i], x = Math.round(w * s[0]), L = s[1], r = s[2], c = COLS[s[3]], id = "nyb" + i, cy = L + 5 + r;
        h += '<svg class="nybb" style="position:absolute;left:' + (x - r - 6) + 'px;top:0;overflow:visible;animation-duration:' + s[4] + 's;animation-delay:' + s[5] + 's;transform-origin:' + (r + 6) + 'px 0" width="' + (2 * r + 12) + '" height="' + (cy + r + 8) + '">'
          + '<defs><radialGradient id="' + id + '" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="' + c[0] + '"/><stop offset=".45" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></radialGradient>'
          + '<filter id="' + id + 's" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#10205a" flood-opacity=".35"/></filter></defs>'
          + '<g filter="url(#' + id + 's)"><line x1="' + (r + 6) + '" y1="0" x2="' + (r + 6) + '" y2="' + L + '" stroke="#c9ad5a" stroke-width="1"/>'
          + '<rect x="' + (r + 2.5) + '" y="' + L + '" width="7" height="5" rx="1.5" fill="#e3b02e"/>'
          + '<circle cx="' + (r + 6) + '" cy="' + cy + '" r="' + r + '" fill="url(#' + id + ')"/>'
          + '<ellipse cx="' + (r + 6 - r * .32) + '" cy="' + (cy - r * .36) + '" rx="' + (r * .32) + '" ry="' + (r * .2) + '" fill="#fff" opacity=".85" transform="rotate(-28 ' + (r + 6 - r * .32) + ' ' + (cy - r * .36) + ')"/></g></svg>';
      }
      e.innerHTML = h; e.style.display = "block";
    }

    /* ---------- chiroqlar gulchambari (balans kartasi tepasida) ---------- */
    function garland(r){
      var e = piece("gl"), w = Math.round(r.width), key = "g" + w;
      e.style.cssText = "position:absolute;pointer-events:none;left:" + Math.round(r.left) + "px;top:" + Math.round(r.top - 8) + "px;width:" + w + "px;height:48px;display:block";
      if(e.__k === key) return;
      var cs = ["#ff4d6d","#ffd45a","#4dd2ff","#5be39b","#b79cff"], n = Math.max(8, Math.round(w / 22)), h = '<svg width="' + w + '" height="48" style="overflow:visible"><path d="M6 6 Q' + (w / 2) + ' 44 ' + (w - 6) + ' 6" fill="none" stroke="#22331f" stroke-width="1.2"/>';
      for(var i = 0; i <= n; i++){
        var tt = i / n, x = 6 + (w - 12) * tt, y = 6 + 2 * (1 - tt) * tt * 19, c = cs[i % 5];
        h += '<g class="nytw" style="animation-delay:' + (-(i % 5) * .55) + 's;animation-duration:' + (2.2 + (i % 3) * .5) + 's"><circle cx="' + x.toFixed(1) + '" cy="' + (y + 6).toFixed(1) + '" r="8" fill="' + c + '" opacity=".4"/><rect x="' + (x - 1.6).toFixed(1) + '" y="' + (y - 1).toFixed(1) + '" width="3.2" height="4" rx="1" fill="#1f2a1c"/><ellipse cx="' + x.toFixed(1) + '" cy="' + (y + 6).toFixed(1) + '" rx="3" ry="4.2" fill="' + c + '"/><ellipse cx="' + (x - .8).toFixed(1) + '" cy="' + (y + 4.5).toFixed(1) + '" rx=".9" ry="1.4" fill="#fff" opacity=".85"/></g>';
      }
      e.innerHTML = h + "</svg>"; e.__k = key;
    }

    /* ---------- bosh sahifa: kulba + archa ---------- */
    var heroEl = null, cdTimer = 0;
    function newYear(){ var d0 = new Date(); return new Date(d0.getFullYear() + (d0.getMonth() === 11 ? 1 : 0), 0, 1, 0, 0, 0); }
    function pad(n){ return (n < 10 ? "0" : "") + n; }
    function tick(){
      if(!heroEl) return;
      var ms = newYear() - new Date(); if(ms < 0) ms = 0;
      var dd = Math.floor(ms / 864e5), hh = Math.floor(ms / 36e5) % 24, mm = Math.floor(ms / 6e4) % 60;
      var a = heroEl.querySelector("[data-nycd]"); if(a) a.textContent = dd + " kun " + pad(hh) + " soat " + pad(mm) + " daq";
    }
    function heroSvg(){
      var s = '<svg viewBox="0 0 360 170" width="100%" style="display:block" preserveAspectRatio="xMidYMid slice"><defs>'
        + '<linearGradient id="nyhsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1240"/><stop offset=".6" stop-color="#1f2b86"/><stop offset="1" stop-color="#3a4cae"/></linearGradient>'
        + '<linearGradient id="nyhgd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f8ff"/><stop offset="1" stop-color="#cfdcf7"/></linearGradient>'
        + '<linearGradient id="nyha1" x1="0" x2="1"><stop offset="0" stop-color="#2ee6a6" stop-opacity="0"/><stop offset=".5" stop-color="#2ee6a6" stop-opacity=".5"/><stop offset="1" stop-color="#4dd2ff" stop-opacity="0"/></linearGradient>'
        + '<linearGradient id="nyha2" x1="0" x2="1"><stop offset="0" stop-color="#b79cff" stop-opacity="0"/><stop offset=".5" stop-color="#b79cff" stop-opacity=".45"/><stop offset="1" stop-color="#ff7ad9" stop-opacity="0"/></linearGradient>'
        + '<linearGradient id="nyhtr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fd17a"/><stop offset="1" stop-color="#0c7a42"/></linearGradient>'
        + '<linearGradient id="nyhlg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a5a32"/><stop offset="1" stop-color="#55331a"/></linearGradient>'
        + '<radialGradient id="nyhwn" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#fff4c2"/><stop offset="1" stop-color="#ffb43a"/></radialGradient>'
        + '<radialGradient id="nyhsp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffcf6a" stop-opacity=".6"/><stop offset="1" stop-color="#ffcf6a" stop-opacity="0"/></radialGradient>'
        + '<filter id="nyhb"><feGaussianBlur stdDeviation="8"/></filter><filter id="nyhb2"><feGaussianBlur stdDeviation="3"/></filter>'
        + '<filter id="nyhsh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000" flood-opacity=".4"/></filter></defs>'
        + '<rect width="360" height="170" fill="url(#nyhsk)"/>'
        + '<path class="nyau" d="M-20 38 Q80 6 180 34 T400 28 V62 Q300 48 200 64 T-20 62Z" fill="url(#nyha1)" filter="url(#nyhb)"/>'
        + '<path class="nyau" style="animation-duration:19s" d="M-20 60 Q100 30 210 56 T400 46 V80 Q290 66 180 82 T-20 80Z" fill="url(#nyha2)" filter="url(#nyhb)"/>';
      var sx = [[22,14],[58,30],[96,12],[140,24],[188,10],[236,22],[280,12],[318,28],[342,10],[170,38],[300,46],[40,50]];
      for(var i = 0; i < sx.length; i++) s += '<circle class="nytw" style="animation-delay:' + (-i * .43) + 's;animation-duration:' + (2.4 + (i % 4) * .6) + 's" cx="' + sx[i][0] + '" cy="' + sx[i][1] + '" r="' + (i % 3 ? .9 : 1.4) + '" fill="#fff"/>';
      s += '<path d="M-10 118 L40 74 L66 96 L104 64 L150 106 L196 80 L236 104 L284 70 L330 100 L370 82 V130 H-10Z" fill="#2b3b8f" opacity=".9"/>'
        + '<path d="M104 64 L92 76 L102 74 L108 80 L116 72Z M284 70 L272 82 L282 80 L290 86 L298 78Z M40 74 L30 84 L40 82 L46 86Z" fill="#fff" opacity=".85"/>'
        + '<path d="M-10 128 Q70 112 150 126 T370 118 V170 H-10Z" fill="url(#nyhgd)"/>';
      // fonda o'rmon
      var px = [8,30,50,310,334,352];
      for(i = 0; i < px.length; i++){ var hy = 128 - (i % 3) * 5; s += '<path d="M' + px[i] + ' ' + hy + ' l-11 24 h22z M' + px[i] + ' ' + (hy - 12) + ' l-9 20 h18z" fill="#0f5a45"/><path d="M' + (px[i] - 8) + ' ' + (hy + 10) + ' q8 -6 16 0 M' + (px[i] - 6) + ' ' + (hy - 1) + ' q6 -5 12 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>'; }
      // kulba
      s += '<g filter="url(#nyhsh)"><ellipse cx="96" cy="150" rx="46" ry="6" fill="#000" opacity=".18"/>'
        + '<rect x="62" y="108" width="68" height="40" fill="url(#nyhlg)"/>';
      for(i = 0; i < 5; i++) s += '<line x1="62" y1="' + (114 + i * 8) + '" x2="130" y2="' + (114 + i * 8) + '" stroke="#3c2210" stroke-opacity=".5" stroke-width="1"/>';
      s += '<rect x="112" y="84" width="9" height="20" fill="#7a4a28"/><rect x="110" y="82" width="13" height="5" fill="#fff"/>'
        + '<path d="M54 112 L96 80 L138 112 L132 116 L96 90 L60 116Z" fill="#55331a"/><path d="M52 114 Q96 74 140 114 Q132 106 118 104 Q96 84 74 104 Q60 106 52 114Z" fill="#fff"/>'
        + '<path d="M66 112 v5 M76 108 v6 M116 107 v5 M126 110 v6" stroke="#e8f0ff" stroke-width="2" stroke-linecap="round"/></g>'
        + '<circle cx="76" cy="130" r="22" fill="url(#nyhsp)"/><rect class="nyfk" x="70" y="122" width="12" height="12" rx="1.5" fill="url(#nyhwn)"/><path d="M76 122v12M70 128h12" stroke="#7a4a28" stroke-width="1"/>'
        + '<rect class="nyfk" style="animation-delay:-1.4s" x="108" y="122" width="12" height="12" rx="1.5" fill="url(#nyhwn)"/><path d="M114 122v12M108 128h12" stroke="#7a4a28" stroke-width="1"/>'
        + '<rect x="91" y="124" width="12" height="24" rx="6 6 0 0" fill="#7a2f1d"/><circle cx="97" cy="124" r="5" fill="none" stroke="#1f9a5a" stroke-width="2"/><circle cx="101" cy="126" r="1.2" fill="#e8334f"/>';
      for(i = 0; i < 3; i++) s += '<circle class="nysm" style="animation-delay:' + (-i * 2) + 's" cx="' + (117 + i * 3) + '" cy="80" r="' + (4 + i) + '" fill="#dbe4f7" opacity=".6" filter="url(#nyhb2)"/>';
      // archa
      s += '<g filter="url(#nyhsh)"><rect x="276" y="140" width="9" height="12" rx="2" fill="#6a3d18"/>'
        + '<path d="M281 96 L252 140 Q281 148 310 140Z" fill="#17933f"/><path d="M281 70 L257 112 Q281 120 305 112Z" fill="url(#nyhtr)"/><path d="M281 46 L262 84 Q281 92 300 84Z" fill="#3fd17a"/>'
        + '<path d="M281 46 L270 66 Q281 70 292 66Z M268 86 q13 7 26 0 q-13 -2 -26 0z M258 114 q23 9 46 0 q-23 -3 -46 0z" fill="#fff" opacity=".9"/>'
        + '<path d="M266 82 Q281 74 297 82 M258 110 Q281 100 305 110 M254 136 Q281 124 308 136" stroke="#ffd45a" stroke-width="1.2" fill="none"/></g>'
        + '<path class="nytw" d="M281 28 l3.6 8 8.6 .9-6.5 5.8 2.2 8.6-7.9-4.6-7.9 4.6 2.2-8.6-6.5-5.8 8.6-.9z" fill="#ffd45a"/>';
      var ls = [[271,80,"#ff4d6d"],[290,76,"#4dd2ff"],[264,106,"#ffd45a"],[281,100,"#ff4d6d"],[298,108,"#4dd2ff"],[258,132,"#ffd45a"],[276,128,"#5be39b"],[295,130,"#ff4d6d"],[308,138,"#ffd45a"],[281,62,"#4dd2ff"]];
      for(i = 0; i < ls.length; i++) s += '<circle class="nytw" style="animation-delay:' + (-i * .37) + 's;animation-duration:' + (2 + (i % 4) * .5) + 's" cx="' + ls[i][0] + '" cy="' + ls[i][1] + '" r="2.4" fill="' + ls[i][2] + '"/>';
      s += '<g filter="url(#nyhsh)"><rect x="236" y="138" width="20" height="14" rx="2" fill="#e8334f"/><rect x="244" y="138" width="4" height="14" fill="#ffd45a"/><path d="M246 138q-7-8-8-2 2 4 8 2q6 3 8-2-1-6-8 2z" fill="#ffd45a"/>'
        + '<rect x="312" y="141" width="18" height="12" rx="2" fill="#2aa6e0"/><rect x="319" y="141" width="4" height="12" fill="#fff"/></g></svg>';
      return s;
    }
    function ensureHero(){
      if(!T.card || !T.card.parentNode){ removeHero(); return; }
      if(heroEl && heroEl.isConnected && heroEl.nextSibling === T.card) return;
      removeHero();
      heroEl = document.createElement("div");
      heroEl.setAttribute("aria-hidden", "true");
      heroEl.style.cssText = "position:relative;margin:0 0 12px;border-radius:24px;overflow:hidden;height:150px;box-shadow:0 10px 22px rgba(15,26,77,.25);pointer-events:none";
      heroEl.innerHTML = heroSvg() + '<div style="position:absolute;left:0;right:0;top:12px;text-align:center;color:#fff;font:800 11px/1.2 system-ui,sans-serif;letter-spacing:.04em;text-shadow:0 2px 6px rgba(0,0,0,.5)">YANGI YILGACHA<div data-nycd style="font:900 17px/1.3 system-ui,sans-serif;letter-spacing:0;margin-top:3px"></div></div>';
      T.card.parentNode.insertBefore(heroEl, T.card);
      tick(); clearInterval(cdTimer); cdTimer = setInterval(tick, 20000);
    }
    function removeHero(){ if(heroEl){ heroEl.remove(); heroEl = null; clearInterval(cdTimer); } }

    /* ---------- joylashtirish ---------- */
    function inView(r){ return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight; }
    function place(){
      var i;
      if(!T.nav){ ["hat","cn","ct","bb","gl"].forEach(hide); return; }
      var r = T.nav.getBoundingClientRect();
      var w = Math.round(r.width - 56), e = piece("cn");
      e.style.cssText = "position:absolute;pointer-events:none;display:block;left:" + Math.round(r.left + 28) + "px;top:" + Math.round(r.top - 17) + "px";
      setHTML(e, "n" + w, capSvg(w, "nyn"));
      // Top 10 banner ustida qor
      if(T.top && ok(T.top)){
        var b = T.top.getBoundingClientRect();
        if(inView(b)){
          var ins = Math.min(46, Math.round(rad(T.top)) + 8), tw = Math.round(b.width - 2 * ins), c = piece("ct");
          c.style.cssText = "position:absolute;pointer-events:none;display:block;left:" + Math.round(b.left + ins) + "px;top:" + Math.round(b.top - 17) + "px";
          setHTML(c, "t" + tw, capSvg(tw, "nyt"));
        }else hide("ct");
      }else hide("ct");
      // balans kartasi ustida chiroqlar
      if(T.bal && ok(T.bal)){ var g = T.bal.getBoundingClientRect(); if(inView(g)) garland(g); else hide("gl"); } else hide("gl");
      // shapka
      if(T.av && ok(T.av)){
        var a = T.av.getBoundingClientRect(), h = piece("hat");
        if(inView(a)){
          h.style.cssText = "position:absolute;pointer-events:none;display:block;width:" + Math.round(a.width * 1.02) + "px;left:" + Math.round(a.left - a.width * .17) + "px;top:" + Math.round(a.top - a.width * .47) + "px;transform:rotate(-17deg);transform-origin:60% 90%";
          setHTML(h, "h", HAT);
        }else hide("hat");
        baubles();
      }else{ hide("hat"); hide("bb"); }
      if(T.card) ensureHero(); else removeHero();
    }
    var raf = 0;
    function sched(){ if(raf) return; raf = requestAnimationFrame(function(){ raf = 0; try{ place(); }catch(e){} }); }
    function refresh(){ try{ scan(); place(); }catch(e){} }
    var tmr = 0;
    new MutationObserver(function(ms){
      for(var i = 0; i < ms.length; i++){ if(!inOv(ms[i].target) && ms[i].target !== document.head){ clearTimeout(tmr); tmr = setTimeout(refresh, 150); return; } }
    }).observe(document.documentElement, {childList: true, subtree: true, attributes: true, attributeFilter: ["class"]});
    window.addEventListener("scroll", sched, true);
    window.addEventListener("resize", refresh);
    setInterval(refresh, 1500);
    setTimeout(refresh, 300);

    window.nyToggle = function(on){
      try{ localStorage.setItem("ny_off", on ? "0" : "1"); }catch(e){}
      paused = !on;
      ov.style.display = cv.style.display = on ? "" : "none";
      if(!on) removeHero(); else refresh();
    };
  }catch(e){}
})();
