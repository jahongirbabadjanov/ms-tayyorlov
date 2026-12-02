(function(){
if(window.__cf2) return; window.__cf2 = 1;
var css = document.createElement("style");
css.textContent = ".cf2o{position:fixed;inset:0;z-index:99999;background:rgba(15,26,77,.5);display:flex;align-items:center;justify-content:center;padding:24px}"
+ ".cf2b{width:100%;max-width:340px;background:#fff;border-radius:24px;padding:22px 18px 16px;box-shadow:0 20px 50px rgba(15,26,77,.35);font-family:system-ui,sans-serif;text-align:center}"
+ ".cf2b p{margin:0 0 18px;font-weight:800;font-size:16px;line-height:1.4;color:#0f1a4d}"
+ ".cf2r{display:flex;gap:10px}.cf2r button{flex:1;height:48px;border:0;border-radius:99px;font:900 15px system-ui,sans-serif;display:flex;align-items:center;justify-content:center;cursor:pointer}"
+ ".cf2n{background:#eef1fb;color:#2440d6}.cf2y{background:linear-gradient(#ff6b6b,#e03131);color:#fff}";
document.head.appendChild(css);
function ask(m, cb){
  var o = document.createElement("div"); o.className = "cf2o";
  o.innerHTML = '<div class="cf2b"><p></p><div class="cf2r"><button type="button" class="cf2n">Yo\'q</button><button type="button" class="cf2y">Ha</button></div></div>';
  o.querySelector("p").textContent = m;
  var done = function(v){ o.remove(); try{ cb(v); }catch(e){} };
  o.querySelector(".cf2n").onclick = function(){ done(false); };
  o.querySelector(".cf2y").onclick = function(){ done(true); };
  o.onclick = function(e){ if(e.target === o) done(false); };
  document.body.appendChild(o);
}
var tg = window.Telegram && Telegram.WebApp;
if(tg){ try{ tg.showConfirm = ask; }catch(e){ Object.defineProperty(tg, "showConfirm", {value: ask, configurable: true}); } }
window.__ask = ask;
})();
