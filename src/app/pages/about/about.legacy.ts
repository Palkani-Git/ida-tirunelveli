// @ts-nocheck
/**
 * Page behaviour ported 1:1 from the static HTML preview (plain DOM code).
 * It runs once the page template is in the DOM and is cleaned up through ctx.dispose().
 * Good candidates to refactor into signals/@for templates later.
 */
import type { PageCtx } from '../../core/page-ctx';

export function initAbout(ctx: PageCtx): () => void {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  ctx.fillMarq('strip',['Since 1986','420+ dentists','Learn together','Serve the district','Tirunelveli']);
  /* ---------- Office bearers (sample) ---------- */
    var ob=[
      {img:'assets/bearer-1.jpg',r:'President',n:'Dr. S. Meenakshi Sundaram',q:'BDS, MDS (Prosthodontics)',b:'Leads the branch and the annual conference.'},
      {img:'assets/bearer-2.jpg',r:'Secretary',n:'Dr. R. Lakshmi Priya',q:'BDS, MDS (Paediatric)',b:'Runs school screening and the CDE calendar.'},
      {img:'assets/bearer-3.jpg',r:'Treasurer',n:'Dr. A. Mohamed Ismail',q:'BDS',b:'Looks after branch accounts and records.'},
      {img:'assets/bearer-4.jpg',r:'Joint secretary',n:'Dr. K. Arun Prakash',q:'BDS, MDS (Endodontics)',b:'Coordinates workshops and the skill lab.'},
      {r:'CDE coordinator',n:'Dr. V. Gomathi Shankar',q:'BDS, MDS (Periodontics)',b:'Plans the monthly education programme.'},
      {r:'CDH coordinator',n:'Dr. J. Fathima Begum',q:'BDS',b:'Organises camps in schools and villages.'},
      {r:'Executive committee',n:'Dr. S. Ramesh Babu',q:'BDS, MDS (Oral surgery)',b:'Liaison with hospitals and colleges.'},
      {r:'Executive committee',n:'Dr. N. Kavitha Rajan',q:'BDS, MDS (Prosthodontics)',b:'Leads public awareness campaigns.'}
    ];
    function initials(n){ return n.replace('Dr. ','').split(' ').filter(function(w){return w.length>2;}).slice(0,2).map(function(w){return w[0];}).join(''); }
    document.getElementById('obGrid').innerHTML=ob.map(function(o,i){
      var pic=o.img ? '<img src="'+o.img+'" width="720" height="900" loading="lazy" alt="Sample portrait for '+o.n+'">'
                    : '<div class="ini"><span aria-hidden="true">'+initials(o.n)+'</span><small>Photo to come</small></div>';
      return '<article class="bearer reveal" data-delay="'+((i%4)*.06)+'"><div class="portrait">'+pic+'</div><div class="bd"><p class="role">'+o.r+'</p><h3>'+o.n+'</h3><p>'+o.q+'</p><p class="bio">'+o.b+'</p></div></article>'; }).join('');
    var pp=[['2023–25','Dr. N. Kavitha Rajan','Started the oral cancer screening week'],['2021–23','Dr. P. Jebakumar','Opened the branch skill lab'],['2019–21','Dr. M. Shanmuga Sundaram','Kept CDE running online through 2020'],['2017–19','Dr. R. Vijayalakshmi','Partnership with the district health department'],['2015–17','Dr. S. Abdul Kader','Doubled school camps in the district'],['1986–88','Dr. T. Ramalingam','Founding president of the branch']];
    document.getElementById('ppBody').innerHTML=pp.map(function(r){ return '<tr><td class="term">'+r[0]+'</td><td><b><i aria-hidden="true">'+initials(r[1])+'</i>'+r[1]+'</b></td><td>'+r[2]+'</td></tr>'; }).join('');

  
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
