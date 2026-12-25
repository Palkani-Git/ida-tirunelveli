/* Home page behaviour (menu, search, animations, page features). Runs after the page markup is on screen. */
(function(){var b=document.querySelector('.cm-more'),c=document.getElementById('cmCols');if(!b||!c)return;var hs=[].slice.call(c.querySelectorAll('.cm-g[hidden]'));b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')!=='true';hs.forEach(function(g){g.hidden=!o;});b.setAttribute('aria-expanded',o);b.firstChild.textContent=o?'Show less ':'Show the full committee ';b.querySelector('span').style.display=o?'none':'';if(o&&hs[0])hs[0].scrollIntoView({block:'nearest',behavior:'smooth'});});})();
;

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
  function fillMarq(id, words){ var s=words.map(function(w){return '<span class="w">'+w+'</span><span class="d"></span>';}).join(''); document.getElementById(id).innerHTML=s+s; }
  fillMarq('strip',['Continuing education','Community dental health','Awareness','Public health','Workshops & conferences']);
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
  drawer.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ drawer.classList.remove('open'); scrim.classList.remove('open'); drawer.setAttribute('aria-hidden','true'); mb.setAttribute('aria-expanded','false'); }); });
  addEventListener('keydown', function(e){ if(e.key==='Escape' && drawer.classList.contains('open')) setMenu(false); });

  /* ---------- Search dialog ---------- */
  var dlg=document.getElementById('searchDialog');
  document.querySelectorAll('[data-search-open]').forEach(function(b){ b.addEventListener('click', function(){ if(dlg.showModal){ dlg.showModal(); document.getElementById('siteSearch').focus(); } }); });
  dlg.querySelectorAll('[data-search-close]').forEach(function(b){ b.addEventListener('click', function(){ dlg.close(); }); });
  dlg.addEventListener('click', function(e){ if(e.target===dlg) dlg.close(); });

  /* ---------- Toast ---------- */
  var toast=document.getElementById('toast'), tt;
  function say(m){ toast.textContent=m; toast.classList.add('show'); clearTimeout(tt); tt=setTimeout(function(){ toast.classList.remove('show'); }, 2600); }

  /* ---------- Office bearers (sample) ---------- */
  var bearers=[
    {img:'/assets/leader-kanchana-v2.jpg',r:'President',n:'Dr. G. Kanchana Suresh',b:'Leads the branch and chairs its meetings.'},
    {img:'/assets/leader-priya-v2.jpg',r:'Hon. Secretary',n:'Dr. G. Priya Johnson',b:'Runs the branch office, meetings and records.'},
    {img:'/assets/leader-bruntha-v4.jpg',r:'Treasurer',n:'Dr. S. Bruntha Prakash',b:'Looks after branch accounts and membership.'}
  ];
  function portrait(i,o){
    var id='pg'+i, fem=(o.f===1), hair=fem? 'M66 140c-6-58 22-86 64-86s70 28 64 86c2 40-6 70-14 86l-12-90c-8-10-26-16-38-16s-30 6-38 16l-12 90c-8-16-16-46-14-86z' : i%2? 'M70 118c0-40 26-62 60-62s60 22 60 62c-8-22-28-30-60-30s-52 8-60 30z':'M68 132c-4-50 22-78 62-78s66 28 62 78c-6-30-10-46-24-54-12 8-30 12-50 12-18 0-30-4-38-10-8 10-10 26-12 52z';
    return '<svg viewBox="0 0 260 325" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Sample portrait of '+o.n+'">'+
      '<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl('+o.h+',60%,94%)"/><stop offset="1" stop-color="hsl('+o.h+',48%,76%)"/></linearGradient></defs>'+
      '<rect width="260" height="325" fill="url(#'+id+')"/><circle cx="210" cy="60" r="90" fill="#fff" fill-opacity=".35"/>'+
      '<path d="M30 325c6-70 46-104 100-104s94 34 100 104z" fill="#fff"/><path d="M106 222l24 36 24-36" fill="hsl('+o.h+',40%,60%)"/>'+
      '<path d="M30 325c6-70 46-104 100-104s94 34 100 104" fill="none" stroke="hsl('+o.h+',35%,62%)" stroke-width="2"/>'+
      '<rect x="112" y="176" width="36" height="40" rx="12" fill="#c89a76"/><ellipse cx="130" cy="130" rx="50" ry="58" fill="#d4a782"/>'+
      '<path d="'+hair+'" fill="#2b2118"/><path d="M118 150q12 8 24 0" stroke="#8d5d42" stroke-width="3" fill="none" stroke-linecap="round"/>'+
      (fem?'<circle cx="130" cy="106" r="3.5" fill="#a8322a"/>':'')+'<circle cx="112" cy="128" r="4" fill="#2b2118"/><circle cx="148" cy="128" r="4" fill="#2b2118"/>'+
      '<path d="M174 262a22 22 0 1 0 0 1" fill="none" stroke="#1e6bff" stroke-width="3"/><path d="M174 240v-14" stroke="#1e6bff" stroke-width="3"/></svg>';
  }
  document.getElementById('bearerGrid').innerHTML=bearers.map(function(o,i){ return '<article class="bearer reveal" data-delay="'+(i*.08)+'"><div class="portrait"><img src="'+o.img+'" width="720" height="900" loading="lazy" alt="Portrait of '+o.n+', '+o.r+'"></div><div class="bd"><p class="role">'+o.r+'</p><h3>'+o.n+'</h3><p>'+o.b+'</p></div></article>'; }).join('');
  document.querySelectorAll('#bearerGrid .reveal').forEach(function(el){ io.observe(el); });

  /* ---------- Home: directory quick search (same real data as the Directories page) ---------- */
  (function(){
  /* Real member list: directory-data.js, built from the client's IDA DIRECTORY sheet (Dec 21) */
  var ALL=(window.IDA_DIR||[]).slice();

  var hq=document.getElementById('hq'), hbox=document.getElementById('hsearch'), hclr=document.getElementById('hqClear'), out=document.getElementById('docs'), rc=document.getElementById('resCount'), all=document.getElementById('hAll'), hint=document.getElementById('hHint'), t=0;
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  function norm(s){ return s.toLowerCase().replace(/\bdr\b\.?/g,' ').replace(/[.,]/g,' ').replace(/\s+/g,' ').trim(); }
  function toks(){ return norm(hq.value).split(' ').filter(Boolean); }
  function hl(s,w){ var h=esc(s); w.forEach(function(x){ if(x.length<2) return; h=h.replace(new RegExp('('+x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?![^<]*>)','ig'),'<mark>$1</mark>'); }); return h; }
  function ini(n){ return n.replace('Dr. ','').split(' ').filter(function(w){return w.length>2;}).slice(0,2).map(function(w){return w[0];}).join('').toUpperCase(); }
  ALL.sort(function(a,b){ return a.sort.localeCompare(b.sort); });
  function render(){ var v=hq.value.trim(), w=toks(), ok=!v||/[a-z0-9]/i.test(v);
    hbox.classList.toggle('bad',!ok); hq.setAttribute('aria-invalid',String(!ok)); hclr.hidden=!v;
    all.href='/directories'+(v&&ok?'?q='+encodeURIComponent(v):'');
    if(!ok){ hint.innerHTML='<span class="bad-t">Use letters or numbers to search, for example a name like “Arun”.</span>'; return; }
    hint.innerHTML='Popular: <button type="button" data-hq="Orthodontics">Orthodontics</button><button type="button" data-hq="Palayamkottai">Palayamkottai</button><button type="button" data-hq="Paediatric">Children’s dentist</button>';
    var r=ALL.filter(function(d){ var h=norm(d.n+' '+(d.t||'')+' '+d.c+' '+d.s+' '+d.a); return w.every(function(x){ return h.indexOf(x)>-1; }); });
    var vis=r.slice(0,6);
    rc.innerHTML= v ? '<b>'+r.length+'</b> '+(r.length===1?'dentist matches':'dentists match')+' “'+esc(v)+'”' : 'Showing <b>'+vis.length+'</b> of <b>'+ALL.length+'</b> member dentists';
    all.firstChild.textContent = !v ? 'Open the full directory ' : r.length>6 ? 'See all '+r.length+' results ' : 'Open in the full directory ';
    if(!r.length){ out.innerHTML='<div class="dstate"><span class="si"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></span><b>No dentist found for “'+esc(v)+'”</b><p>Check the spelling, or search by area or specialty instead.</p><div class="sa"><button class="pill dark" type="button" data-hclear>Show all dentists <span class="orb"><svg><use href="#i-arrow"/></svg></span></button></div></div>'; return; }
    out.innerHTML=vis.map(function(d,i){ var maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(d.c+(d.a&&d.c.indexOf(d.a)<0?', '+d.a:''));
      return '<article class="dcard" style="animation-delay:'+(i*.04)+'s"><div class="doc-top"><span class="av" aria-hidden="true">'+ini(d.sort)+'</span><div><h3>'+hl(d.n,w)+'</h3><p class="q">'+(d.q?d.q+' · ':'')+'TNDC No. '+(d.t?'<b class="tn">'+hl(d.t,w)+'</b>':'<span class="tn0">not given</span>')+'</p></div></div><div class="tags"><span class="tag">'+hl(d.s,w)+'</span>'+(d.a?'<span class="tag area"><svg><use href="#i-pin"/></svg>'+hl(d.a,w)+'</span>':'')+'</div>'+(d.c?'<p class="clinic">'+hl(d.c,w)+'</p>':'')+'<div class="dacts">'+(d.p?'<a class="call" href="tel:+91'+d.p.replace(/\s/g,'')+'" aria-label="Call '+esc(d.n)+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>'+d.p+'</a>':'')+(d.c?'<a class="dgo" href="'+maps+'" target="_blank" rel="noopener">Directions<svg><use href="#i-arrow"/></svg></a>':'')+'</div></article>'; }).join('');
  }
  hq.addEventListener('input', function(){ clearTimeout(t); hbox.classList.add('busy'); out.classList.add('dim'); t=setTimeout(function(){ hbox.classList.remove('busy'); out.classList.remove('dim'); render(); }, 240); });
  hq.addEventListener('focus', function(){ hbox.classList.add('focus'); }); hq.addEventListener('blur', function(){ hbox.classList.remove('focus'); });
  hq.addEventListener('keydown', function(e){ if(e.key==='Escape'&&hq.value){ hq.value=''; render(); } if(e.key==='Enter'){ e.preventDefault(); clearTimeout(t); hbox.classList.remove('busy'); out.classList.remove('dim'); render(); } });
  hclr.addEventListener('click', function(){ hq.value=''; render(); hq.focus(); });
  document.getElementById('directory').addEventListener('click', function(e){ var b=e.target.closest('[data-hq]'); if(b){ hq.value=b.dataset.hq; render(); hq.focus(); } if(e.target.closest('[data-hclear]')){ hq.value=''; render(); hq.focus(); } });
  render();
  })();

  /* ---------- Gallery (sample illustrated tiles) ---------- */
  /* Home gallery teaser: 6 real photos; captions come from gallery-data.js so album renames show here too */
  var GD=window.IDA_GALLERY||{albums:[]}, GIDX={};
  GD.albums.forEach(function(a){ a.photos.forEach(function(p){ GIDX[p[0]]=a; }); });
  var GMO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], GCAT={cde:'CDE programme',camp:'Community programme',sport:'Sports meet',meet:'Branch meeting'};
  var HOME_PICKS=['1miYYllAvcSeU4s-fmRd9fsTOGNWpqW7Z','1kkGpm2chEZVJIhmgUECV_OER9mwdvpJs','1rqKTdFXI_3icdEEO8jG1K2lphbk3UTpH','1rmF2IMV2bsZrH_wBB2ALCRrz7Sv4nhQ-','1ugylOeJHmEGjg5TqbN3mbyIcbbywyX8Q','1sU2SgyBOBLrSTCPT3krnJuPbQglr308M'];
  document.getElementById('gal').innerHTML=HOME_PICKS.filter(function(f){ return GIDX[f]; }).map(function(f){ var a=GIDX[f], d=a.date?a.date.split('-'):[], when=d[1]?GMO[+d[1]-1]+' '+d[0]:(d[0]||'');
    return '<a class="gi" href="/gallery#album='+a.key+'" aria-label="'+a.title.replace(/"/g,'&quot;')+', open album"><img src="/assets/gallery/'+f+'.jpg" loading="lazy" decoding="async" alt=""><span class="gcap"><small>'+GCAT[a.category]+(when?' · '+when:'')+'</small>'+a.title+'</span></a>'; }).join('');

  /* ---------- Enquiry form states ---------- */
  var form=document.getElementById('enq'), st=document.getElementById('c-status'), sb=document.getElementById('c-submit');
  function check(f){ var e=document.getElementById(f.id+'-err'); var ok=f.checkValidity() && f.value.trim()!==''; f.setAttribute('aria-invalid', ok?'false':'true'); if(e) e.classList.toggle('show',!ok); return ok; }
  form.querySelectorAll('[required]').forEach(function(f){ f.addEventListener('blur', function(){ if(f.value) check(f); }); f.addEventListener('input', function(){ if(f.getAttribute('aria-invalid')==='true') check(f); }); });
  form.addEventListener('submit', function(e){ e.preventDefault(); var first=null;
    form.querySelectorAll('[required]').forEach(function(f){ if(!check(f) && !first) first=f; });
    if(first){ first.focus(); return; }
    var to='idatirunelveli@gmail.com', g=function(id){var x=document.getElementById(id);return x?x.value.trim():'';};
    var subj=(g('c-subject')||'Enquiry')+' from '+g('c-name');
    var body='Name: '+g('c-name')+'\nPhone: '+(g('c-phone')||'-')+'\nEmail: '+g('c-email')+'\n\n'+g('c-msg');
    location.href='mailto:'+to+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body);
    st.className='form-status ok'; st.textContent='Your email app has opened with your message to '+to+'. Press Send there to reach the branch office. If nothing opened, write to '+to+' directly.'; st.setAttribute('tabindex','-1'); st.focus();
  });

  /* ---------- Links inside the preview ---------- */
  document.querySelectorAll('[data-soon]').forEach(function(a){ a.addEventListener('click', function(e){ e.preventDefault(); if(typeof setMenu==='function' && drawer.classList.contains('open')) setMenu(false); var d=document.querySelector('dialog[open]'); if(d) d.close(); say(a.dataset.soon); }); });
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