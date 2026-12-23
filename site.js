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
{
  // Pass the pin code (utm_...) from the ad link on to our own pages and to Payhip. Nothing is stored in the browser.
  const utm=[...new URLSearchParams(location.search)].filter(([k])=>/^utm_(source|medium|campaign|content|term)$/.test(k));
  if(utm.length){
    const tag=e=>{
      const a=e.target.closest&&e.target.closest("a[href]");
      if(!a||!/^https?:$/.test(a.protocol))return;
      const own=a.origin===location.origin;
      if(!own&&a.hostname!=="payhip.com")return;
      if(own&&a.pathname===location.pathname&&a.hash)return;
      const u=new URL(a.href);
      utm.forEach(([k,v])=>u.searchParams.set(k,v));
      a.href=u.href;
    };
    addEventListener("click",tag,true);addEventListener("auxclick",tag,true);
  }
}
