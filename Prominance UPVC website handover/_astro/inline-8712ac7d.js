(()=>{var t=document.querySelector("[data-cta]");if(t){let i=()=>{let o=Math.max(.6,Math.min(1.25,t.clientWidth/1326));t.style.setProperty("--z",o.toFixed(3))};i(),"ResizeObserver"in window?new ResizeObserver(i).observe(document.body):addEventListener("resize",i);let n=t.querySelector("#lead"),a=t.querySelector(".cta-card__ok");n?.addEventListener("submit",o=>{if(o.preventDefault(),!n.reportValidity())return;let e=new FormData(n),r=n.dataset.endpointEmail??"info@prominance.com",d=encodeURIComponent(`Callback request \u2014 ${e.get("name")??"Website"}`),l=encodeURIComponent(`Name: ${e.get("name")}
Mobile: ${e.get("phone")}
Email: ${e.get("email")||"-"}
City: ${e.get("city")||"-"}
Interested in: ${e.get("interest")||"-"}`);window.location.href=`mailto:${r}?subject=${d}&body=${l}`,a&&(a.hidden=!1)})}})();
