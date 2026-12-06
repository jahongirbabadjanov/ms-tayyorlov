/* Yangi yil: butun bot ustida yog'ayotgan qor. Hech narsani o'zgartirmaydi, bosishga halaqit bermaydi. */
(function(){
  try{
    var d = new Date(), m = d.getMonth(), day = d.getDate();
    var season = (m === 11) || (m === 0 && day <= 15);           // 1-dekabr ... 15-yanvar
    if(/[?&]ny=1/.test(location.search)) season = true;
    var off = false; try{ off = localStorage.getItem("ny_off") === "1"; }catch(e){}
    if(!season || off || window.__nyOn) return;
    window.__nyOn = 1;

    var cv = document.createElement("canvas");
    cv.setAttribute("aria-hidden", "true");
    cv.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:99999;";
    var cx = cv.getContext("2d");
    var W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 1.75);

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
    var SP = sprite();

    var flakes = [];
    function make(initial){
      // chuqurlik: uzoq (mayda, sekin), o'rta, yaqin (katta, yumshoq, tezroq)
      var z = Math.random(), L = z < .55 ? 0 : (z < .87 ? 1 : 2);
      var size = L === 0 ? 3 + Math.random() * 2 : (L === 1 ? 5.5 + Math.random() * 3 : 8 + Math.random() * 6);
      return {
        x: Math.random() * W, y: initial ? Math.random() * H : -size * 2,
        s: size, vy: (L === 0 ? .28 : L === 1 ? .55 : .95) * (.8 + Math.random() * .5),
        a: L === 0 ? .55 : L === 1 ? .85 : .38, ph: Math.random() * 6.28,
        sw: (L === 0 ? 6 : L === 1 ? 12 : 20) * (.6 + Math.random() * .8), sp: .4 + Math.random() * .7
      };
    }
    function fit(){
      W = window.innerWidth; H = window.innerHeight;
      cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
      cx.setTransform(DPR, 0, 0, DPR, 0, 0);
      var n = Math.max(60, Math.min(150, Math.round(W * H / 3600)));
      while(flakes.length < n) flakes.push(make(true));
      flakes.length = n;
    }
    fit(); window.addEventListener("resize", fit);

    var last = 0, t = 0, wind = 0;
    function frame(ts){
      requestAnimationFrame(frame);
      if(document.hidden) return;
      if(ts - last < 33) return;                          // ~30 kadr/s: telefonni qizdirmaydi
      var dt = Math.min(2.2, (ts - last) / 16.7); last = ts; t += .016 * dt;
      wind = Math.sin(t * .35) * .22;                      // sekin shamol
      cx.clearRect(0, 0, W, H);
      for(var i = 0; i < flakes.length; i++){
        var f = flakes[i];
        f.y += f.vy * dt; f.ph += f.sp * .02 * dt;
        var x = f.x + Math.sin(f.ph) * f.sw + wind * f.y * .08;
        if(f.y > H + f.s){ flakes[i] = make(false); continue; }
        cx.globalAlpha = f.a;
        cx.drawImage(SP, x - f.s, f.y - f.s, f.s * 2, f.s * 2);
      }
      cx.globalAlpha = 1;
    }
    function start(){ document.body.appendChild(cv); requestAnimationFrame(frame); }
    if(document.body) start(); else document.addEventListener("DOMContentLoaded", start);

    // o'chirish/yoqish: console yoki admin tugmasi uchun
    window.nyToggle = function(on){
      try{ localStorage.setItem("ny_off", on ? "0" : "1"); }catch(e){}
      cv.style.display = on ? "" : "none";
    };
  }catch(e){}
})();
        
