(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
 const header=document.querySelector('.topbar'),nav=document.getElementById('nav'),toggle=document.getElementById('menuToggle');
 const progress=document.createElement('div');progress.className='scroll-progress';progress.setAttribute('aria-hidden','true');document.body.prepend(progress);
 const canObserve='IntersectionObserver' in window;
 if(!reduced&&canObserve)document.documentElement.classList.add('motion-ready');

 toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.classList.toggle('is-open',open);toggle.textContent=open?'×':'☰';toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');toggle.setAttribute('aria-expanded',String(open));});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.classList.remove('is-open');toggle.textContent='☰';toggle.setAttribute('aria-expanded','false');}));

 if(!reduced&&canObserve){
  document.querySelectorAll('main section:not(.hero),.stats').forEach(s=>{const k=s.querySelector('.section-kicker');if(k)k.classList.add('reveal-left');const h=s.querySelector('h2');if(h)h.classList.add('reveal');});
  document.querySelectorAll('.body-copy p,.skill-card,.timeline-item,.project-card,.education-list>div,.tool-strip,.stats>div').forEach((el,i)=>{el.classList.add('reveal');if(el.matches('.skill-card,.project-card,.education-list>div,.stats>div'))el.style.setProperty('--reveal-delay',`${(i%4)*90}ms`);});
  const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');ro.unobserve(e.target);}}),{threshold:.12,rootMargin:'0px 0px -45px 0px'});
  document.querySelectorAll('.reveal,.section-kicker').forEach(e=>ro.observe(e));
  const tl=document.querySelector('.timeline');if(tl){const to=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){tl.classList.add('is-visible');to.disconnect();}},{threshold:.15});to.observe(tl);}
 }
 const counters=document.querySelectorAll('[data-count]');
 const count=el=>{const target=+el.dataset.count,suffix=el.dataset.suffix||'';if(reduced){el.textContent=target+suffix;return;}const start=performance.now(),dur=950;const step=now=>{const p=Math.min((now-start)/dur,1);el.textContent=Math.round(target*(1-Math.pow(1-p,3)))+suffix;if(p<1)requestAnimationFrame(step);};requestAnimationFrame(step);};
 if(canObserve&&!reduced){const co=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){count(e.target);co.unobserve(e.target);}}),{threshold:.65});counters.forEach(e=>co.observe(e));}
 const role=document.getElementById('roleText');if(role&&!reduced){const roles=['QA Engineer','API Tester','AI Application Tester','Automation Engineer'];let i=0;setInterval(()=>{role.classList.add('is-changing');setTimeout(()=>{i=(i+1)%roles.length;role.textContent=roles[i];role.setAttribute('aria-label',roles[i]);role.classList.remove('is-changing');},190);},2600);}
 const tools=document.querySelector('.tool-strip p');if(tools&&!reduced){tools.setAttribute('aria-label',tools.textContent);tools.setAttribute('aria-hidden','true');tools.textContent=`${tools.textContent}   ·   ${tools.textContent}   ·   `;}

 const links=[...nav.querySelectorAll('a[href^="#"]')],sections=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
 const back=document.createElement('button');back.className='back-top';back.type='button';back.setAttribute('aria-label','Back to top');back.textContent='↑';document.body.append(back);back.addEventListener('click',()=>scrollTo({top:0,behavior:reduced?'auto':'smooth'}));
 const onScroll=()=>{const y=scrollY;header.classList.toggle('is-scrolled',y>50);const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform=`scaleX(${max>0?y/max:0})`;back.classList.toggle('is-visible',y>innerHeight*.75);};addEventListener('scroll',onScroll,{passive:true});onScroll();
 if(canObserve){const ao=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')===`#${e.target.id}`));}),{rootMargin:'-25% 0px -60% 0px'});sections.forEach(s=>ao.observe(s));}

 document.querySelectorAll('.contact .button').forEach(b=>{
  b.addEventListener('click',e=>{if(reduced)return;const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)/2,span=document.createElement('span');span.className='ripple';span.style.width=span.style.height=`${d*2}px`;span.style.left=`${(e.clientX||r.left+r.width/2)-r.left-d}px`;span.style.top=`${(e.clientY||r.top+r.height/2)-r.top-d}px`;b.append(span);setTimeout(()=>span.remove(),650);});
  if(fine&&!reduced){b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)/r.width*4}px,${(e.clientY-r.top-r.height/2)/r.height*4}px)`;});b.addEventListener('pointerleave',()=>b.style.transform='');}
 });
 const ENABLE_CARD_TILT=true;
 if(ENABLE_CARD_TILT&&fine&&!reduced)document.querySelectorAll('.skill-card,.project-card').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(850px) rotateX(${-y*2.2}deg) rotateY(${x*2.2}deg) translateY(-6px)`;});c.addEventListener('pointerleave',()=>c.style.transform='');});
 document.getElementById('year').textContent=new Date().getFullYear();
 document.getElementById('copyEmail').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('ketav.patel@yahoo.com');const t=document.getElementById('toast');t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2000);}catch{location.href='mailto:ketav.patel@yahoo.com';}});
})();
