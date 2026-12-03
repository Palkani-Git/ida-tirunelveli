// @ts-nocheck
/**
 * Page behaviour ported 1:1 from the static HTML preview (plain DOM code).
 * It runs once the page template is in the DOM and is cleaned up through ctx.dispose().
 * Good candidates to refactor into signals/@for templates later.
 */
import type { PageCtx } from '../../core/page-ctx';

export function initDirectories(ctx: PageCtx): () => void {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Directory v2: one search bar + sort, with loading / searching / no results / error / empty states ---------- */
    var FN=['Anitha','Senthil','Lakshmi','Fathima','Arun','Gomathi','Ramesh','Jebaraj','Kavitha','Muthu','Priya','Bala','Divya','Ganesh','Harini','Imran','Janani','Karthik','Meena','Nithya','Prakash','Revathi','Sathish','Thenmozhi','Uma','Vignesh','Yamuna','Deepak','Esther','Hari','Ilakkiya','Jayanthi','Kumaran','Malathi','Naveen','Pavithra','Rajesh','Sangeetha','Suresh','Vasanthi','Ashok','Bharathi','Chitra','Dinesh','Gayathri','Murugan','Nandhini','Selvi'];
    var LN=['Kumari','Nathan','Priya','Begum','Prakash','Shankar','Babu','Daniel','Rajan','Kumar','Dharshini','Subramanian','Lakshmi','Moorthy','Krishnan','Ahmed','Sekar','Raja','Devi','Anand','Ram','Pandian','Kannan','Selvam','Maheswari','Raman','Rani','Joseph','Mary','Haran','Vel','Durai','Velu','Mani','Kumar','Shree','Pillai','Ravi','Bose','Nagarajan','Rao','Mohan','Sundari','Paul','Ravikumar','Arumugam','Kannan','Ganesan'];
    var IN='ABCDGJKMNPRSTV';
    var SP=[['General dentistry','BDS',14],['Orthodontics','BDS, MDS',5],['Endodontics','BDS, MDS',6],['Paediatric dentistry','BDS, MDS',4],['Periodontics','BDS, MDS',4],['Prosthodontics','BDS, MDS',5],['Oral surgery','BDS, MDS',5],['Oral medicine','BDS, MDS',2],['Public health dentistry','BDS, MDS',3]];
    var AR=['Palayamkottai','Tirunelveli Town','Perumalpuram','Melapalayam','Vannarpettai','KTC Nagar','Maharaja Nagar','Ambasamudram','Nanguneri','Sankarankovil'];
    var CL=['Smile Line Dental Care','Nellai Dental Clinic','Little Teeth Dental','Crescent Dental Care','RootCare Dental Studio','Gum & Smile Clinic','Thamirabarani Dental','Family Dental Centre','Dental Arts','Pearl Dental','Bright Smile Clinic','Care Dental Hospital'];
    var RD=['Main Road','Car Street','High Ground Road','Trivandrum Road','Madurai Road','South Bypass Road','Ambai Road','3rd Cross Street'];
    var ALL=[], k=0;
    SP.forEach(function(s){ for(var j=0;j<s[2];j++,k++){ var first=FN[k], last=LN[(k*7)%LN.length];
      ALL.push({n:'Dr. '+IN[(k*5)%IN.length]+'. '+first+' '+last, sort:first+' '+last, q:s[1], s:s[0], a:AR[(k*3+j)%AR.length], c:(k%9===4)?'':CL[(k*5)%CL.length]+', '+RD[k%RD.length], p:(k%7===3)?'':'98400 '+(11201+k)}); } });

    var $=function(id){ return document.getElementById(id); };
    var dq=$('dq'), box=$('dsearch'), sug=$('dsug'), clrB=$('dqClear'), hint=$('dqHint'), sortSel=$('drSort'), out=$('docs'), rc=$('resCount'), more=$('drMore');
    var PAGE=12, shown=PAGE, docs=[], state='loading', timer=0, sugIdx=-1, sugItems=[], mode='ok';
    var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

    function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
    function norm(s){ return s.toLowerCase().replace(/\bdr\b\.?/g,' ').replace(/[.,]/g,' ').replace(/\s+/g,' ').trim(); }
    function tokens(q){ return norm(q).split(' ').filter(Boolean); }
    function hay(d){ return norm(d.n+' '+d.c+' '+d.s+' '+d.a+' '+d.q); }
    function hl(t,toks){ var h=esc(t); toks.forEach(function(w){ if(w.length<2) return; h=h.replace(new RegExp('('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?![^<]*>)','ig'),'<mark>$1</mark>'); }); return h; }
    function initials(n){ return n.replace('Dr. ','').split(' ').filter(function(w){return w.length>2;}).slice(0,2).map(function(w){return w[0];}).join(''); }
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
      out.innerHTML='<div class="dstate err" role="alert"><span class="si"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg></span><b>'+(offline?'You seem to be offline':'The directory didn’t load')+'</b><p>'+(offline?'Check your internet connection, then try again.':'This is usually a short network problem. Your search will work once the list loads.')+'</p><div class="sa"><button class="pill dark" type="button" id="drRetry">Try again <span class="orb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg></span></button><a class="lnk" href="#" data-soon="Only Home, About and Directories are in this preview">Or contact the branch office</a></div></div>';
      $('drRetry').onclick=function(){ load(); }; }
    function showNone(){ dq.disabled=true; sortSel.disabled=true; rc.textContent='';
      out.innerHTML='<div class="dstate"><span class="si"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg></span><b>The member directory is coming soon</b><p>The branch is collecting members’ consent and details. Until then, the office can help you find a member dentist.</p><div class="sa"><a class="pill dark" href="#" data-soon="Only Home, About and Directories are in this preview">Contact the office <span class="orb"><svg><use href="#i-arrow"/></svg></span></a></div></div>'; }

    function results(){ var toks=tokens(dq.value); var r=docs.filter(function(d){ var h=hay(d); return toks.every(function(t){ return h.indexOf(t)>-1; }); });
      var so=sortSel.value; r.sort(function(x,y){ return so==='za'? y.sort.localeCompare(x.sort) : so==='spec'? x.s.localeCompare(y.s)||x.sort.localeCompare(y.sort) : so==='area'? x.a.localeCompare(y.a)||x.sort.localeCompare(y.sort) : x.sort.localeCompare(y.sort); });
      return r; }
    function valid(){ var v=dq.value.trim(); var ok=!v || /[a-z0-9\u0B80-\u0BFF]/i.test(v); box.classList.toggle('bad',!ok); dq.setAttribute('aria-invalid',String(!ok));
      hint.innerHTML= ok ? (v?'':'Try: <button type="button" data-try="Orthodontics">Orthodontics</button><button type="button" data-try="Palayamkottai">Palayamkottai</button><button type="button" data-try="Lakshmi">Lakshmi</button>') : '<span class="bad-t">Use letters or numbers to search, for example a name like “Arun”.</span>';
      hint.classList.toggle('show', !v || !ok); return ok; }

    function render(){ if(state!=='ok') return; if(!valid()) return;
      var toks=tokens(dq.value), r=results(), vis=r.slice(0,shown), q=dq.value.trim();
      more.hidden = shown>=r.length;
      if(!q) rc.innerHTML='Showing <b>'+vis.length+'</b> of <b>'+r.length+'</b> member dentists <span class="smp">(sample data)</span>';
      else rc.innerHTML='<b>'+r.length+'</b> '+(r.length===1?'dentist matches':'dentists match')+' “'+esc(q)+'” <button type="button" class="clr" id="rcClear">Clear search</button>';
      if($('rcClear')) $('rcClear').onclick=clearSearch;
      if(!r.length){ var c=closest(q);
        out.innerHTML='<div class="dstate"><span class="si"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8.5 8.5l5 5M13.5 8.5l-5 5"/></svg></span><b>No dentist found for “'+esc(q)+'”</b><p>'+(c?'Did you mean <button type="button" class="lnk" data-try="'+esc(c)+'">'+esc(c.charAt(0).toUpperCase()+c.slice(1))+'</button>? ':'')+'Check the spelling, or search by area or specialty instead.</p><div class="sa"><button class="pill dark" type="button" data-clear>Show all dentists <span class="orb"><svg><use href="#i-arrow"/></svg></span></button></div></div>'; return; }
      out.innerHTML=vis.map(function(d,i){ var maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent((d.c||d.n)+', '+d.a+', Tirunelveli');
        return '<article class="dcard" style="animation-delay:'+((i%PAGE)*.035)+'s"><div class="doc-top"><span class="av" aria-hidden="true">'+initials(d.n)+'</span><div><h3>'+hl(d.n,toks)+'</h3><p class="q">'+d.q+'</p></div></div><div class="tags"><span class="tag">'+hl(d.s,toks)+'</span><span class="tag area"><svg><use href="#i-pin"/></svg>'+hl(d.a,toks)+'</span></div>'+(d.c?'<p class="clinic">'+hl(d.c,toks)+'</p>':'')+'<div class="dacts">'+(d.p?'<a class="call" href="tel:+91'+d.p.replace(/\s/g,'')+'" aria-label="Call '+esc(d.n)+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>'+d.p+'</a>':'')+'<a class="dgo" href="'+maps+'" target="_blank" rel="noopener" aria-label="Directions to '+esc(d.c||d.n)+'">Directions<svg><use href="#i-arrow"/></svg></a></div></article>'; }).join('');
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
    ctx.listen(document,'click', function(e){ var t=e.target.closest('[data-try]'); if(t){ dq.value=t.dataset.try; afterType(true); dq.focus(); closeSug(); }
      if(e.target.closest('[data-clear]')) clearSearch(); });
    ctx.listen(window,'keydown', function(e){ if(e.key==='/' && document.activeElement!==dq && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){ e.preventDefault(); dq.focus(); } });
    more.addEventListener('click', function(){ var from=shown; shown+=PAGE; render(); var n=out.children[from]; if(n){ n.setAttribute('tabindex','-1'); n.focus({preventScroll:true}); } });
    $('heroSearch').addEventListener('click', function(e){ e.preventDefault(); $('list').scrollIntoView({behavior:RM?'auto':'smooth'}); setTimeout(function(){ if(!dq.disabled) dq.focus({preventScroll:true}); }, RM?0:600); });
    ctx.listen(window,'online', function(){ if(state==='error' && mode!=='error') load(); });
    ctx.listen(window,'offline', function(){ if(state==='ok') { rc.innerHTML='<span class="off">You are offline. The list below may be out of date.</span>'; } });

    /* sticky toolbar offset = header height */
    function setHdrVar(){ var h=document.getElementById('hdr'); if(h) document.documentElement.style.setProperty('--hdr',h.offsetHeight+'px'); } setHdrVar(); ctx.listen(window,'resize',setHdrVar);

  
    load();

  
    ctx.scan();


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
    ctx.listen(window,'scroll',function(){ sy=scrollY; kick(); },{passive:true});
    if(fine) hero.addEventListener('pointermove',function(e){ var r=hero.getBoundingClientRect(); tx=(e.clientX-r.left)/r.width-.5; ty=(e.clientY-r.top)/r.height-.5; kick(); });
    hero.addEventListener('pointerleave',function(){ tx=ty=0; kick(); });
    kick();
  })();

  return () => ctx.dispose();
}
