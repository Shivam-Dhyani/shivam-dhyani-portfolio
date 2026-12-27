'use strict';
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
const header=one('#header'),menu=one('#menu'),toggle=one('#menu-toggle');
const sections=many('main > section');
const palette={home:'#fafaf7',work:'#eef1ff',project:'#070b16',happy:'#f4f9ff',mentoring:'#f0ede5',book:'#f8f2e7',about:'#e1eadc'};
function expandMenu(open) {
 header.classList.toggle('expanded',open);
 toggle.setAttribute('aria-expanded',String(open));
 toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
}
toggle.onclick=e=>{
 const open=!header.classList.contains('expanded');
 expandMenu(open);
 if(open&&e.detail===0)one('a',menu).focus({preventScroll:true});
};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('expanded')){expandMenu(false);toggle.focus()}});
document.addEventListener('click',e=>{if(!header.contains(e.target)||e.target.closest('a'))expandMenu(false)});
header.addEventListener('focusout',event=>{if(event.relatedTarget&&!header.contains(event.relatedTarget))expandMenu(false)});
const observe=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 target.classList.toggle('onscreen',isIntersecting);
 if(isIntersecting)target.classList.add('visited');if(target.id==='book')target.classList.toggle('drawing',isIntersecting);
}),{rootMargin:'0px 0px -7% 0px'});
sections.forEach(s=>observe.observe(s));
let frame=null;
function refresh(){
 frame=null;
 let active=sections[0];
 const edge=Math.min(175,innerHeight*.26);
 sections.forEach(s=>{if(s.getBoundingClientRect().top<edge)active=s});
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)active=sections[sections.length-1];
 const theme=active.id;
 if(header.dataset.theme!==theme){
  header.dataset.theme=theme;
  one('meta[name="theme-color"]').content=palette[theme];
  many('#menu a').forEach(link=>link.hash==='#'+(theme==='happy'?'project':theme)?link.setAttribute('aria-current','location'):link.removeAttribute('aria-current'));
 }
 header.classList.toggle('scrolled',scrollY>20);
}
function update(){if(!frame)frame=requestAnimationFrame(refresh)}
window.addEventListener('scroll',update,{passive:true});
window.addEventListener('resize',update);refresh();
many('a[href^="#"]').forEach(a=>a.addEventListener('click',event=>{
 if(event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
 const to=one(a.hash);
 if(!to)return;
 expandMenu(false);event.preventDefault();
 const target=a.hash;
 const go=()=>{
  history.pushState(null,'',target);
  to.scrollIntoView({behavior:'instant',block:'start'});
  if(!to.hasAttribute('tabindex'))to.tabIndex=-1;
  to.focus({preventScroll:true});
  refresh();
 };
 if(!reduceMotion.matches&&document.startViewTransition&&Math.abs(to.getBoundingClientRect().top)>innerHeight*.5){
  document.startViewTransition(go);
 }else if(!reduceMotion.matches){
  history.pushState(null,'',target);
  if(!to.hasAttribute('tabindex'))to.tabIndex=-1;
  to.focus({preventScroll:true});to.scrollIntoView({behavior:'smooth',block:'start'});
 }else go();
}));
one('#get-in-touch').onclick=()=>{
 expandMenu(false);
 showDetails('Contact',`<h2 id="detail-title">Let’s talk.</h2>
 <a class="email" href="mailto:shivamdhiyani15@gmail.com">shivamdhiyani15@gmail.com</a>
 <div class="actions"><a class="btn primary" href="mailto:shivamdhiyani15@gmail.com">Email me</a>
 <button class="pill" id="copy-address" aria-live="polite">Copy email</button>
 <a class="pill" href="https://www.linkedin.com/in/shivam-dhyani/">LinkedIn</a></div>`,'contact');
 const copy=one('#copy-address'),email=one('.email',body);
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(email.textContent);copy.textContent='Email copied'}
  catch{window.getSelection().selectAllChildren(email);copy.textContent='Email selected'}
 };
};
const quotes=[
 ['From The Modern Eklavya Approach for Success','The progress is real even when it is still invisible to others.'],
 ['Chapter 2 · Finding Your Target','Clarity deserves attention before discipline.'],
 ['Chapter 5 · The Art of Solitude','A person can feel lonely in a crowded room and content while sitting by themselves.'],
 ['Chapter 14 · The Power of Consistency','One round of effort informs the next. The challenge may return, but the person meeting it is not quite the same.'],
 ['Chapter 17 · Living the Modern Eklavya Way','Silence is the ability to let your growth unfold without requiring constant public acknowledgement.']
];
const flip=el=>{if(!reduceMotion.matches)el.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:400,easing:'ease-out'})};
const reviews=[{"date":"14th Mar, 2026","name":"Jeeva","pinned":true,"rating":"5/5","text":"This session is very useful to prepare interview and learn deeply on particuular topics. thank you very much to guided me."},{"date":"29th Mar, 2025","name":"","pinned":true,"rating":"5/5","text":"I wanted to express my heartfelt thanks for your guidance. Your advice has been invaluable, and I've learned so much from you. Thank you!☺️"},{"date":"30th Oct, 2024","name":"","pinned":true,"rating":"5/5","text":"I had a very helpful call where I learned a lot about growing in frontend development. The call included key points on what’s most important to focus on and suggested topics that will help me improve my skills. They also explained how open-source contributions could benefit my learning and career. I came away with clear steps to work on, and I feel more confident about what to do next. I’d recommend this guidance to anyone looking to grow in frontend"},{"date":"2nd Aug, 2026","name":"","pinned":false,"rating":"5/5","text":"Working with Shivam was a great experience. He guided me throughout my project, from development to deployment, and was always patient, supportive, and willing to help whenever I got stuck. His explanations were clear, and he made even complex concepts easy to understand. Thanks to his guidance, I was able to complete my project with confidence. I highly recommend him to anyone looking for a knowledgeable and reliable mentor for React and frontend development."},{"date":"22nd Feb, 2026","name":"Jeeva E","pinned":false,"rating":"5/5","text":"This session is very useful to learn structure wise and also useful to prepare interview."},{"date":"24th Jan, 2026","name":"","pinned":false,"rating":"5/5","text":"This meeting session is realy helpful for me. you shared to impore my skills.Thaks for this meeting."},{"date":"6th Dec, 2025","name":"Aditya Jaiman","pinned":false,"rating":"5/5","text":"Very helpful"},{"date":"13th Aug, 2025","name":"Jayashree Kuwar","pinned":false,"rating":"5/5","text":"Your guidance what can I do and how ....you explain everything in easy language"},{"date":"27th Apr, 2025","name":"Mostafa Elmoalem","pinned":false,"rating":"5/5","text":"Good"},{"date":"31st Aug, 2024","name":"Vishal Rajput","pinned":false,"rating":"5/5","text":"It was a good experience talking with him"},{"date":"6th Oct, 2024","name":"Rutuja Mule","pinned":false,"rating":"4/5","text":"In every mentor ,we must need a listening skill,which I found better in this call and the way concept gets clear"},{"date":"3rd Aug, 2024","name":"","pinned":false,"rating":"4/5","text":"It was a great session he properly guides me and clears all my confusion related to career."},{"date":"1st Mar, 2025","name":"","pinned":false,"rating":"5/5","text":"Had a great talk with Shivam. We had a good brainstorming session. Thankyou for the session."},{"date":"23rd Nov, 2024","name":"","pinned":false,"rating":"5/5","text":"Explanation is very good about the question that I asked"},{"date":"21st Sep, 2024","name":"","pinned":false,"rating":"5/5","text":"The session was so valuable and informative. I received a lot of good insights regarding web development, front end in particular. The mentor was patient and answered all my doubts and provided me a clear path in my journey to Web dev"}];
function carousel(box,kind,data,display){
 const el=one(box), counter=one('#'+kind+'-num');
 let current=0,start=null;
 function step(by){
  current=(current+by+data.length)%data.length;
  counter.textContent=(current+1)+' / '+data.length;
  display(data[current]);if(by)flip(one('blockquote',el));
 }
 one('#prev-'+kind).onclick=()=>step(-1);one('#next-'+kind).onclick=()=>step(1);
 el.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}});
 el.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;start=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId)});
 el.onpointercancel=()=>start=null;
 el.addEventListener('pointerup',e=>{if(!start)return;let dx=e.clientX-start[0],dy=e.clientY-start[1];start=null;if(Math.abs(dx)>42&&Math.abs(dx)>1.35*Math.abs(dy))step(dx<0?1:-1)});
 let last=0;el.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&Math.abs(e.deltaX)>8){e.preventDefault();if(Date.now()-last>500)step(Math.sign(e.deltaX));last=Date.now()}},{passive:false});
 step(0);
 return ()=>step(0);
}
carousel('.excerpt','quote',quotes,([label,t])=>{one('#chapter').textContent=label;one('#book-quote').textContent='“'+t+'”'});
const quotePreview=one('#testimonial'), readMore=one('#read-full');
function measureReview(){
 readMore.hidden=quotePreview.scrollHeight<=quotePreview.clientHeight+1;
}
new ResizeObserver(measureReview).observe(quotePreview);
document.fonts.ready.then(measureReview);
readMore.onclick=()=>{
 showDetails('Topmate / Testimonial','<h2 id="detail-title"></h2><blockquote class="full-review"></blockquote>','feedback');
 one('#detail-title').textContent=one('#byline').textContent;
 one('.full-review').textContent=quotePreview.textContent;
};
const showFeedback=carousel('#reviews','review',reviews,r=>{
 one('#pinned').textContent=r.pinned?'Pinned':'';
 quotePreview.textContent='“'+r.text+'”';measureReview();
 one('#byline').textContent=[r.name,r.rating,r.date].filter(Boolean).join(' · ');
});
async function refreshProfile(){
 try{
 const resp=await fetch('/api/mentoring');if(!resp.ok)return;const data=await resp.json();
 if(!data.checked)return;
 one('#stars').textContent=data.stars+'/5';one('#ratings').textContent=data.ratings+' ratings';
 one('#bookings').textContent=data.bookings;one('#count').textContent=data.count;

 if(data.pinned?.length){
  const old=reviews.map(r=>({...r,pinned:false}));
  const first=data.pinned.map(x=>{let i=old.findIndex(y=>y.text.slice(0,50)===x.text.slice(0,50));return {...(i<0?x:old.splice(i,1)[0]),pinned:true}});
  reviews.splice(0,reviews.length,...first,...old);showFeedback();
 }
 }catch{}
}
refreshProfile();setInterval(()=>{if(!document.hidden)refreshProfile()},900000);
const meals=[['Full tiffin',100,2],['Half tiffin',70,1],['Only sabji',45,0]];
function mealTotals(){
 let cost=0,count=0;
 meals.forEach(([name,price,n],i)=>{cost+=price*n;count+=n;const row=one('#meal'+i);one('output',row).textContent=n;one('button',row).disabled=!n});
 one('#total').textContent=count+' meal'+(count===1?'':'s')+' · ₹'+cost.toLocaleString('en-IN');
}
meals.forEach(([name,price,n],i)=>{
 const row=document.createElement('div');row.id='meal'+i;
 row.innerHTML='<div>'+name+'<small>₹'+price+'</small></div><button aria-label="Remove '+name+'">−</button><output>'+n+'</output><button aria-label="Add '+name+'">+</button>';
 many('button',row).forEach((b,j)=>b.onclick=()=>{meals[i][2]=Math.max(0,meals[i][2]+(j?1:-1));mealTotals()});one('#meals').append(row)
});
one('#reset-order').onclick=()=>{meals.forEach(m=>m[2]=0);mealTotals()};mealTotals();
let percent=83, uploading=false, handle;
const transfer=one('#transfer-btn');
function paintTransfer(){
 one('#meter').value=percent;one('#percent').textContent=percent+'%';
 one('#parts').textContent=percent+' of 100 parts saved';
}
function stopUpload(){
 clearInterval(handle);uploading=false;
 const complete=percent===100;
 one('#status').textContent=complete?'Upload complete':'Connection lost';
 transfer.textContent=complete?'Replay demo':'Resume upload';
}
transfer.onclick=()=>{
 if(percent===100){percent=83;paintTransfer();stopUpload();return}
 if(uploading){stopUpload();return}
 uploading=true;transfer.textContent='Disconnect';one('#status').textContent='Uploading';
 handle=setInterval(()=>{percent+=1;paintTransfer();if(percent>=100)stopUpload()},175);
};
const flower=one('#flower'),sNS='http://www.w3.org/2000/svg';
for(let j=0;j<54;j++){
 const r=2*Math.PI*j/54,ellipse=document.createElementNS(sNS,'ellipse');
 ellipse.setAttribute('rx',270*(.65+.105*Math.sin(3*r)));
 ellipse.setAttribute('ry',270*(.375+.083*Math.cos(4*r)));
 ellipse.setAttribute('cx',270*.21);
 ellipse.setAttribute('transform','rotate('+(j*360/54)+')');
 flower.appendChild(ellipse);
}
const area=one('#about'),pause=one('#pause-btn'),clock=one('#seconds'),live=one('#pause-status');
let timer=null;
function endPause(done){
 clearInterval(timer);timer=null;
 area.classList.remove('pausing');one('.yoga').inert=false;clock.textContent='';
 pause.textContent=done?'Take another pause':'Take a 30-second pause';
 live.textContent=done?'Your 30-second pause is complete.':'Pause ended.';
}
pause.onclick=()=>{
 if(timer!==null){endPause(false);return}
 area.classList.add('pausing');one('.yoga').inert=true;
 const until=Date.now()+30000;
 clock.textContent='30';pause.textContent='End pause';
 live.textContent='30 seconds of quiet have started.';
 if(matchMedia('(max-width: 760px)').matches)one('.meditation').scrollIntoView({behavior:reduceMotion.matches?'instant':'smooth',block:'center'});
 timer=setInterval(()=>{
  const left=Math.max(0,Math.ceil((until-Date.now())/1000));
  if(!left)endPause(true);else clock.textContent=left;
 },200);
};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&timer!==null)endPause(false)});
