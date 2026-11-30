// Fanlar shabloni (rasmiy spetsifikatsiya) + keraksiz fanlarni yashirish
(function(){
  try{
    const P = {
      "Matematika":{open:10,writ:0,essay:false},
      "Fizika":{open:10,writ:0,essay:false},
      "Tarix":{open:10,writ:0,essay:false},
      "Geografiya":{open:10,writ:0,essay:false},
      "Kimyo":{open:5,writ:3,essay:false},
      "Biologiya":{open:5,writ:3,essay:false},
      "Ona tili va adabiyot":{open:9,writ:0,essay:true}
    };
    if(typeof PRESETS === "object"){
      delete PRESETS["Qoraqalpoq tili va adabiyot"]; delete PRESETS["Rus tili va adabiyot"];
      Object.assign(PRESETS, P);
    }
    const HIDE = ["Qoraqalpoq tili va adabiyot", "Rus tili va adabiyot"];
    const hide = () => {
      document.querySelectorAll("#subject option").forEach(o => { if(HIDE.includes(o.value)) o.remove(); });
      document.querySelectorAll("#chips > *").forEach(c => { if(HIDE.some(h => (c.textContent || "").includes(h))) c.style.display = "none"; });
    };
    hide();
    new MutationObserver(hide).observe(document.body, {childList:true, subtree:true});
    const s = document.getElementById("subject");
    if(s && s.onchange) s.onchange();
  }catch(e){}
})();
