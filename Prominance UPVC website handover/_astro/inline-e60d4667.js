(()=>{document.querySelectorAll("[data-np-join]").forEach(e=>e.addEventListener("click",()=>{let t=document.querySelector('#lead select[name="interest"]');t&&(t.value=e.dataset.npJoin??"")}));})();
