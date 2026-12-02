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
