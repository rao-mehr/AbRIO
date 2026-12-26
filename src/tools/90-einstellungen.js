/* ---------- Einstellungen-Seite ---------- */
var SETOPT=[
  {k:'theme',t:'Darstellung',o:[['auto','Automatisch'],['light','Hell'],['dark','Dunkel']],h:'Automatisch folgt der Einstellung des Geräts.'},
  {k:'font',t:'Schriftgröße',o:[['1','Normal'],['1.1','Groß'],['1.2','Sehr groß']]},
  {k:'start',t:'Startseite',o:[['suche','Suche'],['tools','Tools']]},
  {k:'syn',t:'Standard-Syndrom beim Öffnen eines Erregers',o:[['PJI','PJI'],['FRI','FRI'],['SA','SA'],['SI','SI']]},
  {k:'vanco',t:'Vancomycin-Monitoring',o:[['auc','AUC 400–600'],['tal','Talspiegel 15–20']],h:'AUC: IDSA/ASHP 2020. Talspiegel: so in den PRO-IMPLANT Pocket Guides.'},
  {k:'ebjis',t:'PJI-Diagnose rechnen nach',o:[['orig','EBJIS 2021'],['pif','PIF v11 (modifiziert)']],h:'PIF v11: „wahrscheinlich“ schon ab 2 Kriterien, auch Klinik + CRP.'},
  {k:'unit',t:'Kreatinin-Einheit',o:[['mgdl','mg/dl'],['umol','µmol/l']]}
];
function settings(){LAST=settings;CURTOOL=null;setActiveTab('Einstellungen');go('#/einstellungen');
  var h='<div class="pg-h"><div class="pg-t">Einstellungen</div><div class="pg-s">Gespeichert auf diesem Gerät</div></div>';
  h+='<div class="acc setl">'+SETOPT.map(function(x){
    return '<div class="set-r"><div class="set-t">'+x.t+'</div>'+(x.h?'<div class="set-h">'+x.h+'</div>':'')
      +'<div class="syn set-seg">'+x.o.map(function(o){var on=String(SET[x.k])===o[0];return '<button class="stab'+(on?' on':'')+'" data-set="'+x.k+'" data-v="'+o[0]+'" aria-pressed="'+on+'">'+o[1]+'</button>';}).join('')+'</div></div>';}).join('')+'</div>';
  h+='<div class="recent-h tl-gh">Ansicht</div><div class="acc setl">'+[['dens','kompakt','Kompakte Listen','Niedrigere Zeilen, mehr Einträge pro Bildschirm (unter 44 px).'],['skin','soft','Soft-Design','Weiche, plastische Oberfläche mit Schatten statt Linien (Kontrast der Ränder geringer).'],['anim','aus','Animationen aus','Schaltet alle Bewegungen der App ab.']].map(function(x){var on=SET[x[0]]===x[1];
    return '<div class="set-r tg-r"><div class="tg-t"><div class="set-t">'+x[2]+'</div><div class="set-h">'+x[3]+'</div></div><button class="tg'+(on?' on':'')+'" role="switch" aria-checked="'+on+'" aria-label="'+x[2]+'" data-tg="'+x[0]+'" data-on="'+x[1]+'"><span class="tg-k"></span></button></div>';}).join('')+'</div>';
  h+='<div class="recent-h tl-gh">Daten</div><div class="acc">'
    +'<button class="set-btn pgb" id="updBtn"><span class="pgb-f"></span><span class="pgb-l">Auf Update prüfen</span></button>'
    +'<button class="set-btn hold" data-clr="fav" aria-describedby="holdHint"><span class="hold-f"></span><span class="hold-l">Favoriten löschen · halten <span>'+FAV.length+'</span></span></button>'
    +'<button class="set-btn hold" data-clr="rec" aria-describedby="holdHint"><span class="hold-f"></span><span class="hold-l">Verlauf löschen · halten <span>'+RECENT.length+'</span></span></button>'
    +'<button class="set-btn hold" data-clr="all" aria-describedby="holdHint"><span class="hold-f"></span><span class="hold-l">Alle Einstellungen zurücksetzen · halten</span></button></div><div class="set-h" id="holdHint" style="padding:6px 16px 0">Zum Bestätigen die Schaltfläche etwa eine Sekunde gedrückt halten (Leertaste oder Eingabe bei Tastatur).</div>'
    +'<div class="tl-foot">Version {{VERSION}} · Copyright, Datengrundlage und Evidenz unter <button class="lnk" id="toInfo2">Info</button>.</div>';
  var v=document.getElementById('view');v.innerHTML=h;window.scrollTo(0,0);
  v.querySelectorAll('[data-set]').forEach(function(b){b.addEventListener('click',function(){
    var k=b.dataset.set;SET[k]=b.dataset.v;saveSet();
    if(k==='theme')setTheme(effTheme());if(k==='font')applyFont();if(k==='dens')applyDens();if(k==='unit'){LG.ren.unit=SET.unit;LG.ren.scr='';}
    settings();});});
  v.querySelectorAll('[data-tg]').forEach(function(b){b.addEventListener('click',function(){var k=b.dataset.tg,on=b.dataset.on,off=SETDEF[k];
    SET[k]=(SET[k]===on)?off:on;saveSet();if(k==='dens')applyDens();if(k==='anim')applyAnim();if(k==='skin')applySkin();
    var isOn=SET[k]===on;b.classList.toggle('on',isOn);b.setAttribute('aria-checked',isOn);b.classList.remove('sq');void b.offsetWidth;b.classList.add('sq');});});
  v.querySelectorAll('[data-clr]').forEach(function(b){var T=null,R=null,t0=0,HOLD=1100,lab=b.querySelector('.hold-l'),fill=b.querySelector('.hold-f');
    function run(){var c=b.dataset.clr;
      if(c==='fav'){FAV=[];try{localStorage.setItem('ari_fav','[]');}catch(e){}}
      else if(c==='rec'){RECENT=[];try{localStorage.setItem('ari_recent','[]');}catch(e){}}
      else{for(var k in SETDEF)SET[k]=SETDEF[k];saveSet();applyFont();applyDens();applyAnim();applySkin();setTheme(effTheme());LG.ren.unit=SET.unit;}
      if(navigator.vibrate)try{navigator.vibrate(18);}catch(e){}
      lab.textContent='Erledigt';b.classList.add('done');setTimeout(settings,650);}
    function tick(){var p=Math.min(1,(performance.now()-t0)/HOLD);fill.style.width=(p*100)+'%';if(p>=1){stop(true);run();}else R=requestAnimationFrame(tick);}
    function start(){if(T||b.classList.contains('done'))return;t0=performance.now();T=1;b.classList.add('holding');R=requestAnimationFrame(tick);}
    function stop(ok){if(R)cancelAnimationFrame(R);R=null;T=null;b.classList.remove('holding');if(!ok){fill.style.width='0%';}}
    b.addEventListener('pointerdown',function(e){if(e.button>0)return;try{b.setPointerCapture(e.pointerId);}catch(x){}start();});
    ['pointerup','pointercancel','pointerleave'].forEach(function(n){b.addEventListener(n,function(){if(T)stop(false);});});
    b.addEventListener('contextmenu',function(e){e.preventDefault();});
    b.addEventListener('keydown',function(e){if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();start();}});
    b.addEventListener('keyup',function(e){if(e.key===' '||e.key==='Enter'){if(T)stop(false);}});
    b.addEventListener('click',function(){if(b.classList.contains('done'))return;b.classList.remove('nudge');void b.offsetWidth;b.classList.add('nudge');});
  });
  bindUpd(document.getElementById('updBtn'));
  var ti=document.getElementById('toInfo2');if(ti)ti.addEventListener('click',info);
}
LG.ren.unit=SET.unit;
