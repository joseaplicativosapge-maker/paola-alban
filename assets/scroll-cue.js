/* Indicador "Baja para ver más": aparece al inicio de cada página que tiene más contenido hacia abajo */
(()=>{
  const css=`
  .scue{position:fixed;left:50%;bottom:clamp(14px,3vh,28px);z-index:20;transform:translate(-50%,0);display:flex;flex-direction:column;align-items:center;gap:6px;
    padding:10px 18px 8px;border:1px solid #e8b23066;border-radius:99px;background:#000a;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);color:#fff;
    font:600 11px/1 "Montserrat",system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;cursor:pointer;
    opacity:0;visibility:hidden;transition:opacity .45s,visibility .45s,transform .45s,background .25s,border-color .25s}
  .scue.on{opacity:1;visibility:visible}
  .scue:hover{background:#000;border-color:#e8b230}
  .scue:focus-visible{outline:3px solid #fff;outline-offset:3px}
  .scue svg{width:18px;height:18px;stroke:#e8b230;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;animation:scue-b 1.7s ease-in-out infinite}
  @keyframes scue-b{0%,100%{transform:translateY(-2px);opacity:.55}50%{transform:translateY(4px);opacity:1}}
  @media (prefers-reduced-motion:reduce){.scue svg{animation:none}}
  @media (max-width:600px){.scue{padding:9px 15px 7px;font-size:10px}}
  `;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  const b=document.createElement('button');b.type='button';b.className='scue';b.setAttribute('aria-label','Bajar para ver más contenido');
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>';
  document.body.appendChild(b);
  const more=()=>document.documentElement.scrollHeight>innerHeight*1.2;
  const sync=()=>b.classList.toggle('on',more()&&scrollY<60);
  b.onclick=()=>scrollBy({top:Math.round(innerHeight*.85),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  addEventListener('scroll',sync,{passive:true});addEventListener('resize',sync);addEventListener('load',()=>setTimeout(sync,300));
  setTimeout(sync,600);
})();
