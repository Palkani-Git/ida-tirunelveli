// @ts-nocheck
/**
 * Page behaviour ported 1:1 from the static HTML preview (plain DOM code).
 * It runs once the page template is in the DOM and is cleaned up through ctx.dispose().
 * Good candidates to refactor into signals/@for templates later.
 */
import type { PageCtx } from '../../core/page-ctx';

export function initHome(ctx: PageCtx): () => void {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  ctx.fillMarq('strip',['Continuing education','Community dental health','Awareness','Public health','Workshops & conferences']);
  /* ---------- Office bearers (sample) ---------- */
    var bearers=[
      {img:'assets/bearer-1.jpg',r:'President',n:'Dr. S. Meenakshi Sundaram',q:'MDS, Prosthodontics',b:'Leads the branch and its annual conference.',h:215},
      {img:'assets/bearer-2.jpg',r:'Secretary',n:'Dr. R. Lakshmi Priya',q:'MDS, Paediatric Dentistry',b:'Runs school screening and the CDE calendar.',h:205,f:1},
      {img:'assets/bearer-3.jpg',r:'Treasurer',n:'Dr. A. Mohamed Ismail',q:'BDS',b:'Looks after branch accounts and membership.',h:222},
      {img:'assets/bearer-4.jpg',r:'Joint secretary',n:'Dr. K. Arun Prakash',q:'MDS, Endodontics',b:'Coordinates workshops and the skill lab.',h:198}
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
    document.getElementById('bearerGrid').innerHTML=bearers.map(function(o,i){ return '<article class="bearer reveal" data-delay="'+(i*.08)+'"><div class="portrait"><img src="'+o.img+'" width="720" height="900" loading="lazy" alt="Sample portrait for '+o.n+'"></div><div class="bd"><p class="role">'+o.r+'</p><h3>'+o.n+'</h3><p>'+o.q+' · '+o.b+'</p></div></article>'; }).join('');
    ctx.scan();

    /* ---------- Home: directory quick search (same sample data as the Directories page) ---------- */
    (function(){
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

    var hq=document.getElementById('hq'), hbox=document.getElementById('hsearch'), hclr=document.getElementById('hqClear'), out=document.getElementById('docs'), rc=document.getElementById('resCount'), all=document.getElementById('hAll'), hint=document.getElementById('hHint'), t=0;
    function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
    function norm(s){ return s.toLowerCase().replace(/\bdr\b\.?/g,' ').replace(/[.,]/g,' ').replace(/\s+/g,' ').trim(); }
    function toks(){ return norm(hq.value).split(' ').filter(Boolean); }
    function hl(s,w){ var h=esc(s); w.forEach(function(x){ if(x.length<2) return; h=h.replace(new RegExp('('+x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?![^<]*>)','ig'),'<mark>$1</mark>'); }); return h; }
    function ini(n){ return n.replace('Dr. ','').split(' ').filter(function(w){return w.length>2;}).slice(0,2).map(function(w){return w[0];}).join(''); }
    ALL.sort(function(a,b){ return a.sort.localeCompare(b.sort); });
    function render(){ var v=hq.value.trim(), w=toks(), ok=!v||/[a-z0-9]/i.test(v);
      hbox.classList.toggle('bad',!ok); hq.setAttribute('aria-invalid',String(!ok)); hclr.hidden=!v;
      all.href='/directories'+(v&&ok?'?q='+encodeURIComponent(v):'');
      if(!ok){ hint.innerHTML='<span class="bad-t">Use letters or numbers to search, for example a name like “Arun”.</span>'; return; }
      hint.innerHTML='Popular: <button type="button" data-hq="Orthodontics">Orthodontics</button><button type="button" data-hq="Palayamkottai">Palayamkottai</button><button type="button" data-hq="Paediatric">Children’s dentist</button>';
      var r=ALL.filter(function(d){ var h=norm(d.n+' '+d.c+' '+d.s+' '+d.a); return w.every(function(x){ return h.indexOf(x)>-1; }); });
      var vis=r.slice(0,6);
      rc.innerHTML= v ? '<b>'+r.length+'</b> '+(r.length===1?'dentist matches':'dentists match')+' “'+esc(v)+'”' : 'Showing <b>'+vis.length+'</b> of <b>'+ALL.length+'</b> member dentists <span class="smp">(sample data)</span>';
      all.firstChild.textContent = !v ? 'Open the full directory ' : r.length>6 ? 'See all '+r.length+' results ' : 'Open in the full directory ';
      if(!r.length){ out.innerHTML='<div class="dstate"><span class="si"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></span><b>No dentist found for “'+esc(v)+'”</b><p>Check the spelling, or search by area or specialty instead.</p><div class="sa"><button class="pill dark" type="button" data-hclear>Show all dentists <span class="orb"><svg><use href="#i-arrow"/></svg></span></button></div></div>'; return; }
      out.innerHTML=vis.map(function(d,i){ var maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent((d.c||d.n)+', '+d.a+', Tirunelveli');
        return '<article class="dcard" style="animation-delay:'+(i*.04)+'s"><div class="doc-top"><span class="av" aria-hidden="true">'+ini(d.n)+'</span><div><h3>'+hl(d.n,w)+'</h3><p class="q">'+d.q+'</p></div></div><div class="tags"><span class="tag">'+hl(d.s,w)+'</span><span class="tag area"><svg><use href="#i-pin"/></svg>'+hl(d.a,w)+'</span></div>'+(d.c?'<p class="clinic">'+hl(d.c,w)+'</p>':'')+'<div class="dacts">'+(d.p?'<a class="call" href="tel:+91'+d.p.replace(/\s/g,'')+'" aria-label="Call '+esc(d.n)+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>'+d.p+'</a>':'')+'<a class="dgo" href="'+maps+'" target="_blank" rel="noopener">Directions<svg><use href="#i-arrow"/></svg></a></div></article>'; }).join('');
    }
    hq.addEventListener('input', function(){ clearTimeout(t); hbox.classList.add('busy'); out.classList.add('dim'); t=setTimeout(function(){ hbox.classList.remove('busy'); out.classList.remove('dim'); render(); }, 240); });
    hq.addEventListener('focus', function(){ hbox.classList.add('focus'); }); hq.addEventListener('blur', function(){ hbox.classList.remove('focus'); });
    hq.addEventListener('keydown', function(e){ if(e.key==='Escape'&&hq.value){ hq.value=''; render(); } if(e.key==='Enter'){ e.preventDefault(); clearTimeout(t); hbox.classList.remove('busy'); out.classList.remove('dim'); render(); } });
    hclr.addEventListener('click', function(){ hq.value=''; render(); hq.focus(); });
    document.getElementById('directory').addEventListener('click', function(e){ var b=e.target.closest('[data-hq]'); if(b){ hq.value=b.dataset.hq; render(); hq.focus(); } if(e.target.closest('[data-hclear]')){ hq.value=''; render(); hq.focus(); } });
    render();
    })();

    /* ---------- Gallery (sample illustrated tiles) ---------- */
    var gal=[
      ['Screening camp','Melapalayam school camp · 2026',212,'camp'],
      ['CDE lecture','Digital dentistry evening',200,'talk'],
      ['Awareness rally','No-tobacco walk, Palayamkottai',220,'rally'],
      ['Workshop','Rotary endo hands-on',206,'lab'],
      ['Conference','Branch conference 2025',216,'stage'],
      ['Meeting','General body meeting',195,'meet']
    ];
    function scene(t,h,i){
      var g='gg'+i, bg='<defs><linearGradient id="'+g+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="hsl('+h+',55%,92%)"/><stop offset="1" stop-color="hsl('+h+',45%,70%)"/></linearGradient></defs><rect width="400" height="300" fill="url(#'+g+')"/><circle cx="320" cy="60" r="70" fill="#fff" fill-opacity=".35"/>';
      var c='hsl('+h+',45%,32%)', fig=function(x,s){ s=s||1; return '<g transform="translate('+x+',0) scale('+s+')" fill="'+c+'" fill-opacity=".85"><circle cx="0" cy="190" r="16"/><path d="M-26 300c0-46 12-84 26-84s26 38 26 84z"/></g>'; };
      var body='';
      if(t==='camp') body='<path d="M60 300 L140 170 L220 300z" fill="#fff" fill-opacity=".6"/><path d="M140 170v130" stroke="'+c+'" stroke-width="3"/>'+fig(260)+fig(320,.8)+fig(360,.7);
      if(t==='talk') body='<rect x="70" y="60" width="260" height="140" rx="8" fill="#fff" fill-opacity=".8"/><g transform="translate(200 130) scale(2.4)" ><path d="M-6-8c1.6-1 3.1-.8 4.5.2 1.4-1 2.9-1.2 4.5-.2 2.2 1.4 2.4 4.8 1.2 7.6-.7 1.6-.9 3.2-1.2 5.6-.3 2.4-1 3.8-2.1 3.8-1.2 0-1.6-1.6-1.9-3.5-.2-1.4-.5-2.4-1.5-2.4s-1.3 1-1.5 2.4c-.3 1.9-.7 3.5-1.9 3.5-1.1 0-1.8-1.4-2.1-3.8-.3-2.4-.5-4-1.2-5.6C-9.4-3.2-8.2-6.6-6-8z" fill="none" stroke="#1e6bff" stroke-width="1.2"/></g>'+fig(90,.9)+fig(160,.9)+fig(240,.9)+fig(310,.9);
      if(t==='rally') body='<rect x="80" y="120" width="240" height="56" rx="4" fill="#fff" fill-opacity=".85"/><text x="200" y="155" text-anchor="middle" font-family="Raleway,sans-serif" font-weight="600" font-size="20" fill="'+c+'">Say no to tobacco</text>'+fig(100)+fig(170)+fig(240)+fig(310);
      if(t==='lab') body='<rect x="60" y="200" width="280" height="20" rx="4" fill="#fff" fill-opacity=".8"/><circle cx="200" cy="130" r="46" fill="#fff" fill-opacity=".85"/><circle cx="200" cy="130" r="30" fill="none" stroke="#1e6bff" stroke-width="3"/>'+fig(120,.8)+fig(280,.8);
      if(t==='stage') body='<rect x="40" y="40" width="320" height="90" rx="6" fill="#fff" fill-opacity=".75"/><text x="200" y="92" text-anchor="middle" font-family="Raleway,sans-serif" font-weight="600" font-size="22" fill="'+c+'">IDA Nellai Con 2025</text>'+fig(80,.7)+fig(140,.7)+fig(200,.7)+fig(260,.7)+fig(320,.7);
      if(t==='meet') body='<ellipse cx="200" cy="250" rx="150" ry="30" fill="#fff" fill-opacity=".7"/>'+fig(90,.8)+fig(150,.8)+fig(250,.8)+fig(310,.8);
      return '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Sample image: '+t+'">'+bg+body+'</svg>';
    }
    document.getElementById('gal').innerHTML=gal.map(function(g,i){ return '<figure class="gi" style="margin:0">'+scene(g[3],g[2],i)+'<figcaption><small>'+g[0]+'</small>'+g[1]+'</figcaption></figure>'; }).join('');

    /* ---------- Enquiry form states ---------- */
    var form=document.getElementById('enq'), st=document.getElementById('c-status'), sb=document.getElementById('c-submit');
    function check(f){ var e=document.getElementById(f.id+'-err'); var ok=f.checkValidity() && f.value.trim()!==''; f.setAttribute('aria-invalid', ok?'false':'true'); if(e) e.classList.toggle('show',!ok); return ok; }
    form.querySelectorAll('[required]').forEach(function(f){ f.addEventListener('blur', function(){ if(f.value) check(f); }); f.addEventListener('input', function(){ if(f.getAttribute('aria-invalid')==='true') check(f); }); });
    form.addEventListener('submit', function(e){ e.preventDefault(); var first=null;
      form.querySelectorAll('[required]').forEach(function(f){ if(!check(f) && !first) first=f; });
      if(first){ first.focus(); return; }
      sb.disabled=true; sb.firstChild.textContent='Sending… '; st.className='form-status';
      setTimeout(function(){ sb.disabled=false; sb.firstChild.textContent='Send enquiry '; st.className='form-status ok'; st.textContent='Thank you. In the live site this sends to the branch office, and we reply within 2 working days. (Preview: nothing was sent.)'; form.reset(); }, 900);
    });

  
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
