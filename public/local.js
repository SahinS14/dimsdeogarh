(()=>{
const menus={
 'About Us':[['About DIMS','/about-hlm'],['Advantages of DIMS','/advantages-of-hlm'],['Leadership','/leadership'],['Infrastructure','/infrastructure'],['Affiliations & Approvals','/affiliations-approvals'],['DIMS Beyond Education','/hlm-beyond-education']],
 'Academics':[['Programs','/programs'],['GNM','/gnm'],['ANM','/anm'],['Academics at DIMS','/academics-at-hlm'],['Academic Achievers','/academic-achievers'],['Value Added Courses','/value-added-courses']],
 'Admissions':[['Admission Procedure','/admission-procedure'],['Programs','/programs'],['Document Checklist','/document-checklist'],['Scholarships','/scholarships'],['FAQs','/faq']],
 'Placements':[['Placement Highlights','/placement-highlight'],['Top Recruiters','/top-recruiters'],['Corporate Resource Centre','/corporate-resource-centre']],
 'Life @ DIMS':[['Life @ DIMS','/life-at-hlm'],['Infrastructure','/infrastructure'],['Hostel','/hostel'],['Events','/events'],['Blogs','/blogs'],['DIMS in News','/press-media'],['Notice Board','/notice-board']]
};
fetch('/menus.json').then(r=>r.json()).then(x=>Object.assign(menus,x)).catch(()=>{});
let pop=null,shade=null;
function close(){pop?.remove();pop=null;document.querySelectorAll('[data-local-open]').forEach(b=>{b.removeAttribute('data-local-open');b.setAttribute('aria-expanded','false')});shade?.remove();shade=null}
function links(el,items){for(const [name,url] of items){let a=document.createElement('a');a.textContent=name;a.href=url;el.append(a)}}
function menu(b,items){let was=b.hasAttribute('data-local-open');close();if(was)return;
 pop=document.createElement('div');pop.className='local-pop';let r=b.getBoundingClientRect();pop.style.top=Math.min(r.bottom+4,innerHeight-100)+'px';pop.style.left=Math.max(8,Math.min(r.left,innerWidth-265))+'px';pop.style.width='250px';links(pop,items);document.body.append(pop);b.dataset.localOpen='1';b.setAttribute('aria-expanded','true')
}
function dialog(title,body){close();shade=document.createElement('div');shade.className='local-shade';shade.innerHTML='<div class="local-dialog" role="dialog" aria-modal="true"><button class="local-close" aria-label="Close">×</button><h2></h2><div class="local-body"></div></div>';shade.querySelector('h2').textContent=title;shade.querySelector('.local-body').append(body);document.body.append(shade);shade.querySelector('button').onclick=close;shade.onclick=e=>{if(e.target===shade)close()};shade.querySelector('input,button')?.focus()}
function enquiry(){let f=document.createElement('form');f.innerHTML='<label>Name<input required name="name"></label><label>Phone<input required name="phone" type="tel"></label><label>Programme<select name="programme"><option>GNM</option><option>ANM</option></select></label><label>Message<textarea name="message"></textarea></label><button type="submit">Save enquiry locally</button>';f.onsubmit=e=>{e.preventDefault();localStorage.setItem('hlm-enquiry',JSON.stringify(Object.fromEntries(new FormData(f))));f.textContent='Enquiry saved on this device. Call +91 96689 72472 to contact admissions.'};dialog('Enquire Now',f)}
let index=[];
fetch('/search-index.json').then(r=>r.json()).then(x=>index=x).catch(()=>{});
function search(){let el=document.createElement('div');el.innerHTML='<input placeholder="Search pages" aria-label="Search pages"><div class="local-results"></div>';let input=el.querySelector('input');function update(){let out=el.querySelector('.local-results');out.replaceChildren();links(out,index.filter(x=>x[0].toLowerCase().includes(input.value.toLowerCase())).slice(0,15))}input.oninput=update;update();dialog('Search DIMS',el);input.focus()}
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
let hoverTimer;
document.querySelectorAll('nav[aria-label="Main"] button').forEach(b=>{
 b.addEventListener('mouseenter',()=>{clearTimeout(hoverTimer);let n=b.textContent.trim();if(menus[n]&&!b.hasAttribute('data-local-open'))menu(b,menus[n])});
 b.addEventListener('mouseleave',()=>{hoverTimer=setTimeout(()=>{if(!pop?.matches(':hover')&&b.hasAttribute('data-local-open'))close()},180)});
});
document.addEventListener('mouseover',e=>{if(pop&&pop.contains(e.target))clearTimeout(hoverTimer)});
document.addEventListener('mouseout',e=>{if(pop&&e.target===pop&&!pop.contains(e.relatedTarget))hoverTimer=setTimeout(close,180)});
window.addEventListener('resize',close);

document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b){if(pop&&!pop.contains(e.target))close();return}
 let name=b.textContent.trim(),label=b.getAttribute('aria-label')||'';
 if(b.closest('nav[aria-label="Main"]')&&menus[name]){e.preventDefault();if(!b.hasAttribute('data-local-open'))menu(b,menus[name]);return}
 if(label==='Open menu'){
  let was=b.hasAttribute('data-local-open');close();if(was)return;
  pop=document.createElement('div');pop.className='local-pop local-mobile';pop.style.top=b.getBoundingClientRect().bottom+'px';
  links(pop,[['Home','/']]);for(const [n,ls] of Object.entries(menus)){let d=document.createElement('details'),t=document.createElement('summary');t.textContent=n;d.append(t);links(d,ls);pop.append(d)}links(pop,[['Contact Us','/contact-us']]);document.body.append(pop);b.dataset.localOpen='1';b.setAttribute('aria-expanded','true');return
 }
 if(label==='Search'){search();return}
 if(/enquire now|enquire/i.test(name+' '+label)&&!b.type?.includes('submit')){enquiry();return}
 if(label==='Next events'||label==='Previous events'){let row=b.parentElement.querySelector('.overflow-x-auto');row?.scrollBy({left:(label==='Next events'?1:-1)*row.clientWidth*.8,behavior:'smooth'});return}
});
document.querySelectorAll('form:not([data-application-form])').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();let data=Object.fromEntries(new FormData(f));localStorage.setItem('hlm-form-'+location.pathname,JSON.stringify(data));let msg=document.createElement('p');msg.textContent='Saved locally on this device.';f.append(msg)}));
})();
(()=>{
let firstHero=null,secondHero=null,slide=0,figures=[],test=0;
const heroImg=document.querySelector('img[src="/images/hero/hlm-nursing-clinical-training.webp"]');
if(heroImg){
 firstHero=heroImg.parentElement;
 fetch('/hero2.html').then(r=>r.text()).then(h=>{let t=document.createElement('template');t.innerHTML=h;secondHero=t.content.firstElementChild}).catch(()=>{});
}
fetch('/testimonial-figures.json').then(r=>r.json()).then(x=>figures=x).catch(()=>{});
function showSlide(n){
 if(!firstHero||!secondHero)return;
 let current=slide?secondHero:firstHero, next=n?secondHero:firstHero;
 if(current!==next)current.replaceWith(next);
 slide=n;
 document.querySelectorAll('[aria-controls="hero-slides"][aria-label^="Slide "]').forEach((b,i)=>{
  b.toggleAttribute('aria-current',i===n);let sp=b.querySelector('span');if(sp){sp.className='block h-2.5 rounded-full transition-all duration-300 '+(i===n?'w-9 bg-hero-accent':'w-2 bg-white/60')}
 });
}
function showTest(n){
 if(!figures.length)return;
 let tabs=[...document.querySelectorAll('[aria-label^="Student experience "]')];if(!tabs.length)return;
 let root=tabs[0].closest('app-testimonials-carousel');if(!root)return;
 let fig=root.querySelector('figure');let t=document.createElement('template');t.innerHTML=figures[n];if(fig&&t.content.firstElementChild)fig.replaceWith(t.content.firstElementChild);
 test=n;tabs.forEach((b,i)=>{b.setAttribute('aria-selected',String(i===n));let s=b.querySelector('span');if(s)s.className='block h-2 rounded-full transition-all duration-300 '+(i===n?'w-8 bg-orange':'w-2 bg-line')});
}
function accordion(h){
 let open=h.getAttribute('aria-expanded')==='true';
 let parent=h.parentElement;
 parent.querySelectorAll('p-accordion-header').forEach(x=>{x.setAttribute('aria-expanded','false');x.dataset.pActive='false';let m=document.getElementById(x.getAttribute('aria-controls'))?.querySelector('p-motion');if(m){m.style.visibility='hidden';m.style.maxHeight='0px';m.style.overflow='hidden'}});
 if(!open){h.setAttribute('aria-expanded','true');h.dataset.pActive='true';let m=document.getElementById(h.getAttribute('aria-controls'))?.querySelector('p-motion');if(m){m.style.visibility='visible';m.style.maxHeight='none';m.style.overflow='visible'}}
}
document.addEventListener('click',e=>{
 let h=e.target.closest('p-accordion-header');if(h){accordion(h);return}
 let b=e.target.closest('button');if(!b)return;
 let label=b.getAttribute('aria-label')||'';
 if(b.getAttribute('aria-controls')==='hero-slides'){showSlide(label==='Next slide'||label==='Previous slide'?1-slide:label==='Slide 2'?1:0);return}
 if(label.startsWith('Student experience ')){let tabs=[...document.querySelectorAll('[aria-label^="Student experience "]')];showTest(tabs.indexOf(b));return}
 if(label==='Next testimonial'||label==='Previous testimonial'){showTest((test+(label==='Next testimonial'?1:-1)+figures.length)%figures.length)}
 if(b.textContent.trim()==='Ask a question'){location.href='/contact-us'}
});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('p-accordion-header')){e.preventDefault();accordion(e.target)}});
})();
(()=>{
if(location.pathname.startsWith('/faq')){
 let groups={};fetch('/faq-groups.json').then(r=>r.json()).then(x=>groups=x);
 document.addEventListener('click',e=>{
  let b=e.target.closest('main button');if(!b)return;
  let name=b.textContent.trim().match(/^(Admissions|Programmes|Placements)\b/)?.[1];if(!name||!groups[name])return;
  let acc=document.querySelector('p-accordion');if(!acc)return;let t=document.createElement('template');t.innerHTML=groups[name];acc.replaceWith(t.content);
  let groupButtons=[...document.querySelectorAll('main button')].filter(x=>/^(Admissions|Programmes|Placements)\b/.test(x.textContent.trim()));
  groupButtons.forEach(x=>{let active=x===b;x.toggleAttribute('aria-current',active);x.classList.toggle('bg-orange-soft',active);x.classList.toggle('bg-white',!active)});
 });
}
if(location.pathname==='/events'||location.pathname==='/events/'){
 const input=document.querySelector('main input[type="search"]');
 const cards=[...document.querySelectorAll('main article[data-category]')];
 const buttons=[...document.querySelectorAll('[data-category-filter]')];
 let category='All';
 function filter(){
  const q=(input?.value||'').toLowerCase();
  cards.forEach(c=>{c.style.display=(!c.textContent.toLowerCase().includes(q)||(category!=='All'&&c.dataset.category!==category))?'none':''});
 }
 input?.addEventListener('input',filter);
 buttons.forEach(b=>b.addEventListener('click',()=>{category=b.dataset.categoryFilter;buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));filter()}));
 [...document.querySelectorAll('main button')].filter(b=>/Show More Events/i.test(b.textContent)).forEach(b=>{b.style.display='none'});
}

})();
(()=>{
let overlay=null,items=[],pos=0;
function dismiss(){overlay?.remove();overlay=null}
function draw(){
 if(!overlay)return;
 let im=overlay.querySelector('img');im.src=items[pos].src;im.alt=items[pos].alt||'Gallery image';
 overlay.querySelector('output').textContent=(pos+1)+' / '+items.length;
}
function move(n){pos=(pos+n+items.length)%items.length;draw()}
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return;
 let label=b.getAttribute('aria-label')||'';
 if(label==='Copy link'){navigator.clipboard?.writeText(location.href);b.title='Link copied';return}
 if(!/^(View photo|View photos of|Read clipping)/.test(label))return;
 let selector=label.startsWith('Read clipping')?'button[aria-label^="Read clipping"]':label.startsWith('View photo:')?'button[aria-label^="View photo:"]':label.startsWith('View photo ')?'button[aria-label^="View photo "]':null;
 let buttons=selector?[...document.querySelectorAll('main '+selector)]:[b];
 items=buttons.map(x=>x.querySelector('img')).filter(Boolean);pos=Math.max(0,buttons.indexOf(b));if(!items.length)return;
 overlay=document.createElement('div');overlay.className='local-shade local-lightbox';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');
 overlay.innerHTML='<button class="lb-close" aria-label="Close">×</button><button class="lb-prev" aria-label="Previous photo">‹</button><img><button class="lb-next" aria-label="Next photo">›</button><output></output>';
 document.body.append(overlay);draw();overlay.querySelector('.lb-close').onclick=dismiss;overlay.querySelector('.lb-prev').onclick=()=>move(-1);overlay.querySelector('.lb-next').onclick=()=>move(1);overlay.onclick=e=>{if(e.target===overlay)dismiss()};overlay.querySelector('button').focus()
});
document.addEventListener('keydown',e=>{if(!overlay)return;if(e.key==='Escape')dismiss();if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)});
})();

