/* Gallery page behaviour (menu, search, animations, page features). Runs after the page markup is on screen. */

document.documentElement.classList.add('js');
(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Loader (AJ Designs pattern) ---------- */
  var loader=document.getElementById('loader'), count=document.getElementById('ld-count');
  var p=0, done=false;
  var ldCur=0, ldTgt=0, ldRaf=0;
  function ldPaint(){ var r=document.getElementById('ldRing'), l=document.getElementById('ldLiquid'), d=document.getElementById('ldDot'); if(r) r.style.strokeDashoffset=String(100-ldCur); if(l) l.setAttribute('transform','translate(0 '+(94-66*ldCur/100).toFixed(2)+')'); if(d) d.setAttribute('transform','rotate('+(3.6*ldCur).toFixed(2)+' 60 60)'); }
  function ldTick(){ ldCur+= (ldTgt-ldCur)*0.12; if(Math.abs(ldTgt-ldCur)<0.05) ldCur=ldTgt; ldPaint(); ldRaf= ldCur!==ldTgt ? requestAnimationFrame(ldTick) : 0; }
  function setP(v){ ldTgt=v; if(!ldRaf) ldRaf=requestAnimationFrame(ldTick); }

  function reveal(){ if(done) return; done=true; setP(100); count.textContent='100';
    setTimeout(function(){ loader.classList.add('leaving'); document.body.classList.add('revealed');
      setTimeout(function(){ loader.classList.add('gone'); }, 650); }, reduce?0:520); }
  var iv=setInterval(function(){ p=Math.min(p+Math.random()*8+3, 92); setP(p); count.textContent=String(Math.round(p)).padStart(3,'0'); }, 120);
  if(document.documentElement.classList.contains('seen')){ clearInterval(iv); done=true; loader.classList.add('gone'); requestAnimationFrame(function(){ document.body.classList.add('revealed'); }); }
  else { (document.readyState==='complete'?function(f){f();}:function(f){window.addEventListener('load',f);})(function(){ setTimeout(function(){ clearInterval(iv); reveal(); }, reduce?0:700); });
  setTimeout(function(){ clearInterval(iv); reveal(); }, 3200); }

  /* ---------- Header shadow ---------- */
  var hdr=document.getElementById('hdr');
  addEventListener('scroll', function(){ hdr.classList.toggle('scrolled', scrollY>10); }, {passive:true});

  /* ---------- Marquees ---------- */
  function fillMarq(id, words){ var el=document.getElementById(id); if(!el) return; var s=words.map(function(w){return '<span class="w">'+w+'</span><span class="d"></span>';}).join(''); el.innerHTML=s+s; }
  fillMarq('strip',['Since 1978','300 members','From 6 to 300','Learn together','Serve the district','Tirunelveli']);
  fillMarq('fmarq',['Healthy smiles, Tirunelveli','Learn together','Serve the district','Since 1978']);

  /* ---------- Reveal on scroll (AJ Designs pattern) ---------- */
  var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ var el=e.target; el.style.transitionDelay=(el.dataset.delay||0)+'s'; el.classList.add('in'); io.unobserve(el);} }); }, {threshold:.15, rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });


  /* ---------- Count-up ---------- */
  var cio=new IntersectionObserver(function(es){ es.forEach(function(e){ if(!e.isIntersecting) return; cio.unobserve(e.target);
    var el=e.target, to=+el.dataset.count, t0=performance.now(), dur=reduce?1:1600;
    (function step(t){ var k=Math.min(1,(t-t0)/dur); k=1-Math.pow(1-k,3); el.textContent=Math.round(to*k).toLocaleString('en-IN'); if(k<1) requestAnimationFrame(step); })(t0);
  }); }, {threshold:.5});
  document.querySelectorAll('[data-count]').forEach(function(el){ cio.observe(el); });

  /* ---------- Drawer ---------- */
  var drawer=document.getElementById('drawer'), scrim=document.getElementById('scrim'), mb=document.getElementById('menuBtn');
  function setMenu(o){ drawer.classList.toggle('open',o); scrim.classList.toggle('open',o); drawer.setAttribute('aria-hidden',String(!o)); mb.setAttribute('aria-expanded',String(o)); if(o) document.getElementById('menuClose').focus(); else mb.focus(); }
  mb.addEventListener('click', function(){ setMenu(true); });
  document.getElementById('menuClose').addEventListener('click', function(){ setMenu(false); });
  scrim.addEventListener('click', function(){ setMenu(false); });
  addEventListener('keydown', function(e){ if(e.key==='Escape' && drawer.classList.contains('open')) setMenu(false); });

  /* ---------- Search dialog ---------- */
  var dlg=document.getElementById('searchDialog');
  document.querySelectorAll('[data-search-open]').forEach(function(b){ b.addEventListener('click', function(){ if(dlg.showModal){ dlg.showModal(); document.getElementById('siteSearch').focus(); } }); });
  dlg.querySelectorAll('[data-search-close]').forEach(function(b){ b.addEventListener('click', function(){ dlg.close(); }); });
  dlg.addEventListener('click', function(e){ if(e.target===dlg) dlg.close(); });

  /* ---------- Toast + links between preview pages ---------- */
  var toast=document.getElementById('toast'), tt;
  function say(m){ toast.textContent=m; toast.classList.add('show'); clearTimeout(tt); tt=setTimeout(function(){ toast.classList.remove('show'); }, 2600); }
  
  function bindSoon(root){ root.querySelectorAll('[data-soon]').forEach(function(a){ if(a._s) return; a._s=1; a.addEventListener('click', function(e){ e.preventDefault(); if(drawer.classList.contains('open')) setMenu(false); if(dlg.open) dlg.close(); say(a.dataset.soon); }); }); }
  bindSoon(document);
  /* ---------- Gallery v3: event cards (from gallery-data.js, built by build_gallery.py) open their photographs in a viewer ---------- */

  /* Hero stack: 4 random events each time the page opens (cover photo + the event's exact title on the front card) */
  (function(){
    var figs=document.querySelectorAll('.stack-stage .ph-p figure'), al=((window.IDA_GALLERY||{}).albums||[]).filter(function(a){return a.photos&&a.photos.length;});
    var pick=al.slice();
    for(var i=pick.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=pick[i];pick[i]=pick[j];pick[j]=t;}
    figs.forEach(function(fg,k){
      var img=fg.querySelector('img'), cap=fg.querySelector('figcaption'), a=pick[k];
      img.onerror=function(){ img.onerror=null; img.src=img.getAttribute('data-fb'); if(cap) cap.textContent=cap.getAttribute('data-fbc'); };
      if(a){ img.src='/assets/gallery/'+a.photos[0][0]+'.jpg'; if(cap) cap.textContent=a.title; }
      else { img.src=img.getAttribute('data-fb'); if(cap) cap.textContent=cap.getAttribute('data-fbc'); }
    });
  })();
  var DATA=window.IDA_GALLERY||{albums:[]}, PH='/assets/gallery/', GP='/assets/gp/';
  /* photos are packed per event (the site host allows a limited number of files); a pack is fetched once and sliced */
  var PK={}, PU={};
  function pack(u){ return PK[u]||(PK[u]=fetch(u).then(function(r){ if(!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).catch(function(e){ delete PK[u]; throw e; })); }
  function purl(a,j,full){ var p=a.photos[j]; if(!p) return Promise.reject(); var id=p[0]+(full?'':'~t'); if(PU[id]) return Promise.resolve(PU[id]);
    return pack(GP+a.key+(full?'-'+p[3]:'-t')+'.wasm').then(function(b){ var o=full?p[4]:p[6], l=full?p[5]:p[7];
      return PU[id]=URL.createObjectURL(new Blob([b.slice(o,o+l)],{type:p[8]==='w'?'image/webp':'image/jpeg'})); }); }
  var CAT={cde:'CDE programme',camp:'Community programme',sport:'Sports meet',meet:'Branch meeting'};
  var CATS={cde:'CDE programmes',camp:'Community programmes',sport:'Sports meets',meet:'Branch meetings'};
  var MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  var MOL=['January','February','March','April','May','June','July','August','September','October','November','December'];
  function fmt(d){ if(!d) return ''; var p=d.split('-'); return p[1]?MO[+p[1]-1]+' '+p[0]:p[0]; }
  function esc(t){ return String(t).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  var AB={}, total=0;
  DATA.albums.forEach(function(a,i){ AB[a.key]=a; a.n=a.photos.length; a.i=i; total+=a.n;
    var p=(a.date||'').split('-'); a.hay=[a.title,a.place,a.about,CAT[a.category],CATS[a.category],fmt(a.date),p[1]?MOL[+p[1]-1]:''].join(' ').toLowerCase(); });
  var dated=DATA.albums.filter(function(a){ return a.date; }).map(function(a){ return +a.date.slice(0,4); });
  document.getElementById('gcTotal').textContent=total;
  document.getElementById('gcDesc').textContent=DATA.albums.length+' events'+(dated.length?' · '+Math.min.apply(0,dated)+' to '+Math.max.apply(0,dated):'');
  function broken(img){ img.onerror=function(){ (img.closest('.avp')||img.closest('.alb-c')||img.parentNode).classList.add('broken'); }; }

  /* ---- event cards: filter chips + search + sort, all in this one section ---- */
  var FIRST=8, cur='all', open=false, list=[];
  var ag=document.getElementById('albumGrid'), albMore=document.getElementById('albMore'), cnt=document.getElementById('gaCount');
  var q=document.getElementById('gaq'), sortSel=document.getElementById('gaSort');
  var bar=document.querySelector('.ga-bar .chips-f'), glow=bar.querySelector('.fglow');
  function moveGlow(btn){ if(!btn){ glow.classList.add('none'); return; } glow.classList.remove('none'); glow.style.width=btn.offsetWidth+'px'; glow.style.transform='translate('+btn.offsetLeft+'px,'+btn.offsetTop+'px)'; glow.style.height=btn.offsetHeight+'px'; }
  function mark(){ bar.querySelectorAll('.fchip').forEach(function(c){ var on=c.dataset.f===cur; c.classList.toggle('on',on); c.setAttribute('aria-pressed',String(on)); }); moveGlow(bar.querySelector('.fchip.on')); }
  function byDate(x,y,old){ var dx=x.date||'', dy=y.date||''; if(dx===dy) return x.i-y.i; if(!dx) return 1; if(!dy) return -1; return old?(dx<dy?-1:1):(dx<dy?1:-1); }
  function card(a,i){ var when=fmt(a.date)||'Date to be added';
    return '<button class="alb'+(i>=FIRST?' extra':'')+'" type="button" data-al="'+a.key+'" aria-haspopup="dialog" style="animation-delay:'+((i%FIRST)*.05)+'s"><span class="alb-c"><img src="'+PH+a.photos[0][0]+'.jpg" loading="lazy" alt=""><span class="ct">'+a.n+' photos</span><span class="go" aria-hidden="true"><svg><use href="#i-arrow"/></svg></span></span><p class="when">'+CAT[a.category]+' · '+when+'</p><h3>'+esc(a.title)+'</h3>'+(a.place?'<p>'+esc(a.place)+'</p>':'')+'</button>'; }
  function render(){ var raw=q.value.trim(), s=raw.toLowerCase(), so=sortSel.value, words=s.split(/\s+/).filter(Boolean);
    list=DATA.albums.filter(function(a){ return (cur==='all'||a.category===cur) && words.every(function(w){ return a.hay.indexOf(w)>-1; }); });
    list.sort(function(x,y){ if(so==='az') return x.title.localeCompare(y.title); if(so==='most') return y.n-x.n || byDate(x,y); return byDate(x,y,so==='old'); });
    var n=list.reduce(function(t,a){ return t+a.n; },0);
    cnt.innerHTML='<b>'+list.length+'</b> '+(list.length===1?'event':'events')+' · '+n+' photographs'+(cur!=='all'?' · '+CATS[cur]:'')+(raw?' matching “'+esc(raw)+'”':'');
    if(!DATA.albums.length){ ag.innerHTML='<div class="ga-empty"><b>Photographs are on their way</b>Event photographs will appear here soon.</div>'; albMore.parentNode.hidden=true; return; }
    if(!list.length){ ag.innerHTML='<div class="ga-empty"><b>No events match that search</b>Try an event name like “Aadukalam”, a place, or a year like “2023”.<br><button type="button" id="gaReset">Clear search and filters</button></div>';
      document.getElementById('gaReset').onclick=function(){ q.value=''; cur='all'; mark(); render(); q.focus(); }; albMore.parentNode.hidden=true; return; }
    ag.classList.toggle('open',open);
    ag.innerHTML=list.map(card).join('');
    ag.querySelectorAll('.alb-c img').forEach(broken);
    albMore.parentNode.hidden = list.length<=FIRST;
    albMore.setAttribute('aria-expanded',String(open));
    albMore.querySelector('.lbl').textContent=open?'Show fewer events':'Show all '+list.length+' events';
    albMore.querySelector('.orb').innerHTML=open?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>':'<svg><use href="#i-plus"/></svg>';
  }
  bar.querySelectorAll('.fchip').forEach(function(c){ c.addEventListener('click', function(){ cur=c.dataset.f; mark(); render(); }); });
  var qt; q.addEventListener('input', function(){ clearTimeout(qt); qt=setTimeout(render,160); });
  sortSel.addEventListener('change', render);
  albMore.addEventListener('click', function(){ open=!open; render();
    if(open){ var n=ag.querySelectorAll('.alb')[FIRST]; if(n) n.focus({preventScroll:true}); } else document.getElementById('albums').scrollIntoView({behavior:'auto'}); });
  addEventListener('resize', function(){ moveGlow(bar.querySelector('.fchip.on')); });
  if(document.fonts) document.fonts.ready.then(function(){ moveGlow(bar.querySelector('.fchip.on')); });
  /* warm up the first photos as soon as a finger or pointer lands on a card, so the viewer opens full */
  var warm={};
  function prefetch(k){ if(warm[k]||!AB[k]) return; warm[k]=1; purl(AB[k],0,false).catch(function(){ warm[k]=0; }); }
  ag.addEventListener('pointerover', function(e){ var b=e.target.closest('.alb'); if(b) prefetch(b.dataset.al); });
  ag.addEventListener('touchstart', function(e){ var b=e.target.closest('.alb'); if(b) prefetch(b.dataset.al); },{passive:true});

  /* ---- event viewer: opens in place, so the page never jumps ---- */
  var av=document.getElementById('av'), avIn=document.getElementById('avIn'), avG=document.getElementById('avG');
  var avP=document.getElementById('avP'), avN=document.getElementById('avN'), curA=null, opener=null, pushed=false;
  function seq(){ return list.length&&list.some(function(a){ return a===curA; }) ? list : DATA.albums; }
  function fill(a){ curA=a;
    document.getElementById('avT').textContent=a.title;
    document.getElementById('avM').textContent=[CAT[a.category],fmt(a.date)||'Date to be added',a.place,a.n+' photos'].filter(Boolean).join(' · ');
    document.getElementById('avA').textContent=a.about||'';
    avG.innerHTML=a.photos.map(function(p,j){ return '<button class="avp" type="button" data-k="'+j+'" style="animation-delay:'+(Math.min(j,11)*.03)+'s" aria-label="Open photograph '+(j+1)+' of '+a.n+'"><img width="'+p[1]+'" height="'+p[2]+'" decoding="async" alt=""></button>'; }).join('');
    avG.querySelectorAll('img').forEach(function(im,j){ broken(im); purl(a,j,false).then(function(u){ if(curA===a) im.src=u; },function(){ if(curA===a) im.closest('.avp').classList.add('broken'); }); });
    var L=seq(), i=L.indexOf(a), pa=L[i-1], na=L[i+1];
    avP.hidden=!pa; avN.hidden=!na;
    if(pa) avP.querySelector('b').textContent=pa.title;
    if(na) avN.querySelector('b').textContent=na.title;
    avIn.scrollTop=0; }
  function openView(k, fromLoad){ var a=AB[k]; if(!a||!av.showModal) return;
    fill(a);
    if(!av.open){ opener=fromLoad?null:document.activeElement; av.showModal(); document.documentElement.classList.add('av-lock'); }
    try{ if(fromLoad){ pushed=false; } else if(!pushed){ history.pushState({av:1},'','#album='+k); pushed=true; } else history.replaceState({av:1},'','#album='+k); }catch(e){}
    document.getElementById('avX').focus({preventScroll:true}); }
  function closeView(){ if(av.open) av.close(); }
  av.addEventListener('close', function(){ document.documentElement.classList.remove('av-lock');
    try{ if(pushed){ pushed=false; history.back(); } else if(/album=/.test(location.hash)) history.replaceState(null,'',location.pathname+location.search); }catch(e){}
    if(opener&&document.contains(opener)) opener.focus({preventScroll:true});
    else { var c=ag.querySelector('[data-al="'+(curA&&curA.key)+'"]'); if(c) c.focus({preventScroll:true}); } });
  /* the phone's back button closes the viewer instead of leaving the page */
  addEventListener('popstate', function(){ if(av.open){ pushed=false; av.close(); } });
  ag.addEventListener('click', function(e){ var b=e.target.closest('.alb'); if(b) openView(b.dataset.al); });
  document.getElementById('avX').onclick=closeView;
  av.addEventListener('click', function(e){ if(e.target===av) closeView(); });
  avP.onclick=function(){ var L=seq(); openView(L[L.indexOf(curA)-1].key); };
  avN.onclick=function(){ var L=seq(); openView(L[L.indexOf(curA)+1].key); };

  /* ---- lightbox: one photograph large, on top of the viewer ---- */
  var lb=document.getElementById('lb'), li=0, lbFrom=null;
  function show(k){ var a=curA, N=a.n; li=(k+N)%N; var p=a.photos[li], im=document.getElementById('lbImg');
    im.style.animation='none'; im.offsetWidth; im.style.animation='';
    var t=PU[p[0]+'~t']; if(t) im.src=t; else im.removeAttribute('src');
    purl(a,li,true).then(function(u){ if(curA===a&&a.photos[li]===p) im.src=u; },function(){});
    im.alt='Photograph '+(li+1)+' of '+N+' from '+a.title;
    document.getElementById('lbT').textContent=a.title;
    document.getElementById('lbM').textContent=[CAT[a.category],fmt(a.date),a.place].filter(Boolean).join(' · ');
    document.getElementById('lbN').textContent=String(li+1).padStart(2,'0')+' / '+String(N).padStart(2,'0');
    [li+1,li-1].forEach(function(n){ purl(a,(n+N)%N,true).catch(function(){}); }); }
  avG.addEventListener('click', function(e){ var b=e.target.closest('.avp'); if(!b||!lb.showModal) return; lbFrom=b; show(+b.dataset.k); lb.showModal(); });
  document.getElementById('lbX').onclick=function(){ lb.close(); };
  document.getElementById('lbP').onclick=function(){ show(li-1); };
  document.getElementById('lbNx').onclick=function(){ show(li+1); };
  lb.addEventListener('click', function(e){ if(e.target===lb||e.target.classList.contains('lb-fig')||e.target.classList.contains('lb-in')) lb.close(); });
  lb.addEventListener('keydown', function(e){ if(e.key==='ArrowLeft') show(li-1); if(e.key==='ArrowRight') show(li+1); });
  lb.addEventListener('close', function(){ if(lbFrom) lbFrom.focus({preventScroll:true}); });
  var sx=null; lb.addEventListener('touchstart', function(e){ sx=e.touches[0].clientX; },{passive:true});
  lb.addEventListener('touchend', function(e){ if(sx===null) return; var dx=e.changedTouches[0].clientX-sx; if(Math.abs(dx)>50) show(li+(dx<0?1:-1)); sx=null; });

  mark(); render();
  /* links from Home (/gallery#album=key) open that event straight away */
  var h0=(location.hash.match(/album=([\w-]+)/)||[])[1];
  if(h0&&AB[h0]) openView(h0,true);
  addEventListener('hashchange', function(){ var k=(location.hash.match(/album=([\w-]+)/)||[])[1]; if(k&&AB[k]&&!(av.open&&curA===AB[k])) openView(k,true); });

})();

;

/* ---------- Hero parallax: scroll + pointer depth (AJ Designs motion, re-tuned) ---------- */
(function(){
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var hero=document.getElementById('top'), els=[].slice.call(hero.querySelectorAll('[data-depth],[data-px]'));
  var mx=0,my=0,tx=0,ty=0,sy=0,raf=0, fine=matchMedia('(pointer:fine)').matches;
  function tick(){ raf=0; mx+=(tx-mx)*.08; my+=(ty-my)*.08;
    if(sy>hero.offsetHeight*1.2) return;
    els.forEach(function(el){ var d=+el.dataset.depth||0, p=+el.dataset.px||0;
      el.style.transform='translate3d('+(-mx*p).toFixed(1)+'px,'+(sy*d - my*p).toFixed(1)+'px,0)'; });
    if(Math.abs(tx-mx)>.002||Math.abs(ty-my)>.002) raf=requestAnimationFrame(tick);
  }
  function kick(){ if(!raf) raf=requestAnimationFrame(tick); }
  addEventListener('scroll',function(){ sy=scrollY; kick(); },{passive:true});
  if(fine) hero.addEventListener('pointermove',function(e){ var r=hero.getBoundingClientRect(); tx=(e.clientX-r.left)/r.width-.5; ty=(e.clientY-r.top)/r.height-.5; kick(); });
  hero.addEventListener('pointerleave',function(){ tx=ty=0; kick(); });
  kick();
})();

;

(function(){ /* QA fix: shorter search placeholders on small phones */
  function ph(){ var s=window.innerWidth<480; [['dq','Search name, specialty, area'],['hq','Search name, specialty, area']].forEach(function(p){ var e=document.getElementById(p[0]); if(!e) return; if(!e.dataset.ph) e.dataset.ph=e.placeholder; e.placeholder=s?p[1]:e.dataset.ph; }); }
  ph(); window.addEventListener('resize',ph,{passive:true});
})();

;
/* Site search (QA Dec 23): pages, gallery events and member dentists */
(function(){var inp=document.getElementById('siteSearch');if(!inp)return;var body=inp.closest('dialog').querySelector('.s-body');var box=document.createElement('div');box.className='s-res';box.setAttribute('aria-live','polite');body.insertBefore(box,body.firstChild);
var P=[['Home','/','home ida tirunelveli branch family association'],['About, history & leadership','/about','about history founders office bearers president secretary treasurer committee past leadership timeline'],['Directories','/directories','directory dentists doctors members find dentist specialty area clinic tndc'],['Gallery','/gallery','gallery photos photographs events cde cdh sports pictures album'],['Calendar','/calendar','calendar events agm meeting upcoming programme'],['Matrimony','/matrimony','matrimony marriage profiles'],['Careers','/careers','careers jobs openings vacancy work'],['Contact','/contact','contact enquiry phone email address office write']];
function n(s){return String(s||'').toLowerCase().replace(/\bdr\b\.?/g,' ').replace(/[.,]/g,' ').replace(/\s+/g,' ').trim();}
function a(href,txt,sm,cls){var e=document.createElement('a');e.href=href;if(cls)e.className=cls;var s=document.createElement('span');s.textContent=txt;e.appendChild(s);if(sm){var m=document.createElement('small');m.textContent=sm;e.appendChild(m);}e.addEventListener('click',function(){var d=inp.closest('dialog');if(d.open)d.close();});return e;}
var t;function run(){var q=n(inp.value);box.textContent='';if(q.length<2)return;var w=q.split(' ');function hit(s){s=n(s);return w.every(function(x){return s.indexOf(x)>-1;});}
var out=0;P.forEach(function(p){if(hit(p[0]+' '+p[2])){box.appendChild(a(p[1],p[0],'Page'));out++;}});
var G=window.IDA_GALLERY&&window.IDA_GALLERY.albums||[];G.filter(function(g){return hit(g.title+' '+(g.place||'')+' '+(g.category||''));}).slice(0,4).forEach(function(g){box.appendChild(a('/gallery#album='+encodeURIComponent(g.key),g.title,g.photos.length+' photos'));out++;});
var D=window.IDA_DIR||[];D.filter(function(d){return hit(d.n+' '+d.t+' '+d.s+' '+d.a+' '+d.q);}).slice(0,4).forEach(function(d){box.appendChild(a('/directories?q='+encodeURIComponent(inp.value.trim()),d.n,[d.s,d.a].filter(Boolean).join(' · ')));out++;});
box.appendChild(a('/directories?q='+encodeURIComponent(inp.value.trim()),'Search member dentists for “'+inp.value.trim()+'”','→','s-dir'));}
inp.addEventListener('input',function(){clearTimeout(t);t=setTimeout(run,150);});
inp.addEventListener('keydown',function(e){if(e.key==='Enter'){var f=box.querySelector('a');if(f){e.preventDefault();f.click();location.href=f.href;}}});
})();