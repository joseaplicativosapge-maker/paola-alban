/* ===== EFECTOS "FACTOR WOW" — Paola Albán ===== */
(()=>{
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(reduce){const hv=document.querySelector('.hero video');if(hv){hv.removeAttribute('autoplay');hv.pause()}return}
  const fine=matchMedia('(pointer:fine)').matches;
  const $=(s,r=document)=>[...r.querySelectorAll(s)];
  document.documentElement.classList.add('wow');
  const deck=document.querySelector('.deck');

  /* 1. Barra de progreso dorada */
  const pg=document.createElement('div');pg.className='wow-pg';document.body.appendChild(pg);
  const prog=()=>{
    let p;
    if(deck&&deck.scrollWidth>deck.clientWidth+4)p=deck.scrollLeft/(deck.scrollWidth-deck.clientWidth);
    else{const h=document.documentElement.scrollHeight-innerHeight;p=h>0?scrollY/h:0}
    pg.style.transform='scaleX('+Math.min(1,Math.max(0,p||0))+')';
  };

  /* 2. Luz dorada que sigue al cursor */
  if(fine){
    const g=document.createElement('div');g.className='wow-glow';document.body.appendChild(g);
    let x=innerWidth/2,y=innerHeight/2,cx=x,cy=y,on=false;
    addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;if(!on){on=true;g.classList.add('on')}},{passive:true});
    document.addEventListener('pointerleave',()=>{on=false;g.classList.remove('on')});
    (function loop(){cx+=(x-cx)*.12;cy+=(y-cy)*.12;g.style.transform='translate3d('+cx+'px,'+cy+'px,0)';requestAnimationFrame(loop)})();
  }

  /* 3. Hero: escalonado de palabras clave + partículas doradas */
  $('.hero .ttl .kw li').forEach((li,i)=>li.style.setProperty('--k',i));
  const banner=document.querySelector('.hero .banner, .phero.pban');
  if(banner){
    const c=document.createElement('canvas');c.className='wow-embers';
    const bg=banner.querySelector('.bg,.pbg');
    bg?bg.after(c):banner.prepend(c);
    const ctx=c.getContext('2d');let W,H,ps=[],vis=true;
    const size=()=>{const r=banner.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=c.width=r.width*d;H=c.height=r.height*d;ps.d=d};
    const mk=(init)=>({x:Math.random()*W,y:init?Math.random()*H:H+10,r:(Math.random()*2.2+.6)*(ps.d||1),vy:(Math.random()*.5+.25)*(ps.d||1),
      vx:(Math.random()-.5)*.25*(ps.d||1),a:Math.random()*.7+.2,t:Math.random()*6.28,s:Math.random()*.02+.008});
    size();const N=innerWidth<700?28:70;for(let i=0;i<N;i++)ps.push(mk(true));
    addEventListener('resize',size);
    new IntersectionObserver(es=>vis=es[0].isIntersecting).observe(banner);
    (function draw(){
      requestAnimationFrame(draw);if(!vis)return;
      ctx.clearRect(0,0,W,H);
      for(const p of ps){
        p.y-=p.vy;p.t+=p.s;p.x+=p.vx+Math.sin(p.t)*.3;
        if(p.y<-10)Object.assign(p,mk(false));
        const f=Math.min(1,p.y/(H*.35)),al=p.a*(.6+.4*Math.sin(p.t*3))*Math.max(0,f);
        const gr=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*5);
        gr.addColorStop(0,'rgba(255,224,130,'+al+')');gr.addColorStop(.35,'rgba(232,178,48,'+al*.45+')');gr.addColorStop(1,'rgba(232,178,48,0)');
        ctx.fillStyle=gr;ctx.beginPath();ctx.arc(p.x,p.y,p.r*5,0,6.283);ctx.fill();
      }
    })();
  }

  /* 4. Aparición al hacer scroll en TODAS las páginas:
        · títulos y kickers → letra por letra
        · párrafos, listas, imágenes, tarjetas, tablas, formularios y botones → entrada con desenfoque */
  {
    const SKIP='header,nav,dialog,.sp,.pil,.hero,.wow-pg,.wow-glow,[data-nowow]';
    const hero=document.querySelector('.hero');
    const ok=el=>!el.closest(SKIP)&&!(hero&&hero.contains(el));
    const vis=el=>{const r=el.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0&&r.left<innerWidth&&r.right>0};
    const io=new IntersectionObserver(es=>es.forEach(e=>{
      if(!e.isIntersecting)return;io.unobserve(e.target);show(e.target);
    }),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    const show=el=>{
      if(el.classList.contains('wow-in'))return;
      el.classList.add('wow-in');
      /* al terminar se limpian las clases para devolver al elemento sus transiciones originales */
      if(el.classList.contains('wow-r'))setTimeout(()=>el.classList.remove('wow-r','wow-in','wow-z','wow-l','wow-rt'),2200+(+el.style.getPropertyValue('--wd')||0)*90);
    };

    /* 4a. Letra por letra */
    const LT='h1,h2,h3,h4,.pkick,.evc b';
    $(LT).filter(ok).forEach(h=>{
      if(h.closest('.wow-ltr')||h.querySelector('[data-wow-count]'))return;
      const txt=h.textContent.replace(/\s+/g,' ').trim();if(!txt)return;
      let n=0;
      const walk=node=>{
        [...node.childNodes].forEach(ch=>{
          if(ch.nodeType===3){
            const parts=ch.nodeValue.split(/(\s+)/),f=document.createDocumentFragment();
            parts.forEach(w=>{
              if(!w)return;
              if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(w));return}
              const ws=document.createElement('span');ws.className='wow-w';ws.setAttribute('aria-hidden','true');
              [...w].forEach(c=>{const cs=document.createElement('span');cs.className='wow-c';cs.style.setProperty('--i',n++);cs.textContent=c;ws.appendChild(cs)});
              f.appendChild(ws);
            });
            ch.replaceWith(f);
          }else if(ch.nodeType===1&&!/^(BR|IMG|SVG|SCRIPT|STYLE)$/i.test(ch.tagName))walk(ch);
        });
      };
      h.setAttribute('aria-label',txt);
      walk(h);
      h.classList.add('wow-ltr');
      h.style.setProperty('--st',Math.max(8,Math.min(34,900/Math.max(n,1)))+'ms');
      io.observe(h);
    });

    /* 4b. Todo lo demás */
    const BLK=['main p','main li','main figure','main blockquote','main article','main aside','main details','main table','main form',
      'main img','main video','main .pbtn','main .btn','main .pill','main a.pill','main small',
      'footer p','footer li','footer a.btn','footer img',
      '.promo .evh','.promo .evc','.abt .tx','.abt .pr','.ent .cd','.ent .st>div','.fb p',
      '.plan','.card','.stat','.tcard','.logo','.medios img'].join(',');
    const seen=new Set();
    $(BLK).filter(ok).forEach(el=>{
      if(seen.has(el))return;
      if(el.closest('.wow-r,.wow-ltr'))return;          /* el contenedor ya lo anima */
      if(el.closest('.items'))return;                    /* listas con scroll interno: se dejan como están */
      if(el.tagName==='IMG'||el.tagName==='VIDEO'){const pos=getComputedStyle(el).position;if(pos==='absolute'||pos==='fixed')return}
      if(!el.textContent.trim()&&!el.querySelector('img,video,svg,input,iframe')&&el.tagName!=='IMG')return;
      seen.add(el);
      el.classList.add('wow-r');
      if(el.matches('.promo .evc,.ent .st>div,img,video,.plan,.card,.stat,figure'))el.classList.add('wow-z');
      const sib=el.parentElement?[...el.parentElement.children].filter(c=>seen.has(c)):[];
      el.style.setProperty('--wd',Math.min(7,Math.max(0,sib.indexOf(el))));
      io.observe(el);
    });

    /* seguridad: si algo queda oculto por mucho tiempo, se muestra */
    setTimeout(()=>$('.wow-r:not(.wow-in),.wow-ltr:not(.wow-in)').forEach(e=>{if(vis(e))show(e)}),3500);
    /* y al terminar de cargar la página, por si el observador no alcanzó a disparar */
    addEventListener('load',()=>setTimeout(()=>$('.wow-r:not(.wow-in),.wow-ltr:not(.wow-in)').forEach(e=>{if(vis(e))show(e)}),900));
  }

  /* 5. Contadores animados (+22, +80,000, etc.) */
  const cio=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;cio.unobserve(e.target);
    const el=e.target,m=el.dataset.wowCount.match(/^(\D*)([\d.,]+)(\D*)$/);if(!m)return;
    const sep=m[2].includes(',')?',':(m[2].includes('.')?'.':''),to=parseInt(m[2].replace(/[.,]/g,''),10),t0=performance.now(),D=1900;
    (function step(t){
      const k=Math.min(1,(t-t0)/D),v=Math.round(to*(k===1?1:1-Math.pow(2,-10*k)));
      let s=String(v);if(sep)s=s.replace(/\B(?=(\d{3})+(?!\d))/g,sep);
      el.textContent=m[1]+s+m[3];if(k<1)requestAnimationFrame(step);
    })(t0);
  }),{threshold:.6});
  $('.ent .st b,.stat b').forEach(b=>{
    const t=b.textContent.trim();
    if(/^\D*[\d.,]+\D*$/.test(t)&&!/[.,]\d{1,2}$/.test(t)&&t.length<14){b.dataset.wowCount=t;cio.observe(b)}
  });

  /* 6. Progreso de scroll */
  let tick=false;
  const upd=()=>{tick=false;prog()};
  const req=()=>{if(!tick){tick=true;requestAnimationFrame(upd)}};
  addEventListener('scroll',req,{passive:true});addEventListener('resize',req);
  if(deck)deck.addEventListener('scroll',req,{passive:true});
  upd();

  /* 7. Tarjetas 3D con brillo + 8. Botones magnéticos (solo con mouse) */
  if(fine){
    $('.promo .evc,.plan,main .card:not(.items .card),.tcard').forEach(el=>{
      if(el.closest('dialog')||el.closest('.pil'))return;
      el.classList.add('wow-tilt');
      if(getComputedStyle(el).position==='static')el.style.position='relative';
      const gl=document.createElement('span');gl.className='wow-glare';el.appendChild(gl);
      el.addEventListener('pointermove',e=>{
        const r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
        el.style.transition='transform .08s linear';
        el.style.transform='perspective(900px) rotateX('+((.5-py)*9)+'deg) rotateY('+((px-.5)*11)+'deg) scale(1.025)';
        el.style.setProperty('--gx',px*100+'%');el.style.setProperty('--gy',py*100+'%');
      });
      el.addEventListener('pointerleave',()=>{el.style.transition='transform .6s cubic-bezier(.16,.84,.3,1)';el.style.transform=''});
    });
    $('.pill,.fb a,.ent .lf a,.vseg .btn,.promo .evh a,main .pbtn,main .btn').forEach(el=>{
      el.classList.add('wow-mag');
      el.addEventListener('pointermove',e=>{
        const r=el.getBoundingClientRect();
        el.style.setProperty('--tx',((e.clientX-(r.left+r.width/2))*.28)+'px');
        el.style.setProperty('--ty',((e.clientY-(r.top+r.height/2))*.4)+'px');
      });
      el.addEventListener('pointerleave',()=>{el.style.setProperty('--tx','0px');el.style.setProperty('--ty','0px')});
    });
  }

  /* 9. Luz, grano y viñeta de cine en el hero */
  if(banner&&!banner.querySelector('.wow-fx')){
    const fx=document.createElement('div');fx.className='wow-fx';
    fx.innerHTML='<div class="rays"></div><div class="vig"></div><div class="grain"></div>';
    banner.appendChild(fx);
  }

  /* 10. Profundidad 3D del hero con el mouse + 11. Cursor dorado */
  if(fine){
    if(banner){
      let tx=0,ty=0,px=0,py=0,vis=true;
      new IntersectionObserver(es=>vis=es[0].isIntersecting).observe(banner);
      addEventListener('pointermove',e=>{const r=banner.getBoundingClientRect();tx=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-.5)*2));ty=Math.max(-1,Math.min(1,((e.clientY-r.top)/r.height-.5)*2))},{passive:true});
      (function loop(){requestAnimationFrame(loop);if(!vis)return;px+=(tx-px)*.06;py+=(ty-py)*.06;banner.style.setProperty('--px',px.toFixed(3));banner.style.setProperty('--py',py.toFixed(3))})();
    }
    const ring=document.createElement('div');ring.className='wow-ring';document.body.appendChild(ring);
    let rx=innerWidth/2,ry=innerHeight/2,mx=rx,my=ry;
    addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;ring.classList.add('on');
      ring.classList.toggle('hot',!!e.target.closest('a,button,.pill,.pbtn,.btn,.evc,[role=button],summary,input,label'))},{passive:true});
    document.addEventListener('pointerleave',()=>ring.classList.remove('on'));
    (function loop(){rx+=(mx-rx)*.18;ry+=(my-ry)*.18;ring.style.transform='translate3d('+rx+'px,'+ry+'px,0)';requestAnimationFrame(loop)})();
  }
})();
