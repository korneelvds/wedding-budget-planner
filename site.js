{
  const nav=document.querySelector("nav.site"),btn=nav&&nav.querySelector(".menu");
  if(btn){
    const set=o=>{btn.setAttribute("aria-expanded",o);nav.classList.toggle("open",o);document.body.classList.toggle("navopen",o)};
    btn.addEventListener("click",()=>set(btn.getAttribute("aria-expanded")!=="true"));
    nav.querySelectorAll(".links a").forEach(a=>a.addEventListener("click",()=>set(false)));
    document.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){set(false);btn.focus()}});
    matchMedia("(min-width:1181px)").addEventListener("change",e=>{if(e.matches)set(false)});
  }
}
