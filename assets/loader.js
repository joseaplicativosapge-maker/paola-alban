/* Loading compartido: se muestra al abrir cualquier página y se oculta cuando cargan imágenes y fuentes */
(function(){
  var L=document.getElementById('loader');
  if(!L){
    L=document.createElement('div');
    L.id='loader';L.setAttribute('role','status');L.setAttribute('aria-label','Cargando');
    L.innerHTML='<div class="lg"><img src="assets/firma-paola-alban.png" alt="Paola Albán"></div><div class="bar"><i id="lbar"></i></div><p>Invierte · Transforma · Gana</p>';
    document.body.insertBefore(L,document.body.firstChild);
  }
  var bar=L.querySelector('.bar i'),t0=performance.now(),imgs=[],done=0,fonts=false,loaded=false,end=false;
  var upd=function(){var p=imgs.length?done/imgs.length*80:80;bar.style.width=Math.min(100,Math.round(p+(fonts?10:0)+(loaded?10:0)))+'%'};
  var finish=function(){
    if(end)return;end=true;bar.style.width='100%';
    setTimeout(function(){L.classList.add('hide');setTimeout(function(){L.remove()},800)},Math.max(0,900-(performance.now()-t0)));
  };
  var chk=function(){if(fonts&&loaded)finish()};
  function collect(){
    imgs=[].slice.call(document.images).filter(function(i){return !i.closest('#loader')&&i.loading!=='lazy'});
    imgs.forEach(function(i){
      var f=function(){done++;upd()};
      i.complete?f():(i.addEventListener('load',f),i.addEventListener('error',f));
    });
    upd();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',collect);else collect();
  (document.fonts?document.fonts.ready:Promise.resolve()).then(function(){fonts=true;upd();chk()});
  if(document.readyState==='complete'){loaded=true}else addEventListener('load',function(){loaded=true;upd();chk()});
  setTimeout(finish,8000); /* seguridad: nunca se queda pegado */
})();

/* Consentimiento global de cookies. Las preferencias se guardan solo en este navegador. */
(function(){
  var KEY='paola-cookie-consent-v1';
  if(!document.body || localStorage.getItem(KEY)) return;

  var style=document.createElement('style');
  style.textContent='\
  .cookie-consent{position:fixed;z-index:9999;left:clamp(16px,3vw,44px);right:clamp(16px,3vw,44px);bottom:clamp(16px,3vw,36px);max-width:760px;margin:auto;padding:22px 24px;background:linear-gradient(135deg,#17130c,#0b0b0b 65%);border:1px solid #d6b25a;border-radius:14px;box-shadow:0 18px 60px #000c,0 0 30px #e8b23022;color:#fff;font-family:Montserrat,system-ui,sans-serif;transform:translateY(24px);opacity:0;transition:transform .45s ease,opacity .45s ease}\
  .cookie-consent.show{transform:none;opacity:1}.cookie-consent h2{font-family:Anton,Impact,sans-serif;font-weight:400;text-transform:uppercase;letter-spacing:.03em;font-size:25px;line-height:1;margin:0 0 9px;color:#f8efb4}.cookie-consent p{margin:0;max-width:670px;font-size:13px;line-height:1.55;color:#eee}.cookie-consent a{color:#f8d66e}.cookie-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:17px}.cookie-actions button{font-family:Anton,Impact,sans-serif;text-transform:uppercase;letter-spacing:.04em;font-size:16px;padding:10px 16px;border-radius:5px;border:1px solid #d6b25a;cursor:pointer}.cookie-accept{background:linear-gradient(100deg,#b8862c,#f8efb4,#c79c3a);color:#1a1200}.cookie-reject,.cookie-settings{background:#171717;color:#f8efb4}.cookie-panel{display:none;margin-top:16px;padding-top:15px;border-top:1px solid #d6b25a66}.cookie-panel.open{display:block}.cookie-choice{display:flex;gap:10px;align-items:flex-start;margin:10px 0;font-size:13px;line-height:1.4}.cookie-choice input{margin-top:3px;accent-color:#d6b25a}.cookie-save{margin-top:4px;background:#f8efb4;color:#1a1200}@media(max-width:560px){.cookie-consent{padding:19px 18px}.cookie-actions button{flex:1 1 auto}.cookie-actions .cookie-settings{flex-basis:100%}}\
  @media(prefers-reduced-motion:reduce){.cookie-consent{transition:none}}';
  document.head.appendChild(style);

  var box=document.createElement('aside');
  box.className='cookie-consent';
  box.setAttribute('role','dialog');
  box.setAttribute('aria-modal','true');
  box.setAttribute('aria-labelledby','cookie-title');
  box.innerHTML='<h2 id="cookie-title">Tu privacidad importa</h2><p>Usamos cookies necesarias para que el sitio funcione y, con tu permiso, cookies analíticas y de marketing para mejorar tu experiencia. Consulta nuestra <a href="cookies.html">Política de Cookies</a>.</p><div class="cookie-actions"><button class="cookie-accept" type="button">Aceptar todas</button><button class="cookie-reject" type="button">Solo necesarias</button><button class="cookie-settings" type="button" aria-expanded="false">Personalizar</button></div><div class="cookie-panel" aria-label="Preferencias de cookies"><label class="cookie-choice"><input type="checkbox" checked disabled> <span><b>Necesarias</b><br>Permiten las funciones básicas del sitio.</span></label><label class="cookie-choice"><input id="cookie-analytics" type="checkbox"> <span><b>Analíticas</b><br>Nos ayudan a entender y mejorar el uso del sitio.</span></label><label class="cookie-choice"><input id="cookie-marketing" type="checkbox"> <span><b>Marketing</b><br>Permiten medir campañas y mostrar contenido relevante.</span></label><button class="cookie-actions cookie-save" type="button">Guardar preferencias</button></div>';
  document.body.appendChild(box);

  function save(preferences){
    localStorage.setItem(KEY,JSON.stringify({necessary:true,analytics:!!preferences.analytics,marketing:!!preferences.marketing,updatedAt:new Date().toISOString()}));
    box.classList.remove('show');
    setTimeout(function(){box.remove()},450);
  }
  box.querySelector('.cookie-accept').onclick=function(){save({analytics:true,marketing:true})};
  box.querySelector('.cookie-reject').onclick=function(){save({analytics:false,marketing:false})};
  box.querySelector('.cookie-settings').onclick=function(){var panel=box.querySelector('.cookie-panel'),open=panel.classList.toggle('open');this.setAttribute('aria-expanded',open)};
  box.querySelector('.cookie-save').onclick=function(){save({analytics:box.querySelector('#cookie-analytics').checked,marketing:box.querySelector('#cookie-marketing').checked})};
  requestAnimationFrame(function(){box.classList.add('show')});
})();
