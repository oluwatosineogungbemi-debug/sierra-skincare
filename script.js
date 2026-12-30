const q=(s,p=document)=>p.querySelector(s), qa=(s,p=document)=>[...p.querySelectorAll(s)];
const dialog=q('#info-dialog'), title=q('#dialog-title'), content=q('#dialog-content');
function openDialog(heading,body){title.textContent=heading;content.replaceChildren();if(typeof body==='string'){const p=document.createElement('p');p.textContent=body;content.append(p)}else content.append(body);dialog.showModal()}
q('.close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
const menu=q('.menu-toggle'), nav=q('.nav-links');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu')}
menu.addEventListener('click',()=>{const opening=!nav.classList.contains('open');if(opening){nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close menu')}else closeMenu()});
qa('.nav-links a').forEach(a=>a.addEventListener('click',closeMenu));
const questions=[['What is your skin type?',['Dry','Oily','Combination','Normal','Sensitive','Not sure']],['What is your primary skin concern?',['Dryness','Uneven tone','Breakouts','Sensitivity','Fine lines','Not sure']],['How much time do you spend on skincare?',['A few minutes a day','A full daily routine','Occasionally']]];
function quizStep(i=0){content.replaceChildren();title.textContent=questions[i][0];const form=document.createElement('form');const choices=document.createElement('div');choices.className='quiz-choices';for(const item of questions[i][1]){const label=document.createElement('label');const input=document.createElement('input');input.type='radio';input.name='answer';input.value=item;input.required=true;label.append(input,document.createTextNode(item));choices.append(label)}const next=document.createElement('button');next.type='submit';next.className='button';next.textContent=i===questions.length-1?'Finish':'Next';form.append(choices,next);form.addEventListener('submit',e=>{e.preventDefault();if(i+1<questions.length)quizStep(i+1);else{title.textContent='Thank you!';content.replaceChildren();const p=document.createElement('p');p.textContent='You have completed this preview quiz. Personalized product recommendations are not connected yet.';const a=document.createElement('button');a.className='button';a.textContent='Explore products';a.onclick=()=>{dialog.close();location.hash='favorites'};content.append(p,a)}});content.append(form);if(!dialog.open)dialog.showModal();choices.querySelector('input').focus()}
qa('[data-quiz]').forEach(b=>b.addEventListener('click',()=>quizStep()));
const scroll=q('.product-scroll');let dragging=false, startX=0, startLeft=0, moved=false;
function positionProducts(){if(innerWidth>700)scroll.scrollLeft=(scroll.scrollWidth-scroll.clientWidth)/2;else scroll.scrollLeft=0}
positionProducts();window.addEventListener('load',positionProducts,{once:true});
scroll.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;dragging=true;moved=false;startX=e.clientX;startLeft=scroll.scrollLeft});
window.addEventListener('pointermove',e=>{if(!dragging)return;if(Math.abs(e.clientX-startX)>6){moved=true;scroll.classList.add('dragging');scroll.scrollLeft=startLeft+startX-e.clientX}});
window.addEventListener('pointerup',()=>{if(!dragging)return;dragging=false;scroll.classList.remove('dragging');setTimeout(()=>moved=false,50)});
scroll.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation()}},true);
qa('.product').forEach(b=>b.addEventListener('click',()=>{const div=document.createElement('div'), photo=q('.product-photo',b).cloneNode(true),p=document.createElement('p');p.textContent='Full product details and shopping are not connected in this preview.';div.append(photo,p);openDialog(b.dataset.product,div)}));
const tests=qa('.testimonial');
function selectTest(index){
  tests.forEach((button,i)=>{
    const active=i===index;
    button.classList.toggle('active',active);
    button.setAttribute('aria-expanded',String(active));
    document.getElementById(button.getAttribute('aria-controls')).hidden=!active;
  });
}
tests.forEach((button,i)=>button.addEventListener('click',()=>selectTest(i)));
const faqItems=qa('.faq-list details');faqItems.forEach(item=>item.addEventListener('toggle',()=>{if(item.open)faqItems.forEach(other=>{if(other!==item)other.open=false})}));
q('.newsletter-form').addEventListener('submit',e=>{e.preventDefault();const feedback=q('.form-feedback');feedback.hidden=false;feedback.textContent='Thank you! This is a preview — your email has not been sent or stored.';e.target.reset()});
qa('[data-social]').forEach(b=>b.addEventListener('click',()=>openDialog(b.dataset.social,'This social profile has not been connected yet.')));
const video=q('#mission-film'),vt=q('.video-toggle');
const mobileVideo=matchMedia('(max-width: 700px)'), reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
let videoManuallyPaused=false, videoVisible=!('IntersectionObserver' in window);
function videoState(){
  vt.textContent=video.paused?'▶':'Ⅱ';
  vt.setAttribute('aria-label',video.paused?'Play mission video':'Pause mission video');
  vt.title=video.paused?'Play video':'Pause video';
}
function playMission(){video.play().catch(()=>videoState())}
function selectMissionSource(){
  const variant=mobileVideo.matches?'portrait':'landscape';
  const src=video.dataset[variant], poster=video.dataset[variant+'Poster'];
  if(video.getAttribute('src')===src){video.poster=poster;return}
  const previousTime=video.currentTime||0;
  video.poster=poster;
  video.src=src;
  video.load();
  video.addEventListener('loadedmetadata',()=>{
    if(previousTime>0 && Number.isFinite(video.duration)) video.currentTime=Math.min(previousTime,Math.max(0,video.duration-.1));
    if(videoVisible&&!videoManuallyPaused&&!reducedMotion.matches) playMission();
  },{once:true});
}
vt.addEventListener('click',()=>{
  if(video.paused){videoManuallyPaused=false;playMission()}
  else {videoManuallyPaused=true;video.pause()}
});
video.addEventListener('play',videoState);
video.addEventListener('pause',videoState);
video.addEventListener('loadedmetadata',videoState);
if(reducedMotion.matches){video.removeAttribute('autoplay');video.pause()}
selectMissionSource();
mobileVideo.addEventListener('change',selectMissionSource);
if('IntersectionObserver' in window){
  new IntersectionObserver(([entry])=>{
    videoVisible=entry.isIntersecting;
    if(videoVisible&&!videoManuallyPaused&&!reducedMotion.matches)playMission();
    else if(!videoVisible)video.pause();
  },{threshold:.15}).observe(video);
}
videoState();

