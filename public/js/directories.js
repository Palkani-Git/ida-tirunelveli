/* Directories page behaviour (menu, search, animations, page features). Runs after the page markup is on screen. */
/* Hero: 2 real member cards, picked at random on each visit (names exactly as given) */
(function(){var L=(window.IDA_DIR||[]).slice();var w=document.querySelectorAll(".pcards-stage .pc-w");if(L.length<2){w.forEach(function(x){x.classList.add("nodata");});return;}
for(var i=L.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=L[i];L[i]=L[j];L[j]=t;}
function ini(d){return (d.sort||d.n).split(/\s+/).filter(function(x){return x.length>1;}).slice(0,2).map(function(x){return x[0];}).join("").toUpperCase();}
w.forEach(function(x,k){var d=L[k];x.querySelector(".av").textContent=ini(d);x.querySelector("b").textContent=d.n;x.querySelector("small").textContent=[d.q,d.s,d.a].filter(Boolean).join(" · ");});})();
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
  /* ---------- Directory v2: one search bar + sort, with loading / searching / no results / error / empty states ---------- */
  /* Real member list: directory-data.js, built from the client's IDA DIRECTORY sheet (Dec 21) */
  var ALL=(window.IDA_DIR||[]).slice();

  var $=function(id){ return document.getElementById(id); };
  var dq=$('dq'), box=$('dsearch'), sug=$('dsug'), clrB=$('dqClear'), hint=$('dqHint'), sortSel=$('drSort'), out=$('docs'), rc=$('resCount'), more=$('drMore');
  var VIEW='table'; try{ var sv=localStorage.getItem('ida-dir-view2'); if(sv==='table'||sv==='cards') VIEW=sv; }catch(e){}
  var ALLROWS=100000;
  var PAGE=VIEW==='table'?ALLROWS:12, shown=PAGE, docs=[], state='loading', timer=0, sugIdx=-1, sugItems=[], mode='ok';
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  function norm(s){ return s.toLowerCase().replace(/\bdr\b\.?/g,' ').replace(/[.,]/g,' ').replace(/\s+/g,' ').trim(); }
  function tokens(q){ return norm(q).split(' ').filter(Boolean); }
  function hay(d){ return norm(d.n+' '+(d.t||'')+' '+d.c+' '+d.s+' '+d.a+' '+d.q); }
  function hl(t,toks){ var h=esc(t); toks.forEach(function(w){ if(w.length<2) return; h=h.replace(new RegExp('('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?![^<]*>)','ig'),'<mark>$1</mark>'); }); return h; }
  function initials(n){ return n.replace('Dr. ','').split(' ').filter(function(w){return w.length>2;}).slice(0,2).map(function(w){return w[0];}).join('').toUpperCase(); }
  function lev(a,b){ var m=[],i,j; for(i=0;i<=b.length;i++) m[i]=[i]; for(j=0;j<=a.length;j++) m[0][j]=j; for(i=1;i<=b.length;i++) for(j=1;j<=a.length;j++) m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(b[i-1]===a[j-1]?0:1)); return m[b.length][a.length]; }
  function closest(q){ var w=tokens(q).sort(function(x,y){return y.length-x.length;})[0]; if(!w||w.length<3) return null; var best=null,bd=9;
    var words={}; docs.forEach(function(d){ norm(d.sort+' '+d.s+' '+d.a).split(' ').forEach(function(x){ if(x.length>2) words[x]=1; }); });
    Object.keys(words).forEach(function(x){ var dd=lev(w,x.slice(0,Math.max(w.length,x.length))); if(dd<bd){bd=dd;best=x;} }); return bd<=Math.max(1,Math.floor(w.length/3))?best:null; }

  function setBusy(on){ box.classList.toggle('busy',on); out.setAttribute('aria-busy',String(on)); out.classList.toggle('dim',on && state==='ok'); }
  function skeleton(n){ var h=''; for(var i=0;i<n;i++) h+='<div class="dcard sk" aria-hidden="true"><div class="doc-top"><span class="sk-c"></span><div style="flex:1"><span class="sk-l w70"></span><span class="sk-l w40"></span></div></div><span class="sk-l w55"></span><span class="sk-l w85"></span><div class="sk-b"></div></div>'; return h; }

  function load(){ state='loading'; dq.disabled=true; sortSel.disabled=true; box.classList.remove('bad');
    rc.innerHTML='<span class="ld">Loading the member directory…</span>'; out.innerHTML=skeleton(6); more.hidden=true; setBusy(true);
    setTimeout(function(){ setBusy(false);
      if(mode==='loading') return;                     /* preview: stay in loading */
      if(mode==='error' || !navigator.onLine){ state='error'; showError(!navigator.onLine); return; }
      if(mode==='none'){ state='none'; docs=[]; showNone(); return; }
      state='ok'; docs=ALL.slice(); dq.disabled=false; sortSel.disabled=false; $('heroCount').textContent=docs.length; try{ var uq=new URLSearchParams(location.search).get('q'); if(uq && !dq.value){ dq.value=uq.slice(0,60); clrB.hidden=false; valid(); } }catch(e){} render(); }, mode==='loading'?0:900);
  }
  function showError(offline){ dq.disabled=true; sortSel.disabled=true; rc.textContent='';
    out.innerHTML='<div class="dstate err" role="alert"><span class="si"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg></span><b>'+(offline?'You seem to be offline':'The directory didn’t load')+'</b><p>'+(offline?'Check your internet connection, then try again.':'This is usually a short network problem. Your search will work once the list loads.')+'</p><div class="sa"><button class="pill dark" type="button" id="drRetry">Try again <span class="orb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg></span></button><a class="lnk" href="/contact">Or contact the branch office</a></div></div>';
    $('drRetry').onclick=function(){ if(mode==='error') setMode('ok'); else load(); }; }
  function showNone(){ dq.disabled=true; sortSel.disabled=true; rc.textContent='';
    out.innerHTML='<div class="dstate"><span class="si"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg></span><b>The member directory is coming soon</b><p>The branch is collecting members’ consent and details. Until then, the office can help you find a member dentist.</p><div class="sa"><a class="pill dark" href="/contact">Contact the office <span class="orb"><svg><use href="#i-arrow"/></svg></span></a></div></div>'; }

  function results(){ var toks=tokens(dq.value); var r=docs.filter(function(d){ var h=hay(d); return toks.every(function(t){ return h.indexOf(t)>-1; }); });
    var so=sortSel.value; r.sort(function(x,y){ return so==='za'? y.sort.localeCompare(x.sort) : so==='spec'? x.s.localeCompare(y.s)||x.sort.localeCompare(y.sort) : so==='area'? x.a.localeCompare(y.a)||x.sort.localeCompare(y.sort) : x.sort.localeCompare(y.sort); });
    return r; }
  function valid(){ var v=dq.value.trim(); var ok=!v || /[a-z0-9\u0B80-\u0BFF]/i.test(v); box.classList.toggle('bad',!ok); dq.setAttribute('aria-invalid',String(!ok));
    hint.innerHTML= ok ? (v?'':'Try: <button type="button" data-try="Orthodontics">Orthodontics</button><button type="button" data-try="Palayamkottai">Palayamkottai</button><button type="button" data-try="Lakshmi">Lakshmi</button>') : '<span class="bad-t">Use letters or numbers to search, for example a name like “Arun”.</span>';
    hint.classList.toggle('show', !v || !ok); return ok; }

  function render(){ if(state!=='ok') return; if(!valid()) return;
    var toks=tokens(dq.value), r=results(), vis=r.slice(0,shown), q=dq.value.trim();
    more.hidden = shown>=r.length;
    if(!q) rc.innerHTML= vis.length>=r.length ? 'Showing all <b>'+r.length+'</b> member dentists' : 'Showing <b>'+vis.length+'</b> of <b>'+r.length+'</b> member dentists';
    else rc.innerHTML='<b>'+r.length+'</b> '+(r.length===1?'dentist matches':'dentists match')+' “'+esc(q)+'” <button type="button" class="clr" id="rcClear">Clear search</button>';
    if($('rcClear')) $('rcClear').onclick=clearSearch;
    if(!r.length){ var c=closest(q);
      out.innerHTML='<div class="dstate"><span class="si"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8.5 8.5l5 5M13.5 8.5l-5 5"/></svg></span><b>No dentist found for “'+esc(q)+'”</b><p>'+(c?'Did you mean <button type="button" class="lnk" data-try="'+esc(c)+'">'+esc(c.charAt(0).toUpperCase()+c.slice(1))+'</button>? ':'')+'Check the spelling, or search by area or specialty instead.</p><div class="sa"><button class="pill dark" type="button" data-clear>Show all dentists <span class="orb"><svg><use href="#i-arrow"/></svg></span></button></div></div>'; return; }
    out.classList.toggle('tbl', VIEW==='table');
    if(VIEW==='table'){
      out.innerHTML='<p class="dswipe">Swipe the table sideways to see phone, clinic and directions →</p><div class="dtw" tabindex="0" role="region" aria-label="Member dentists table, scroll sideways for more columns"><table class="dtab"><thead><tr><th scope="col">Name</th><th scope="col">TNDC No.</th><th scope="col">Specialty</th><th scope="col">Area</th><th scope="col">Clinic</th><th scope="col">Phone</th><th scope="col"><span class="sr-only">Directions</span></th></tr></thead><tbody>'+vis.map(function(d){ var maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(d.c+(d.a&&d.c.indexOf(d.a)<0?', '+d.a:''));
        var na='<span class="na" aria-label="Not given">—</span>';
        return '<tr><td class="nm">'+hl(d.n,toks)+(d.q?'<small>'+esc(d.q)+'</small>':'')+'</td><td class="tn">'+(d.t?hl(d.t,toks):na)+'</td><td>'+hl(d.s,toks)+'</td><td>'+(d.a?hl(d.a,toks):na)+'</td><td class="clin">'+(d.c?hl(d.c,toks):na)+'</td><td class="ph">'+(d.p?'<a href="tel:+91'+d.p.replace(/\s/g,'')+'" aria-label="Call '+esc(d.n)+', '+d.p+'">'+d.p+'</a>':na)+'</td><td class="go">'+(d.c?'<a href="'+maps+'" target="_blank" rel="noopener" aria-label="Directions to '+esc(d.c)+'">Directions ↗</a>':'')+'</td></tr>'; }).join('')+'</tbody></table></div>';
      return; }
    out.innerHTML=vis.map(function(d,i){ var maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(d.c+(d.a&&d.c.indexOf(d.a)<0?', '+d.a:''));
      return '<article class="dcard" style="animation-delay:'+((i%PAGE)*.035)+'s"><div class="doc-top"><span class="av" aria-hidden="true">'+initials(d.sort)+'</span><div><h3>'+hl(d.n,toks)+'</h3><p class="q">'+(d.q?d.q+' · ':'')+'TNDC No. '+(d.t?'<b class="tn">'+hl(d.t,toks)+'</b>':'<span class="tn0">not given</span>')+'</p></div></div><div class="tags"><span class="tag">'+hl(d.s,toks)+'</span>'+(d.a?'<span class="tag area"><svg><use href="#i-pin"/></svg>'+hl(d.a,toks)+'</span>':'')+'</div>'+(d.c?'<p class="clinic">'+hl(d.c,toks)+'</p>':'')+'<div class="dacts">'+(d.p?'<a class="call" href="tel:+91'+d.p.replace(/\s/g,'')+'" aria-label="Call '+esc(d.n)+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>'+d.p+'</a>':'')+(d.c?'<a class="dgo" href="'+maps+'" target="_blank" rel="noopener" aria-label="Directions to '+esc(d.c||d.n)+'">Directions<svg><use href="#i-arrow"/></svg></a>':'')+'</div></article>'; }).join('');
  }

  /* suggestions */
  function buildSug(){ var q=dq.value.trim(); sugIdx=-1; if(state!=='ok'||!q||box.classList.contains('bad')){ closeSug(); return; }
    var toks=tokens(q), items=[], seen={};
    function add(kind,label,val,count){ if(seen[kind+label]||items.length>=6) return; seen[kind+label]=1; items.push({k:kind,l:label,v:val,c:count}); }
    docs.forEach(function(d){ var h=norm(d.n); if(toks.every(function(t){return h.indexOf(t)>-1;})) add('Doctor',d.n,d.n.replace(/^Dr\. /,''),''); });
    uniqBy('s').forEach(function(s){ if(toks.every(function(t){return norm(s).indexOf(t)>-1;})) add('Specialty',s,s,docs.filter(function(d){return d.s===s;}).length); });
    uniqBy('a').forEach(function(a){ if(toks.every(function(t){return norm(a).indexOf(t)>-1;})) add('Area',a,a,docs.filter(function(d){return d.a===a;}).length); });
    sugItems=items; if(!items.length){ closeSug(); return; }
    sug.innerHTML=items.map(function(it,i){ return '<li role="option" id="sg'+i+'" aria-selected="false" data-i="'+i+'"><span class="sk">'+it.k+'</span><span class="sl">'+hl(it.l,toks)+'</span>'+(it.c?'<span class="sc">'+it.c+'</span>':'')+'</li>'; }).join('');
    sug.hidden=false; dq.setAttribute('aria-expanded','true'); }
  function uniqBy(f){ return docs.map(function(d){return d[f];}).filter(function(v,i,a){return a.indexOf(v)===i;}).sort(); }
  function closeSug(){ sug.hidden=true; dq.setAttribute('aria-expanded','false'); dq.removeAttribute('aria-activedescendant'); sugIdx=-1; }
  function moveSug(d){ if(sug.hidden) return; sugIdx=(sugIdx+d+sugItems.length)%sugItems.length; sug.querySelectorAll('li').forEach(function(li,i){ li.setAttribute('aria-selected',String(i===sugIdx)); }); dq.setAttribute('aria-activedescendant','sg'+sugIdx); }
  function pick(i){ var it=sugItems[i]; if(!it) return; dq.value=it.v; closeSug(); afterType(true); }

  function afterType(now){ clrB.hidden=!dq.value; shown=PAGE; clearTimeout(timer);
    if(!valid()){ setBusy(false); closeSug(); return; }
    if(now){ setBusy(false); render(); return; }
    setBusy(true); timer=setTimeout(function(){ setBusy(false); render(); }, 260); }
  function clearSearch(){ dq.value=''; afterType(true); closeSug(); dq.focus(); }

  dq.addEventListener('input', function(){ afterType(false); buildSug(); });
  dq.addEventListener('keydown', function(e){
    if(e.key==='ArrowDown'){ e.preventDefault(); if(sug.hidden) buildSug(); else moveSug(1); }
    else if(e.key==='ArrowUp'){ e.preventDefault(); moveSug(-1); }
    else if(e.key==='Enter'){ e.preventDefault(); if(!sug.hidden && sugIdx>-1) pick(sugIdx); else { closeSug(); afterType(true); } }
    else if(e.key==='Escape'){ if(!sug.hidden) closeSug(); else if(dq.value) clearSearch(); }
  });
  dq.addEventListener('focus', function(){ box.classList.add('focus'); });
  dq.addEventListener('blur', function(){ box.classList.remove('focus'); setTimeout(closeSug,150); });
  sug.addEventListener('mousedown', function(e){ var li=e.target.closest('li'); if(li){ e.preventDefault(); pick(+li.dataset.i); } });
  clrB.addEventListener('click', clearSearch);
  sortSel.addEventListener('change', function(){ shown=PAGE; render(); });
  var vbtns=document.querySelectorAll('#dview button');
  function setView(v,save){ VIEW=v; vbtns.forEach(function(b){ b.setAttribute('aria-pressed', String(b.dataset.v===v)); });
    var oldPage=PAGE; PAGE=(v==='table'?ALLROWS:12); shown=Math.max(PAGE, shown===oldPage?PAGE:shown);
    if(save){ try{ localStorage.setItem('ida-dir-view2',v); }catch(e){} }
    render(); }
  vbtns.forEach(function(b){ b.addEventListener('click', function(){ if(b.dataset.v!==VIEW) setView(b.dataset.v,true); }); });
  function hdrH(){ var t=document.querySelector('.dtool'), h=document.querySelector('.site-header'); var v=t&&getComputedStyle(t).position==='sticky' ? (parseFloat(getComputedStyle(t).top)||0)+t.offsetHeight+6 : (h?h.getBoundingClientRect().height:0); document.documentElement.style.setProperty('--dth-top',v+'px'); }
  hdrH(); addEventListener('resize',hdrH);
  setView(VIEW,false);
  document.addEventListener('click', function(e){ var t=e.target.closest('[data-try]'); if(t){ dq.value=t.dataset.try; afterType(true); dq.focus(); closeSug(); }
    if(e.target.closest('[data-clear]')) clearSearch(); });
  addEventListener('keydown', function(e){ if(e.key==='/' && document.activeElement!==dq && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){ e.preventDefault(); dq.focus(); } });
  more.addEventListener('click', function(){ var from=shown; shown+=PAGE; render(); var n=VIEW==='table'? out.querySelectorAll('tbody tr')[from] : out.children[from]; if(n){ n.setAttribute('tabindex','-1'); n.focus({preventScroll:true}); } });
  $('heroSearch').addEventListener('click', function(e){ e.preventDefault(); $('list').scrollIntoView({behavior:RM?'auto':'smooth'}); setTimeout(function(){ if(!dq.disabled) dq.focus({preventScroll:true}); }, RM?0:600); });
  addEventListener('online', function(){ if(state==='error' && mode!=='error') load(); });
  addEventListener('offline', function(){ if(state==='ok') { rc.innerHTML='<span class="off">You are offline. The list below may be out of date.</span>'; } });

  /* sticky toolbar offset = header height */
  function setHdrVar(){ var h=document.getElementById('hdr'); if(h) document.documentElement.style.setProperty('--hdr',h.offsetHeight+'px'); } setHdrVar(); addEventListener('resize',setHdrVar);

  /* preview-only state switcher */
  function setMode(m){ mode=m; document.querySelectorAll('.pstates button').forEach(function(b){ b.setAttribute('aria-pressed',String(b.dataset.st===m)); }); dq.value=''; clrB.hidden=true; closeSug(); load(); }
  document.querySelectorAll('.pstates button').forEach(function(b){ b.addEventListener('click', function(){ setMode(b.dataset.st); $('list').scrollIntoView({behavior:RM?'auto':'smooth'}); }); });
  load();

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
  function ph(){ var s=window.innerWidth<480; [['dq','Search name, TNDC no., area'],['hq','Search name, specialty, area']].forEach(function(p){ var e=document.getElementById(p[0]); if(!e) return; if(!e.dataset.ph) e.dataset.ph=e.placeholder; e.placeholder=s?p[1]:e.dataset.ph; }); }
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