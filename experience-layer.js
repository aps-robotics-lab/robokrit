
/* ROBOKRITI 2026 — safe client experience layer */
(() => {
  "use strict";
  const root=document.documentElement;
  if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) root.classList.add("rk-reduced-motion");

  const bar=document.createElement("div"); bar.className="rk-progress"; bar.setAttribute("aria-hidden","true");
  document.body.appendChild(bar);
  let timer;
  const start=()=>{bar.style.width="18%"; clearInterval(timer); timer=setInterval(()=>{const n=parseFloat(bar.style.width)||18; bar.style.width=Math.min(n+Math.random()*10,82)+"%"},180)};
  const finish=()=>{clearInterval(timer);bar.style.width="100%";setTimeout(()=>bar.style.width="0",260)};
  document.querySelectorAll('a[href]').forEach(a=>{
    const href=a.getAttribute("href")||"";
    if(/^https?:\/\//i.test(href) && new URL(href,location.href).origin!==location.origin){
      a.target="_blank";
      const rel=new Set((a.getAttribute("rel")||"").split(/\s+/).filter(Boolean)); rel.add("noopener"); rel.add("noreferrer"); a.rel=[...rel].join(" ");
    }
    a.addEventListener("click",e=>{
      if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
      if(a.target==="_blank"||!href||href.startsWith("#")||href.startsWith("mailto:")||href.startsWith("tel:")) return;
      start();
    });
  });
  window.addEventListener("pageshow",finish);
  window.addEventListener("load",finish);

  // External links are the only links allowed to leave the current site.
  // No credentials, tokens, or Firebase data are ever placed into URLs here.
  window.addEventListener("error",e=>console.warn("Robokriti UI recovered from a client error:",e.message),true);
})();