(()=>{
const hero=document.querySelector('.dh-hero');
if(!hero)return;
hero.id='dh-home';
const sections=[
 ['dh-about','Welcome to Deogarh Institute of Medical Science'],
 ['dh-programmes','Choose your path in nursing'],
 ['dh-placements','Support that runs to your first offer']
];
for(const [id,title] of sections){
 const h=[...document.querySelectorAll('main h2')].find(x=>x.textContent.includes(title));
 if(h)h.closest('section').id=id;
}
const dots=[...hero.querySelectorAll('.dh-dots a')];
function update(){
 const offset=(document.querySelector('header')?.getBoundingClientRect().height||105)+60;
 let current=dots[0];
 for(const a of dots){let target=document.querySelector(a.getAttribute('href'));if(target&&target.getBoundingClientRect().top<=offset)current=a}
 dots.forEach(a=>a.classList.toggle('is-active',a===current));
}
window.addEventListener('scroll',update,{passive:true});
window.addEventListener('resize',update);update();
document.addEventListener('click',e=>{
 const a=e.target.closest('.dh-scroll a');if(!a)return;
 const target=document.querySelector(a.getAttribute('href'));if(!target)return;
 e.preventDefault();const offset=document.querySelector('header')?.getBoundingClientRect().height||105;
 window.scrollTo({top:window.scrollY+target.getBoundingClientRect().top-offset,behavior:'smooth'});
});
let dialog=null;
const photos=[
 ['/images/dims-campus/entrance.webp','DIMS entrance'],
 ['/images/dims-campus/classroom.webp','Classroom learning'],
 ['/images/dims-campus/assessment.webp','Student assessments'],
 ['/images/dims-campus/students.webp','Student community'],

];
hero.querySelector('[data-campus-tour]')?.addEventListener('click',()=>{
 if(!dialog){
  dialog=document.createElement('dialog');dialog.className='dh-tour-dialog';
  dialog.innerHTML='<button class="dh-tour-close" aria-label="Close campus tour">×</button><h2>Campus Tour</h2><img alt=""><div class="dh-tour-controls"><button data-prev>Previous</button><span aria-live="polite"></span><button data-next>Next</button></div><p style="margin:12px 0 0"><a href="/infrastructure">Explore campus infrastructure →</a></p>';
  document.body.append(dialog);let i=0;
  function draw(){let img=dialog.querySelector('img');img.src=photos[i][0];img.alt=photos[i][1];dialog.querySelector('[aria-live]').textContent=photos[i][1]+' · '+(i+1)+' / '+photos.length}
  dialog.querySelector('.dh-tour-close').onclick=()=>dialog.close();
  dialog.querySelector('[data-prev]').onclick=()=>{i=(i+photos.length-1)%photos.length;draw()};
  dialog.querySelector('[data-next]').onclick=()=>{i=(i+1)%photos.length;draw()};
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});draw();
 }
 dialog.showModal();
});
})();
(()=>{
 const hero=document.querySelector('.dh-hero');
 if(!hero)return;
 const mq=matchMedia('(min-width:1024px)');
 function update(){document.body.classList.toggle('dh-in-view',mq.matches&&hero.getBoundingClientRect().bottom>innerHeight*.35)}
 window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);update();
})();

document.querySelector('.review-pause')?.addEventListener('click', function () {
  const section = this.closest('.dims-reviews');
  const paused = section.classList.toggle('is-paused');
  this.setAttribute('aria-pressed', String(paused));
  this.textContent = paused ? 'Resume scrolling' : 'Pause scrolling';
});
