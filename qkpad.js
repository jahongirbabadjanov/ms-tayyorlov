/* Ochiq javoblar uchun matematik tugmalar + misollar (kalit kiritish oynalarida) */
(function(){
  var SEL = "input[data-q][data-p], .qkz-o input, #v-create input[placeholder*='javob']";
  var KEYS = [["√","√("],["π","π"],["/","/"],["(","("],[")",")"],["^","^"],["−","-"],[",",","],["⌫",null]];
  var css = ".mkp{position:fixed;left:0;right:0;bottom:0;z-index:150;background:#e4e8f7;padding:8px 8px calc(10px + env(safe-area-inset-bottom));border-radius:18px 18px 0 0;box-shadow:0 -8px 24px rgba(15,26,77,.22);user-select:none;-webkit-user-select:none}"
    + ".mkp p{margin:0 4px 8px;font:600 12.5px/1.35 system-ui,sans-serif;color:#4a5680}.mkp p b{color:#0f1a4d}"
    + ".mkp div{display:flex;gap:6px}.mkp button{flex:1;height:42px;border:0;border-radius:11px;background:#fff;color:#111;font:800 18px system-ui,sans-serif;box-shadow:0 2px 0 #cfd5ea;touch-action:manipulation}"
    + ".mkp button:active{transform:translateY(2px);box-shadow:none}.mkp button.ok{flex:1.6;background:#2440d6;color:#fff;font-size:14px;box-shadow:0 2px 0 #1b2fa8}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var bar = null, cur = null;
  function put(t){
    if(!cur) return;
    var a = cur.selectionStart == null ? cur.value.length : cur.selectionStart, b = cur.selectionEnd == null ? a : cur.selectionEnd;
    if(t === null){
      if(a !== b) cur.setRangeText("", a, b, "end"); else if(a > 0) cur.setRangeText("", a - 1, a, "end");
    }else{
      cur.setRangeText(t, a, b, "end");
      if(t === "√(") { /* qavs ichiga tushish uchun */ }
    }
    cur.dispatchEvent(new Event("input", {bubbles: true}));
  }
  function show(i){
    cur = i;
    if(bar) return;
    bar = document.createElement("div"); bar.className = "mkp";
    bar.innerHTML = '<p><b>Masalan:</b> 2√3, 32/3, 3π, √(13), −π/12, 10,5. Kasrni / bilan yozing.</p><div>'
      + KEYS.map(function(k, n){ return '<button type="button" data-n="' + n + '">' + k[0] + '</button>'; }).join("")
      + '<button type="button" class="ok" data-ok="1">Tayyor</button></div>';
    bar.addEventListener("pointerdown", function(e){ e.preventDefault(); });
    bar.addEventListener("click", function(e){
      var b = e.target.closest("button"); if(!b) return;
      if(b.dataset.ok){ hide(true); return; }
      var k = KEYS[+b.dataset.n]; put(k[1]);
    });
    document.body.appendChild(bar);
    document.body.style.paddingBottom = "150px";
  }
  function hide(blur){
    if(bar){ bar.remove(); bar = null; }
    document.body.style.paddingBottom = "";
    if(blur && cur) cur.blur();
  }
  document.addEventListener("focusin", function(e){ var t = e.target; if(t && t.matches && t.matches(SEL)) show(t); });
  document.addEventListener("focusout", function(e){
    var t = e.target; if(!(t && t.matches && t.matches(SEL))) return;
    setTimeout(function(){ var a = document.activeElement; if(!(a && a.matches && a.matches(SEL))) hide(false); }, 120);
  });
})();
