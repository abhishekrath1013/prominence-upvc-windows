(()=>{var t=document.querySelector("[data-callback]");t?.addEventListener("submit",n=>{if(n.preventDefault(),!t.reportValidity())return;let e=new FormData(t),a=encodeURIComponent(`Callback request \u2014 ${e.get("name")}`),o=encodeURIComponent(`Name: ${e.get("name")}
Mobile: ${e.get("phone")}
Email: ${e.get("email")||"-"}
City: ${e.get("city")||"-"}
Interested in: ${e.get("interest")||"-"}
Dealership enquiry: ${e.get("dealership")?"Yes":"No"}`);window.location.href=`mailto:${t.dataset.to}?subject=${a}&body=${o}`,t.querySelector(".ct-form__ok").hidden=!1});})();
