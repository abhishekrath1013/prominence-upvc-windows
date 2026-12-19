(()=>{var t=document.querySelector("[data-callback]");t?.addEventListener("submit",a=>{if(a.preventDefault(),!t.reportValidity())return;let e=new FormData(t),n=encodeURIComponent(`Callback request \u2014 ${e.get("name")}`),o=encodeURIComponent(`Name: ${e.get("name")}
Mobile: ${e.get("phone")}
Email: ${e.get("email")||"-"}
City: ${e.get("city")||"-"}
Project details: ${e.get("details")||"-"}
Dealership enquiry: ${e.get("dealership")?"Yes":"No"}`);window.location.href=`mailto:${t.dataset.to}?subject=${n}&body=${o}`,t.querySelector(".ct-form__ok").hidden=!1});})();
