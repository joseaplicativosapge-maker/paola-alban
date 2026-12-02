/* Cabecera transparente sobre el hero; se vuelve sólida al hacer scroll */
(()=>{const h=document.getElementById('top');if(!h)return;const s=()=>h.classList.toggle('solid',scrollY>40);addEventListener('scroll',s,{passive:true});addEventListener('resize',s);s()})();
