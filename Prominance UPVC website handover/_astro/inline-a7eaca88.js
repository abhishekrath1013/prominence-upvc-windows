(()=>{var e=document.querySelector("[data-expo-strip]"),d=e?.dataset.hideAt;if(e&&d){let t=new Date(d).getTime()-Date.now();t<=0?e.hidden=!0:t<2**31&&setTimeout(()=>e.hidden=!0,t)}})();
