/* Calendar page behaviour (menu, search, animations, page features). Runs after the page markup is on screen. */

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
  /* ---------- Hero calendar: shows the month of the next event (AGM 2026, 27 Dec), else the current month ---------- */
  (function(){ var EV={y:2026,m:11,d:27,end:new Date(2026,11,28)}, g=document.getElementById('calGrid'), now=new Date(), up=now<EV.end;
    var Y=up?EV.y:now.getFullYear(), M=up?EV.m:now.getMonth(), T=(now.getFullYear()===Y&&now.getMonth()===M)?now.getDate():0;
    var MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
    document.getElementById('calMonth').textContent=MN[M]+' '+Y;
    var off=(new Date(Y,M,1).getDay()+6)%7, days=new Date(Y,M+1,0).getDate(), h='';
    for(var i=0;i<off;i++) h+='<span class="x"></span>';
    for(var d=1;d<=days;d++){ var c=(up&&d===EV.d)?'cev ws':(d===T?'today':''); h+='<span class="'+c+'" style="transition-delay:'+(.6+d*.025).toFixed(3)+'s">'+d+'</span>'; }
    g.innerHTML=h;
    if(!up){ document.getElementById('agm').hidden=true; document.getElementById('calEmpty').hidden=false;
      document.getElementById('calKey').innerHTML='<span><i class="k none"></i>No events scheduled yet</span>';
      document.getElementById('nextVal').textContent='To be announced'; document.getElementById('nextDesc').textContent='Watch this page for updates'; } })();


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