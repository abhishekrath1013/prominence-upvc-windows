(()=>{var t=document.querySelector("[data-cta]");if(t){let i=()=>{let r=Math.max(.6,Math.min(1.25,t.clientWidth/1326));t.style.setProperty("--z",r.toFixed(3))};i(),"ResizeObserver"in window?new ResizeObserver(i).observe(document.body):addEventListener("resize",i);let n=t.querySelector("#lead"),a=t.querySelector(".cta-card__ok");n?.addEventListener("submit",r=>{if(r.preventDefault(),!n.reportValidity())return;let e=new FormData(n),o=n.dataset.endpointEmail??"info@prominance.com",d=encodeURIComponent(`Callback request \u2014 ${e.get("name")??"Website"}`),l=encodeURIComponent(`Name: ${e.get("name")}
Mobile: ${e.get("phone")}
Email: ${e.get("email")||"-"}
City: ${e.get("city")||"-"}
Interested in: ${e.get("interest")||"-"}
Dealership enquiry: ${e.get("dealership")?"Yes":"No"}`);window.location.href=`mailto:${o}?subject=${d}&body=${l}`,a&&(a.hidden=!1)})}})();
