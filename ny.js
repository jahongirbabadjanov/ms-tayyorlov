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
      ".nytr{transform-origin:50% 100%;animation:nytr 7s ease-in-out infinite}@keyframes nytr{0%,100%{transform:rotate(-.6deg)}50%{transform:rotate(.6deg)}}.nystar,.nyhalo{transform-box:fill-box;transform-origin:center}.nystar{animation:nyst 1.6s ease-in-out infinite}.nyhalo{animation:nyhl 1.6s ease-in-out infinite}@keyframes nyst{0%,100%{transform:scale(1);filter:brightness(1.1)}50%{transform:scale(1.22);filter:brightness(1.6) drop-shadow(0 0 5px #fff3b0)}}@keyframes nyhl{0%,100%{opacity:.65;transform:scale(.9)}50%{opacity:1;transform:scale(1.25)}}" +
      ".nywc{color:#fff!important;text-shadow:0 1px 6px rgba(0,0,40,.45)}" +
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
    function start(){ document.body.appendChild(ov); document.body.appendChild(cv); setTimeout(function(){ refresh(); }, 0); }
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
    var T = {nav: null, av: null, top: null, bal: null, hero: null, card: null, res: null};
    function rad(e){ return parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0; }
    function inOv(e){ return ov.contains(e) || (T.hero && T.hero.contains(e)) || !!(e.closest && e.closest(".nybg,.nyhero,.nysky")); }
    function pillOf(n){
      var c = [n].concat([].slice.call(n.children));
      for(var i = 0; i < c.length; i++){
        var r = c[i].getBoundingClientRect();
        if(r.width > 200 && r.height > 40 && r.height < 160 && rad(c[i]) >= 18) return c[i];
      }
      return null;
    }
    function shown(root, p){
      for(var e = root; e && e !== document.documentElement; e = e.parentElement){
        var cs = getComputedStyle(e);
        if(cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) < .15) return false;
      }
      var r = p.getBoundingClientRect();
      if(r.bottom < 0 || r.top > window.innerHeight - 20) return false;
      var q = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return !!q && (root.contains(q) || q.contains(root));
    }
    function findNav(){
      var n = document.getElementById("nav");
      if(n && getComputedStyle(n).display !== "none" && !n.classList.contains("hidden")){
        var p = pillOf(n); if(p && shown(n, p)) return p;
      }
      var els = document.elementsFromPoint ? document.elementsFromPoint(window.innerWidth / 2, window.innerHeight - 40) : [];
      for(var i = 0; i < els.length; i++){
        for(var e = els[i], k = 0; e && e !== document.body && k < 5; e = e.parentElement, k++){
          var r = e.getBoundingClientRect(), tx = e.textContent || "";
          if(r.width > window.innerWidth * .7 && r.height > 50 && r.height < 160 && r.bottom > window.innerHeight * .75 && rad(e) >= 18 && tx.indexOf("Asosiy") > -1 && tx.indexOf("Profil") > -1 && tx.length < 120 && shown(e, e)) return e;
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
        if(!/^[A-Za-z\u0400-\u04FF]{1,3}$/.test(tx) || e.children.length > 2) continue;
        if(rad(e) < r.width * .45) continue;
        return e;
      }
      return null;
    }
    function onTop(e, r){
      try{ var q = document.elementFromPoint(r.left + r.width / 2, r.top + Math.max(3, r.height * .12)); return !!q && (e.contains(q) || q.contains(e)); }catch(x){ return true; }
    }
    function ok(e){ return e && e.isConnected && e.getClientRects().length; }

    function scan(){
      if(!ok(T.nav) || !T.nav.getBoundingClientRect().width) T.nav = findNav();
      else { var q = findNav(); T.nav = q; }
      var navOn = !!T.nav;
      if(navOn !== !calm){ calm = !navOn; fit(); }
      if(!navOn){ T.av = T.top = T.bal = T.card = T.res = null; removeHero(); return; }
      if(!ok(T.av)) T.av = findAvatar();
      var tp = findText(/^\s*Top\s*10\s*$/i); T.top = tp ? climb(tp, 56, 220) : null;
      var bl = findText(/^\s*Balans\s*$/i); T.bal = bl ? climb(bl, 100, 420) : null;
      var rs = findText(/Oxirgi natijangiz/i); T.res = rs ? climb(rs, 140, 520) : null;
      var tc = findText(/Testni tanlang/i); T.card = tc ? climb(tc, 90, 420) : null;
    }

    /* ---------- osilgan o'yinchoqlar ---------- */
    var COLS = [["#ffd1d8","#e8334f","#7a0f26"],["#fff3b0","#f5b81c","#8a5a00"],["#c9f3ff","#2aa6e0","#0b3d6e"],["#e5d6ff","#7c5cff","#2b1a7a"],["#d5ffe9","#1fbf7a","#0a5a3a"]];
    var sy = 0;
    function baubles(compact){
      var e = piece("bb"), w = window.innerWidth, key = w + (compact ? "c" : "f");
      if(e.__w === key){ e.style.display = sy > 140 ? "none" : "block"; e.style.transform = "translateY(" + (-sy) + "px)"; e.style.opacity = Math.max(0, 1 - sy / 110); return; }
      e.__w = key; e.style.cssText = "position:absolute;pointer-events:none;left:0;top:0;width:100%;height:0";
      var spec = [[.50,5,7.5,4,4.4,0],[.60,13,9.5,0,3.7,-1.1],[.70,6,8,2,5.1,-2.3],[.80,17,10.5,1,4.0,-.6],[.90,8,8.5,3,4.8,-3.1]], h = "";
      if(compact) spec = [[.55,3,5.5,4,4.4,0],[.70,7,6.5,2,5.1,-2.3],[.85,4,6,1,4.0,-.6]];
      for(var i = 0; i < spec.length; i++){
        var s = spec[i], x = Math.round(w * s[0]), L = s[1], r = s[2], c = COLS[s[3]], id = "nyb" + i, cy = L + 5 + r;
        h += '<svg class="nybb" style="position:absolute;left:' + (x - r - 6) + 'px;top:0;overflow:visible;animation-duration:' + s[4] + 's;animation-delay:' + s[5] + 's;transform-origin:' + (r + 6) + 'px 0" width="' + (2 * r + 12) + '" height="' + (cy + r + 8) + '">'
          + '<defs><radialGradient id="' + id + '" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="' + c[0] + '"/><stop offset=".45" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></radialGradient>'
          + '<filter id="' + id + 's" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#10205a" flood-opacity=".35"/></filter></defs>'
          + '<g filter="url(#' + id + 's)"><line x1="' + (r + 6) + '" y1="0" x2="' + (r + 6) + '" y2="' + L + '" stroke="#c9ad5a" stroke-width="1"/>'
          + '<rect x="' + (r + 2.5) + '" y="' + L + '" width="7" height="5" rx="1.5" fill="#e3b02e"/>'
          + '<circle cx="' + (r + 6) + '" cy="' + cy + '" r="' + r + '" fill="url(#' + id + ')"/>'
          + '<path d="M' + (r + 6) + ' ' + (cy - r * .5) + 'v' + (r) + 'M' + (r + 6 - r * .44) + ' ' + (cy - r * .25) + 'l' + (r * .88) + ' ' + (r * .5) + 'M' + (r + 6 + r * .44) + ' ' + (cy - r * .25) + 'l' + (-r * .88) + ' ' + (r * .5) + '" stroke="#fff" stroke-width="' + Math.max(.7, r * .09).toFixed(2) + '" stroke-linecap="round" opacity=".9"/>'
          + '<ellipse cx="' + (r + 6 - r * .32) + '" cy="' + (cy - r * .36) + '" rx="' + (r * .32) + '" ry="' + (r * .2) + '" fill="#fff" opacity=".85" transform="rotate(-28 ' + (r + 6 - r * .32) + ' ' + (cy - r * .36) + ')"/></g></svg>';
      }
      e.innerHTML = h; e.style.display = "block"; e.style.transform = "translateY(" + (-sy) + "px)"; e.style.opacity = Math.max(0, 1 - sy / 110);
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
      var v = [Math.floor(ms / 864e5), Math.floor(ms / 36e5) % 24, Math.floor(ms / 6e4) % 60], q = heroEl.querySelectorAll("[data-nyt]");
      for(var i = 0; i < q.length && i < 3; i++) q[i].textContent = pad(v[i]);
    }
