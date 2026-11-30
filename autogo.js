// "Testni boshlash" (test oynasidan) bosilganda oraliq oynasiz to'g'ridan-to'g'ri testga o'tish.
// Test "yangi" holatda kelsa, o'zimiz boshlab (/api/tests/start), testni qayta yuklaymiz.
(function(){
  let armed = 0;
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("button.tbt");
    if(b && /Testni boshlash/.test(b.textContent)) armed = Date.now();
  }, true);
  const orig = window.call;
  if(typeof orig !== "function") return;
  window.call = async function(path, body){
    const r = await orig.apply(this, arguments);
    try{
      if(path === "/api/tests/get" && armed && Date.now() - armed < 8000 && r && r.state === "new"){
        armed = 0;
        try{
          await orig("/api/tests/start", {code: body.code});
          return await orig(path, body);
        }catch(err){ /* balans yetmasa yoki vaqt mos kelmasa: oddiy oyna xato bilan ochiladi */ }
      }
    }catch(e){}
    return r;
  };
})();