// Fixed hero navigation: reveal from the viewport's top edge on desktop.
const headerNav=q('.nav'),heroSection=q('.hero');
const touchHeader=matchMedia('(hover: none), (pointer: coarse)');
const narrowHeader=matchMedia('(max-width: 700px)');
let previousScrollY=Math.max(0,window.scrollY),pastHero=false,pointerAtTop=false,revealOnScrollUp=false;
function syncHeader(){
  const bottom=heroSection.getBoundingClientRect().bottom;
  const below=bottom<=0;
  if(below!==pastHero){pointerAtTop=false;revealOnScrollUp=false;pastHero=below}
  const keyboardFocus=!!headerNav.querySelector(':focus-visible');
  const menuOpen=nav.classList.contains('open');
  const show=!below||pointerAtTop||revealOnScrollUp||keyboardFocus||menuOpen;
  headerNav.classList.toggle('nav-hidden',!show);
  headerNav.classList.toggle('nav-over-content',below&&show);
}
window.addEventListener('scroll',()=>{
  const y=Math.max(0,window.scrollY);
  if(touchHeader.matches||narrowHeader.matches){
    if(y!==previousScrollY)revealOnScrollUp=y<previousScrollY;
  }else revealOnScrollUp=false;
  previousScrollY=y;
  syncHeader();
},{passive:true});
window.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'&&e.pointerType!=='pen')return;
  if(!pastHero)return;
  pointerAtTop=e.clientY<=headerNav.offsetHeight+8;
  syncHeader();
},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{
  pointerAtTop=false;
  syncHeader();
});
headerNav.addEventListener('focusin',syncHeader);
headerNav.addEventListener('focusout',()=>requestAnimationFrame(syncHeader));
headerNav.addEventListener('click',()=>requestAnimationFrame(syncHeader));
window.addEventListener('resize',syncHeader);
syncHeader();
