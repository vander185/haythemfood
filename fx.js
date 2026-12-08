/* Haythem Food — effets & confort client (chargé après app.js, ne modifie pas sa logique) */
(function(){
  'use strict';
  var $=function(s,r){return (r||document).querySelector(s)};
  var LOGO=window.HF_LOGO||'logo.webp';
  var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var special=function(){return !!window.HF_SCREEN||location.hash==='#cuisine'||location.hash==='#file'};
  var TX={
    nores:{fr:'Aucun plat trouvé. Essayez un autre mot.',en:'No dish found. Try another word.',nl:'Geen gerecht gevonden. Probeer een ander woord.'},
    top:{fr:'Remonter',en:'Back to top',nl:'Naar boven'}
  };
  var L=function(k){var l=(typeof lang!=='undefined'&&lang)||'fr';return TX[k][l]||TX[k].fr};

  /* 1. Écran d'accueil avec le logo (1 fois par session, jamais sur cuisine / écran clients)
     Il est posé dès le début de la page (index.html) ; à la fin, le grand logo « s'envole » jusqu'au logo du haut du site. */
  try{
    var sp=document.getElementById('splash');
    if(special()){if(sp)sp.remove();sp=null}
    else if(!sp&&!sessionStorage.getItem('hfsp')){
      sp=document.createElement('div');sp.id='splash';
      sp.innerHTML='<img src="'+LOGO+'" alt=""><i></i>';
      try{sp.style.setProperty('--s0',Math.min(1,200/Math.min(innerHeight*.62,430,innerWidth*.86*1.157)).toFixed(3))}catch(e){}
      document.body.appendChild(sp);
    }
    if(sp){
      sessionStorage.setItem('hfsp','1');
      var im=sp.querySelector('img');
      var fade=function(){sp.classList.add('out');setTimeout(function(){sp.remove()},700*(window.HFT||1))};
      var rm=function(){
        if(sp._out)return;sp._out=1;
        var hl=document.querySelector('.hero .logo'),t=hl&&hl.getBoundingClientRect();
        if(RM||!t||t.height<20||t.bottom<0||t.top>innerHeight||!im.naturalWidth)return fade();
        /* taille réellement dessinée du logo dans l'écran d'accueil (image « contain ») */
        var r=im.getBoundingClientRect(),dh=Math.min(r.height,r.width*im.naturalHeight/im.naturalWidth);
        var dx=(t.left+t.width/2)-(r.left+r.width/2),dy=(t.top+t.height/2)-(r.top+r.height/2),k=t.height/dh;
        document.body.classList.add('spfly');sp.classList.add('fly');
        im.style.transform='translate('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px) scale('+k.toFixed(3)+')';
        setTimeout(function(){document.body.classList.remove('spfly');sp.remove()},820*(window.HFT||1));
      };
      /* le logo grandit seulement quand l'image est prête (sinon l'animation se perd pendant le chargement) */
      var gone=0,go=function(){if(gone)return;gone=1;requestAnimationFrame(function(){requestAnimationFrame(function(){sp.classList.add('go')})});setTimeout(rm,RM?300:1550*(window.HFT||1))};
      if(im.complete&&im.naturalWidth)go();else{im.addEventListener('load',go);im.addEventListener('error',go);setTimeout(go,700)}
      sp.addEventListener('click',rm);
    }
  }catch(e){}

  /* 2. Fond animé : poussière d'or + halos (canvas léger, en pause si l'onglet est caché) */
  if(!RM){
    var cv=document.createElement('canvas');cv.id='fx';cv.setAttribute('aria-hidden','true');
    document.body.insertBefore(cv,document.body.firstChild);
    var cx=cv.getContext('2d'),W=0,H=0,P=[],run=true,dpr=1,scr=0;
    /* pendant le défilement, la poussière d'or est mise en pause (le téléphone n'a plus à redessiner tout l'écran en même temps) */
    addEventListener('scroll',function(){scr=Date.now()+180},{passive:true});
    var size=function(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
      var n=Math.max(18,Math.min(48,Math.round(W/22)));if(LITE())n=Math.min(n,22);
      while(P.length<n)P.push(mk(true));P.length=n};
    var mk=function(init){var big=Math.random()<.18;return{x:Math.random()*W,y:init?Math.random()*H:H+20,
      r:big?2.4+Math.random()*3.2:.7+Math.random()*1.5,vy:-(.12+Math.random()*.38),vx:(Math.random()-.5)*.18,
      a:big?.10+Math.random()*.12:.25+Math.random()*.45,t:Math.random()*6.28,big:big}};
    /* un seul « grain » doré dessiné d'avance, puis simplement recopié (bien plus léger que de recalculer un dégradé par grain à chaque image) */
    var spr=document.createElement('canvas');spr.width=spr.height=64;(function(){var c=spr.getContext('2d'),g=c.createRadialGradient(32,32,0,32,32,32);
      g.addColorStop(0,'rgba(253,240,166,1)');g.addColorStop(.4,'rgba(212,175,55,.5)');g.addColorStop(1,'rgba(212,175,55,0)');c.fillStyle=g;c.fillRect(0,0,64,64)})();
    /* mode léger (vieux iPad…) : la poussière bouge 2× moins souvent, avec moins de grains */
    var LITE=function(){return document.documentElement.classList.contains('lite')},odd=0;
    var frame=function(){
      if(!run)return;if(Date.now()<scr){requestAnimationFrame(frame);return}
      if(LITE()&&(odd^=1)){requestAnimationFrame(frame);return}
      cx.clearRect(0,0,W,H);
      var k=LITE()?2:1;for(var i=0;i<P.length;i++){var p=P[i];p.t+=.012*k;p.x+=(p.vx+Math.sin(p.t)*.15)*k;p.y+=p.vy*k;
        if(p.y<-20||p.x<-20||p.x>W+20){P[i]=mk(false);continue}
        var tw=.6+.4*Math.sin(p.t*2.2),R=p.r*(p.big?5:3);
        cx.globalAlpha=p.a*tw;cx.drawImage(spr,p.x-R,p.y-R,R*2,R*2)}
      cx.globalAlpha=1;requestAnimationFrame(frame)};
    size();addEventListener('resize',size);
    document.addEventListener('visibilitychange',function(){run=!document.hidden;if(run)requestAnimationFrame(frame)});
    requestAnimationFrame(frame);
  }

  /* 2b. Le haut du site hors de l'écran : ses animations décoratives se mettent en pause (fluidité) */
  try{var hero=document.querySelector('.hero');if(hero&&'IntersectionObserver' in window)new IntersectionObserver(function(es){document.body.classList.toggle('hoff',!es[0].isIntersecting)}).observe(hero)}catch(e){}

  /* 3. Mini-logo dans la barre collante (apparaît quand le héros sort de l'écran) */
  var nav=$('.nav'),q=$('#q'),hero=$('.hero');
  if(nav&&q&&hero){
    var row=document.createElement('div');row.className='navrow';
    var mini=document.createElement('img');mini.className='mini';mini.src=LOGO;mini.alt='Haythem Food';
    mini.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'})});
    nav.insertBefore(row,nav.firstChild);row.appendChild(mini);row.appendChild(q);
    if('IntersectionObserver'in window){
      new IntersectionObserver(function(e){nav.classList.toggle('stuck',!e[0].isIntersecting)},{rootMargin:'-60px 0px 0px 0px'}).observe(hero);
    }
  }

  /* 4. Logo dans le pied de page */
  var ft=$('.ft');
  if(ft&&!$('.flogo')){var fi=document.createElement('img');fi.className='flogo';fi.src=LOGO;fi.alt='Haythem Food';fi.loading='lazy';ft.insertBefore(fi,ft.firstChild)}

  /* 5. Catégorie active qui suit le défilement + puces qui se centrent */
  var tick=false,lastK='';
  var spy=function(){
    tick=false;if(document.querySelector('#carte.accm'))return;/* carte en vignettes : c'est luxe.js qui gère la barre (évite un 2e calcul de la page à chaque image) */
    var secs=document.querySelectorAll('main section:not([hidden])');if(!secs.length)return;
    var y=(nav?nav.getBoundingClientRect().bottom:90)+30,cur=secs[0];
    for(var i=0;i<secs.length;i++){if(secs[i].getBoundingClientRect().top<=y+4)cur=secs[i]}
    if(cur.id===lastK)return;lastK=cur.id;
    var chips=document.querySelectorAll('.chip[data-k]'),on=null;
    chips.forEach(function(c){var a=c.dataset.k===cur.id;c.classList.toggle('on',a);if(a)on=c});
    var box=$('#chips');
    if(on&&box){box.scrollTo({left:on.offsetLeft-(box.clientWidth-on.offsetWidth)/2,behavior:'smooth'})}
  };
  addEventListener('scroll',function(){
    if(!tick){tick=true;requestAnimationFrame(spy)}
    var b=$('#totop');if(b)b.classList.toggle('on',scrollY>700);
  },{passive:true});

  /* 6. Bouton « remonter » */
  var tb=document.createElement('button');tb.id='totop';tb.type='button';tb.setAttribute('aria-label',L('top'));tb.textContent='↑';
  tb.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'})});document.body.appendChild(tb);

  /* 7. Recherche : message « aucun résultat » + clavier qui se ferme sur Entrée */
  if(q){
    var nr=document.createElement('p');nr.id='nores';nr.hidden=true;var main=$('#carte');if(main)main.parentNode.insertBefore(nr,main.nextSibling);
    q.addEventListener('input',function(){
      var any=false;document.querySelectorAll('main section').forEach(function(s){if(!s.hidden)any=true});
      nr.textContent=L('nores');nr.hidden=any||!q.value.trim();lastK='';spy();
    });
    q.addEventListener('keydown',function(e){if(e.key==='Enter')q.blur()});
  }

  /* 8. Petit retour tactile à l'ajout d'un plat */
  document.addEventListener('click',function(e){
    var x=e.target.closest&&e.target.closest('[data-x]');
    if(x&&navigator.vibrate&&/^(inc|done|dec)/.test(x.dataset.x))navigator.vibrate(10);
  },true);

  /* 9. Sécurité logo : si l'image configurée est introuvable ou vide, on remet logo.webp */
  ['.hero .logo','.mini','.flogo','#splash img'].forEach(function(sel){
    var im=$(sel);if(!im)return;
    var fix=function(){if(!im.dataset.fb){im.dataset.fb='1';im.src=LOGO}};
    im.addEventListener('error',fix);
    if(im.complete&&im.naturalWidth===0&&im.getAttribute('src'))fix();
  });
})();
