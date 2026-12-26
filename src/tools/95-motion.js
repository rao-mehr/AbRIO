/* ---------- Bewegung: Pill glide, Search expand, Velocity tilt, Button to progress ---------- */
function motionOff(){return document.documentElement.dataset.anim==='aus'||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);}

/* 4) Tab pill glide: Auswahlfeld gleitet zum neuen Tab (auch über das Neuzeichnen der Seite hinweg) */
var PILL={};
function glideInit(){
  document.querySelectorAll('#view .syn:not(.ksec), #view .dseg').forEach(function(box){
    if(box.querySelector('.pill'))return;
    var f=box.querySelector('[data-set],[data-syn],[data-d]');
    var key=(box.classList.contains('dseg')?'dseg':(f&&f.dataset.set?'set-'+f.dataset.set:'syn'));
    var on=box.querySelector('.on,[aria-pressed="true"]');if(!on)return;
    box.classList.add('gl');
    var pill=document.createElement('span');pill.className='pill';pill.setAttribute('aria-hidden','true');box.insertBefore(pill,box.firstChild);
    var nl=on.offsetLeft,nw=on.offsetWidth,old=PILL[key];
    pill.style.left=nl+'px';pill.style.width=nw+'px';
    if(old&&Date.now()-old.t<1800&&(old.l!==nl||old.w!==nw)&&!motionOff()){
      pill.style.left=old.l+'px';pill.style.width=old.w+'px';pill.style.transition='none';
      void pill.offsetWidth;
      pill.style.transition='left .14s ease-out,width .14s ease-out';
      pill.style.left=nl+'px';pill.style.width=nw+'px';
    }
    PILL[key]={l:nl,w:nw,t:Date.now()};
  });
}
(function(){var v=document.getElementById('view');if(v&&window.MutationObserver)new MutationObserver(function(){glideInit();}).observe(v,{childList:true});glideInit();})();

/* 8) Search expand: Suche weitet sich beim Fokus, "Abbrechen" gleitet ein */
(function(){
  var q=document.getElementById('q'),sb=q&&q.parentNode,hd=document.getElementById('hdr');if(!q||!sb||!hd)return;
  var cx=document.createElement('button');cx.type='button';cx.className='qcancel';cx.id='qcancel';cx.textContent='Abbrechen';cx.tabIndex=-1;sb.appendChild(cx);
  var T=null;
  function open(){clearTimeout(T);hd.classList.add('searching');cx.tabIndex=0;}
  function close(){T=setTimeout(function(){if(document.activeElement===q||document.activeElement===cx)return;if(!q.value){hd.classList.remove('searching');cx.tabIndex=-1;}},160);}
  q.addEventListener('focus',open);q.addEventListener('blur',close);cx.addEventListener('blur',close);
  cx.addEventListener('click',function(){q.value='';q.dispatchEvent(new Event('input',{bubbles:true}));q.blur();hd.classList.remove('searching');cx.tabIndex=-1;});
})();

/* 9) Velocity tilt: nur wenige Karten kippen leicht mit der Scrollgeschwindigkeit (nicht die langen Listen: zu teuer) */
(function(){
  var tilt=0,lastY=window.pageYOffset||0,lastT=performance.now(),raf=0,els=[];
  function setT(v){var t=v===0?'':'skewY('+v.toFixed(2)+'deg)';for(var i=0;i<els.length;i++)els[i].style.transform=t;}
  function decay(){tilt*=.84;if(Math.abs(tilt)<.04){tilt=0;setT(0);raf=0;els=[];return;}setT(tilt);raf=requestAnimationFrame(decay);}
  window.addEventListener('scroll',function(){
    if(motionOff())return;var now=performance.now(),y=window.pageYOffset||0,dt=now-lastT;if(dt<12)return;
    var v=(y-lastY)/dt;lastY=y;lastT=now;if(Math.abs(v)<.4&&!raf)return;
    if(!raf)els=Array.prototype.slice.call(document.querySelectorAll('#view .sitchip,#view .synchip,#view .qa,#view .qsrc'));
    if(!els.length)return;
    var target=Math.max(-1,Math.min(1,v/2.6))*1.0;tilt+=(target-tilt)*.35;setT(tilt);if(!raf)raf=requestAnimationFrame(decay);
  },{passive:true});
})();

/* 6) Button to progress: Schaltfläche wird zum Fortschrittsbalken (Update-Prüfung) */
function bindUpd(btn){
  if(!btn)return;var fill=btn.querySelector('.pgb-f'),lab=btn.querySelector('.pgb-l'),busy=false,found=null;
  function setP(p){fill.style.width=p+'%';}
  function finish(text,cls,pct){btn.classList.remove('busy');btn.classList.add(cls||'ok');lab.textContent=text;setP(pct==null?100:pct);busy=false;}
  btn.addEventListener('click',function(){
    if(busy)return;
    if(found){btn.classList.add('busy');lab.textContent='';busy=true;setP(40);
      var done=function(){location.reload();};
      if(!('caches' in window))return done();
      caches.keys().then(function(keys){return Promise.all(keys.filter(function(k){return k.indexOf('abrio')===0;}).map(function(k){
        return caches.open(k).then(function(c){var mk=function(){return new Response(found.txt,{headers:{'Content-Type':'text/html; charset=utf-8'}});};return Promise.all([c.put('./',mk()),c.put('./index.html',mk())]);});}));}).then(function(){setP(100);setTimeout(done,260);},done);
      return;}
    btn.className='set-btn pgb busy';lab.textContent='';busy=true;setP(8);
    var p=8,tm=setInterval(function(){p+=(88-p)*.12;setP(p);},90);
    var off=!navigator.onLine||location.protocol==='file:';
    var t0=Date.now();var wait=function(v){return new Promise(function(res){setTimeout(function(){res(v);},Math.max(0,750-(Date.now()-t0)));});};
    (off?Promise.reject():fetch('index.html?fresh='+Date.now(),{cache:'no-store'})).then(function(r){return r.ok?r.text():Promise.reject();}).then(wait).then(function(txt){
      clearInterval(tm);var m=txt.match(/APP_VERSION='([0-9.]+)'/);
      if(m&&window.vnewer(m[1],window.APP_VERSION)){found={txt:txt,v:m[1]};finish('Version '+m[1]+' verfügbar – tippen zum Aktualisieren','new',100);}
      else finish('Aktuell · Version '+window.APP_VERSION,'ok',100);
    }).catch(function(){clearInterval(tm);finish(off?'Offline – Prüfung nicht möglich':'Nicht prüfbar','err',100);setTimeout(function(){btn.className='set-btn pgb';lab.textContent='Auf Update prüfen';setP(0);},2600);});
  });
}
