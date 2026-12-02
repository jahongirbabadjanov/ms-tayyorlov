// Test tahrirlash oynasi: fan tanlansa vaqt (daqiqa) va ochiq savollar soni avtomatik
(function(){
  const DUR = {"Matematika":150,"Fizika":150,"Geografiya":150,"Tarix":90,"Kimyo":180,"Biologiya":180,"Ona tili va adabiyot":180};
  const OPEN = {"Matematika":10,"Fizika":10,"Geografiya":10,"Tarix":10,"Kimyo":5,"Biologiya":5,"Ona tili va adabiyot":9};
  function apply(sel, set){
    const s = sel.value, top = sel.closest(".adm2"); if(!top) return;
    if(set){ const m = top.querySelector("#tm, #km, #dur"); if(m && DUR[s]) m.value = DUR[s]; }
    const n = OPEN[s]; if(!n) return;
    top.querySelectorAll("#to .pkq, #ko .pkq").forEach((q, i) => { q.style.display = i < n ? "" : "none"; });
  }
  document.addEventListener("change", e => { const t = e.target; if(t && (t.id === "ts" || t.id === "psb") && t.closest(".adm2")) apply(t, true); }, true);
  new MutationObserver(() => { const s = document.querySelector(".adm2 #ts, .adm2 #psb"); if(s) apply(s, false); }).observe(document.body, {childList: true, subtree: true});
})();
