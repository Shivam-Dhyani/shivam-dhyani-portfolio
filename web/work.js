'use strict';
const companies = [
 {name:'MSBC Group',period:'Mar 2026 – Present',city:'Ahmedabad',role:'Software Engineer',
  focus:'I lead six developers and two business analysts. I review frontend implementations and maintain the shared React components that keep our customer, engineer and admin portals consistent.',
  projects:[{
   key:'repair',title:'Kenic',category:'Commercial kitchen repairs',tech:['React','TypeScript','Redux Toolkit','Google Maps','WebSockets','Stripe'],
   hook:'Who can fix a commercial oven that stops heating?',
   what:'Kenic helps UK kitchens book equipment repairs. A customer picks the site on Google Maps, selects a machine and reports a fault specific to it. They can compare every matching engineer by distance, rating and experience, then send one a request. The engineer can accept or cancel.',
   parts:[
    ['Matching skills to equipment','I grouped hundreds of machines into categories with their own parameters. Engineers select services within each category. That lets us distinguish someone who installs ovens from someone who repairs them.'],
    ['Dependent fields and location','I connected Google Places to site selection and used Google Maps to capture the location. In the React form, selecting a different machine changes the available faults. Distance, rating and years of experience inform the customer’s choice without excluding engineers.'],
    ['Role-based access','I built TypeScript forms, filters and job tables backed by REST APIs. The same job exposes different actions to each role, from requesting a visit to managing an assignment.'],
    ['Chat and live updates','I connected chat and job status changes through WebSockets so the customer can follow an engineer’s response without refreshing the page.'],
    ['Billing and commission','I integrated Stripe payment and subscription flows. I also built controls for configuring commission rules and separated the customer’s payment from the engineer’s share in the interface.']
   ],
   demo:'Choose an engineer, then respond to the request from their side.'}]},
 {name:'Sadhrasya Softech',period:'Mar 2024 – Mar 2026',city:'Vadodara',role:'Software Engineer',
  focus:'I led a migration from Angular to Next.js and set up shared React components across web and mobile apps. I used Redux Thunk to standardise loading and error handling for REST APIs.',
  projects:[
   {key:'razor',title:'Razor Delivery',category:'Pharmacy logistics',url:'https://razordelivery.com/',linkLabel:'Visit website',tech:['Angular','Next.js','HERE Maps','Angular Material'],
    hook:'What if a delivery radius crosses the East River?',
    what:'I led the frontend migration from Angular to Next.js for a medicine delivery platform. My work covered warehouse-to-store deliveries in New York City and a HERE Maps tool that lets each store define its delivery area.',
    parts:[
     ['Migrating the web interface','My main responsibility was moving the application from Angular to Next.js. On the Angular side, I used Angular Material for form controls and list views. I also worked on charts.'],
     ['Setting a delivery radius','I used the store location as the centre of a circle on HERE Maps. The user sets one distance to define coverage in every direction.'],
     ['Drawing a boundary along the waterfront','A circle can include water and addresses on another island. I added a polygon option so users could draw the boundary point by point along the shoreline and include only the streets the store serves.']
    ],
    demo:'Switch to Polygon to see how a store can exclude the far bank.'},
   {key:'nok',title:'NOK NOK',category:'Home services',url:'https://play.google.com/store/apps/details?id=com.noknok.customer',linkLabel:'Google Play',tech:['React','TypeScript','Capacitor','PWA','Redux Thunk','Google Maps','Razorpay'],
    hook:'What happens if no provider accepts a job?',
    what:'Homeowners book construction and repair services with nearby professionals. I built the customer and provider interfaces in React, added PWA support and packaged the web app for mobile with Capacitor. I also built the admin portal for unclaimed bookings.',
    parts:[
     ['Mobile access and provider search','I connected camera and geolocation access through Capacitor. Customers choose a service and location, and the app finds providers within a search radius that admins can configure.'],
     ['Time limits and escalation','I built the offer and acceptance screens around an admin-defined time limit. When an offer expires, the portal raises a live alert and gives the admin a manual assignment option.'],
     ['Booking and payment states','I connected service selection, provider notifications and completion updates. I integrated Razorpay into the checkout flow so customers can see the payment status for their booking.']
    ],
    demo:'Accept the offer or let it expire to see the admin fallback.'},
   {key:'local',title:'Mobile Health Unit',category:'Offline healthcare',internal:true,tech:['React Native','SQLite','UDP','TCP','Wi-Fi'],
    hook:'How does a clinic share records without internet access?',
    what:'A nurse, a counsellor and a doctor use separate phones during a mobile clinic visit. I built the React Native workflow that lets them pass patient records between devices over local Wi-Fi, then sync the day’s work when internet access returns.',
    parts:[
     ['Discovering active devices by role','I wrote the algorithm that discovers active devices on the same Wi-Fi network by exchanging short UDP messages. Each reply identifies the device and its role, so the sending app can target the right clinician.'],
     ['Transferring larger records','I used TCP sockets for larger payloads. The sender splits a record into chunks and tracks progress. The receiving app reassembles those chunks before saving the record.'],
     ['Handling repeat deliveries','I used SQLite for local storage and checked for repeat records on receipt. If the nurse sends the same record twice, the doctor still sees one copy.'],
     ['Syncing a shift','At the start of the day, the app downloads records from the server in batches. Staff work against the local database during visits. I also implemented the return path to upload the day’s changes in chunks.']
    ],
    demo:'Send a record twice, then sync it when the connection returns.'},
   {key:'school',title:'Vivek Vidya',category:'School operations',internal:true,tech:['React','JavaScript','SQLite','PWA','QR scanning','REST APIs'],
    hook:'Can a teacher issue a library book during an outage?',
    what:'Teachers use this installable React PWA to take attendance, record assessments and manage library loans. I built it so the same classroom tasks work with or without an internet connection.',
    parts:[
     ['One interface for two storage paths','I implemented a SQLite equivalent for operations handled by REST APIs online. The offline path reads and writes on the device, keeping the controls and steps familiar for teachers.'],
     ['Class sessions and assessments','I built reusable student lists, attendance controls and forms for recurring scores. Teachers could start a session, track its duration and close it against the right class.'],
     ['Library circulation','I connected QR scanning to the book and student records. The circulation screen supports issuing, returning and reissuing a book, as well as marking a copy lost.']
    ],
    demo:'Try the same library task in offline and online modes.'}
  ]},
 {name:'Matlab Infotech',period:'Jun 2023 – Nov 2023',city:'Vadodara',role:'React Developer',
  focus:'I built configuration and monitoring dashboards and worked with backend developers to resolve API issues in long-running simulations.',
  projects:[{key:'sim',title:'Kobalt Capital',category:'Algorithmic trading',internal:true,tech:['React','Redux Saga','Formik','Yup','Pusher','WebSockets','TradingView'],
   hook:'How would a trading strategy perform with virtual funds?',
   what:'Traders follow live cryptocurrency prices, set up a strategy and compare simulated results. I built the React screens that connect TradingView charts to the configuration form and the running simulation.',
   parts:[
    ['Market data by symbol','I mapped live WebSocket price feeds to the correct TradingView series for multiple coins. Switching the selected coin changes which market the chart displays.'],
    ['Strategy configuration','I built reusable multi-step forms with Formik and Yup to validate algorithm parameters, virtual investment amounts and start and stop times.'],
    ['Tracking an asynchronous run','I used Redux Saga for API requests and Pusher for live status events. I connected those events to timers and loading, success and failure states independently of the price stream.'],
    ['Comparing results','I paired charts with responsive trade tables so users could inspect individual transactions alongside simulated profit or loss across runs.']
   ],
   demo:'Switch coins and run a simulation with sample prices.'}]},
 {name:'Ace Analytics',period:'Jan 2023 – May 2023',city:'Ahmedabad',role:'Software Developer Intern',
  focus:'I worked on insurance operations dashboards. I refactored reusable React components and adjusted state dependencies to reduce unnecessary re-renders.',
  projects:[{key:'grid',title:'Commission Grid',category:'Insurance operations',internal:true,tech:['React','Material UI','MUI Data Grid','Context API','REST APIs'],
   hook:'How much commission has each agent earned?',
   what:'Insurance administrators set commission rates and review payouts against policy sales. I built the forms and tables in React and Material UI so they can trace an agent’s earnings back to the underlying sales.',
   parts:[
    ['Commission configuration','I connected rate inputs and commission tables to agent, policy and sales records. Administrators could review the applicable rate alongside the resulting payout.'],
    ['Searching large datasets','I implemented search, filters and server-side pagination in MUI Data Grid. The UI requests one page of matching records through REST APIs instead of loading the entire dataset.'],
    ['Sharing state between screens','I used React Context for policy and commission data needed across views. I kept individual controls in smaller components so a local change could update just the relevant part of the dashboard.']
   ],
   demo:'Change the sample commission rate to update each payout.'}]}
];

const one = (selector, root=document) => root.querySelector(selector);
const many = (selector, root=document) => Array.from(root.querySelectorAll(selector));
const tabs = one('.companies'), panel = one('#companyPanel'), workSection = one('#work');
const detail = one('#detail'), body = one('#detail-body');
let current=0, selected=[0,0,0,0], simTimer;
const roleContent=[
 ['Customer','Service confirmed','The engineer is due between 10 and 11 am.','My equipment','View booking'],
 ['Engineer','Visit scheduled','Check the equipment details before arriving.','Today’s visits','View equipment'],
 ['Admin','Engineer assigned','The site has coverage. Monitor the repair status.','Active jobs','Review assignment']
];
const labelRow=(left,right)=>'<div class="line-row"><span>'+left+'</span><strong>'+right+'</strong></div>';
const oven='<svg class="oven" viewBox="0 0 62 62" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="4" width="44" height="52" rx="5"/><rect x="15" y="21" width="32" height="28" rx="2"/><path d="M21 27h20M16 56v3M46 56v3M23 13h13"/><circle cx="17" cy="13" r="2"/><circle cx="43" cy="13" r="2"/></svg>';
const tabButtons=(labels,cls)=>'<div class="segments '+cls+'">'+labels.map((s,i)=>'<button type="button" aria-pressed="'+(i===0)+'">'+s+'</button>').join('')+'</div>';
function roleDemo(){return tabButtons(['Customer','Engineer','Admin'],'role-tabs')+'<div class="job"><div class="ovenbox">'+oven+'</div><div><small id="job-section"></small><strong>Commercial oven</strong></div></div><div id="role-output" aria-live="polite"></div>';}
function setupRoles(){
  const buttons=many('.role-tabs button');
  const show=i=>{
   const [role,status,hint,section]=roleContent[i];
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   one('#job-section').textContent=section;
   one('#role-output').innerHTML='<div class="job-status">'+status+'</div><p>'+hint+'</p>';
  };
  buttons.forEach((b,i)=>b.onclick=()=>show(i));show(0);
}
const faults={Oven:['No heat','Door seal damaged','Uneven heating'],Fridge:['Not cooling','Water leak','Ice buildup'],Dishwasher:['Not draining','Spray arm stuck','Detergent fault']};
function field(id,title,choices){
 return '<label class="match-field">'+title+'<select id="'+id+'">'+choices.map(c=>'<option>'+c+'</option>').join('')+'</select></label>';
}
function startKenic(){
 const host=one('[data-demo=repair]'),people=[['Maya',4.6,7],['Sam',4.9,4],['Ellis',4.7,12]];
 const miles=[[1.2,6.8,13.4],[7.5,3.8,19],[11,22,4.2]];
 let site=0,eq='Oven',fault=faults.Oven[0];
 function pick(){
  host.innerHTML='<div class="match-fields">'+field('site-location','Site',['N. London','S. London','Manchester'])+field('equipment','Equipment',Object.keys(faults))+field('fault','Fault',faults[eq])+'</div><small>Choose an engineer</small><div id="people"></div>';
  const location=one('#site-location'),equipment=one('#equipment'),issue=one('#fault');
  location.selectedIndex=site;equipment.value=eq;issue.value=fault;
  location.onchange=()=>{site=location.selectedIndex;list()};
  equipment.onchange=()=>{eq=equipment.value;issue.replaceChildren(...faults[eq].map(t=>new Option(t,t)));fault=issue.value};
  issue.onchange=()=>fault=issue.value;
  function list(){
   one('#people').innerHTML=people.map(([name,stars,years],i)=>'<button class="person"><b>'+name+'</b><span>'+miles[site][i]+' mi</span><span>★ '+stars+'</span><span>'+years+' yrs</span><i>Choose</i></button>').join('');
   many('.person').forEach((b,i)=>b.onclick=()=>request(i,location.value));
  }
  list()
 }
 function request(i,city){
  const name=people[i][0];
  host.innerHTML='<small>Engineer view · '+name+'</small><h4>New repair request</h4><p>'+city+' · '+eq+' · '+fault+'</p><div class="demo-options"><button class="demo-action">Accept request</button><button class="demo-action outline">Cancel request</button></div><button class="textlink backpick">Change engineer</button>';
  one('.backpick').onclick=pick;
  many('.demo-action',host).forEach((button,j)=>button.onclick=()=>{
   host.innerHTML='<small>Customer view · '+city+'</small><h4 role="status">'+name+(j?' cancelled':' accepted')+' your request.</h4><p>'+eq+' · '+fault+'</p><button class="demo-action">'+(j?'Choose another engineer':'Try another request')+'</button>';one('button',host).onclick=pick;one('button',host).focus({preventScroll:true})
  });
  one('button',host).focus({preventScroll:true})
 }
 pick()
}
function demo(key){
 switch(key){
 case 'repair':return '';
 case 'razor':return tabButtons(['Radius','Polygon'],'zone-tabs')+
  `<svg class="zone-map" viewBox="0 0 320 176" role="img" aria-label="Sample delivery area beside a river">
   <rect width="320" height="176" fill="#f3f1e8"/>
   <path d="M0 30H320M0 65H320M0 100H320M0 135H320M30 0V176M76 0V176M122 0V176M168 0V176M220 0V176M271 0V176" stroke="white" stroke-width="5"/>
   <path d="M157 0L172 50L156 111L180 176H218L201 111L212 50L194 0Z" fill="#a3d5ee"/>
   <g fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="2.5">
    <circle data-radius cx="136" cy="88" r="83"/>
    <polygon data-polygon points="55,65 82,15 153,15 164,50 149,111 166,156 80,156 55,112" display="none"/>
   </g>
   <circle cx="136" cy="88" r="6" fill="currentColor" stroke="white" stroke-width="2"/>
   <circle cx="207" cy="89" r="5" fill="#26354b"/>
   <g font-size="13" font-weight="700" fill="#26354b"><text x="89" y="93">Store</text><text x="219" y="94">Far bank</text></g>
  </svg><small role="status" id="zone-status">The radius includes the address across the river.</small>`;
 case 'local':return '<small>Local Wi-Fi · No internet</small><div class="local-map"><div>Nurse</div><span></span><div>Counsellor</div><span></span><div>Doctor</div></div><p class="netinfo" role="status">Three devices found. Ready to share record 07.</p><div class="demo-options"><button class="demo-action" id="share-record">Send to doctor</button><button class="demo-action outline" id="sync-record" disabled>Go online &amp; sync</button></div>';
 case 'nok':return '<small>Home construction request</small><h4>Bathroom tiling</h4><div id="offer" role="status">Waiting for a provider to accept</div><div id="offer-buttons"><button class="demo-action">Accept offer</button><button class="demo-action outline">Let it expire</button></div>';
 case 'school':return tabButtons(['Offline','Online'],'school-tabs')+'<div class="library-row"><div class="tinybook">The<br>Secret<br>Garden</div><div><small>Library · Book 036</small><h4>The Secret Garden</h4></div></div><div id="book-state" role="status">Available · Local SQLite</div><button class="demo-action" id="issue">Issue book</button>';
 case 'sim':return tabButtons(['BTC','ETH','SOL'],'coin-tabs')+'<div class="sim-head"><strong id="coin-name">Bitcoin</strong><span id="run-status" role="status">Ready</span></div><svg class="chart" viewBox="0 0 390 113" aria-label="Illustrative Bitcoin price series" role="img"><path d="M0 20H390M0 57H390M0 94H390" stroke="#dcdde8"/><path d="M0 87L29 66 48 78 77 49 103 61 129 48 156 65 182 32 215 53 239 50 258 24 280 50 301 30 325 51 350 38 373 17 390 25" pathLength="1" stroke="currentColor" stroke-width="3" stroke-linejoin="round" fill="none"/></svg><button class="demo-action" id="run">Run simulation</button>';
 case 'grid':return '<div class="rate"><label for="rate">Commission rate</label><output for="rate" id="rate-val">10%</output><input type="range" id="rate" min="1" max="20" value="10"></div><div id="grid-demo"></div>';
 }
}
function setupDemo(key){
 let simTimer;if(key==='repair')startKenic();
 if(key==='razor'){
  const options=many('.zone-tabs button');
  options.forEach((button,index)=>button.onclick=()=>{
   options.forEach((item,i)=>item.setAttribute('aria-pressed',String(i===index)));
   one('[data-radius]').setAttribute('display',index?'none':'inline');
   one('[data-polygon]').setAttribute('display',index?'inline':'none');
   one('#zone-status').textContent=index?'The polygon follows the shoreline and excludes the far bank.':'The radius includes the address across the river.';
  });
 }
 if(key==='local'){
  const send=one('#share-record'),sync=one('#sync-record'),status=one('.netinfo'),route=one('.local-map'),network=one('[data-demo=local] small');
  let saved=false,online=false;
  send.onclick=()=>{
   if(online){
    online=false;saved=false;send.textContent='Send to doctor';network.textContent='Local Wi-Fi · No internet';
    status.textContent='Three devices found. Ready to share record 07.';return;
   }
   send.disabled=true;sync.disabled=true;route.classList.add('transmitting');
   status.textContent='Sending record 07 in three chunks over Wi-Fi…';
   simTimer=setTimeout(()=>{
    route.classList.remove('transmitting');
    status.textContent=saved?'Already stored. The doctor still has one copy.':'Three chunks received. One record saved in SQLite.';
    send.textContent='Send again';send.disabled=false;sync.disabled=false;saved=true;
   },870);
  };
  sync.onclick=()=>{
   if(!saved||online)return;
   send.disabled=true;sync.disabled=true;network.textContent='Online · Server sync';
   status.textContent='Syncing the local record in chunks…';
   simTimer=setTimeout(()=>{
    online=true;send.disabled=false;send.textContent='Start over';
    status.textContent='Sync complete. One record on the server.';
   },870);
  };
 }
 if(key==='nok'){
  const offers=one('#offer-buttons'), label=one('#offer');
  const initial=offers.innerHTML;
  offers.onclick=e=>{
   if(e.target.tagName!=='BUTTON')return;
   const reset=e.target.textContent==='Reset request';
   label.textContent=reset?'Waiting for a provider to accept':e.target.textContent==='Accept offer'?'Accepted · Provider assigned':'Timed out · Admin can now assign a provider';
   offers.innerHTML=reset?initial:'<button class="demo-action">Reset request</button>';
   one('button',offers).focus({preventScroll:true});
  };
 }
 if(key==='school'){
  const modes=many('.school-tabs button'),issued=[false,false],issue=one('#issue');
  let mode=0;
  const renderBook=()=>{
   modes.forEach((b,i)=>b.setAttribute('aria-pressed',String(mode===i)));
   one('#book-state').textContent=(issued[mode]?'Issued to student 07':'Available')+' · '+(mode?'Online API':'Local SQLite');
   issue.textContent=issued[mode]?'Return book':'Issue book';
  };
  modes.forEach((b,i)=>b.onclick=()=>{mode=i;renderBook()});
  issue.onclick=()=>{issued[mode]=!issued[mode];renderBook()};
 }
 if(key==='sim'){
  const coins=many('.coin-tabs button'),chart=one('.chart'),curve=one('.chart path:last-child');
  const samples=[['Bitcoin',curve.getAttribute('d')],['Ethereum','M0 71L23 52 55 65 72 72 100 39 135 45 164 20 198 29 214 11 238 42 267 37 281 68 306 45 344 31 370 50 390 29'],['Solana','M0 30L26 19 47 26 70 16 105 50 128 36 149 68 175 45 200 60 221 93 248 75 272 94 310 68 337 70 368 55 390 46']];
  coins.forEach((b,i)=>b.onclick=()=>{
   clearTimeout(simTimer);chart.classList.remove('running');
   coins.forEach((c,j)=>c.setAttribute('aria-pressed',String(i===j)));
   curve.setAttribute('d',samples[i][1]);one('#coin-name').textContent=samples[i][0];
   chart.setAttribute('aria-label','Illustrative '+samples[i][0]+' price series');
   one('#run-status').textContent='Ready';one('#run').disabled=false;one('#run').textContent='Run simulation';
  });
  one('#run').onclick=e=>{
   const el=e.target, chart=one('.chart'),status=one('#run-status');
   el.disabled=true;chart.classList.remove('running');void chart.clientWidth;chart.classList.add('running');
   status.textContent='Running';el.textContent='Running…';
   simTimer=setTimeout(()=>{status.textContent='Complete';el.textContent='Run again';el.disabled=false;},2250);
  };
 }
 if(key==='grid'){
  const slider=one('#rate');
  const update=()=>{
   one('#rate-val').value=slider.value+'%';slider.setAttribute('aria-valuetext',slider.value+' percent');
   one('#grid-demo').innerHTML=['Agent 01','Agent 02','Agent 03'].map((a,i)=>{
    let sale=[15000,26000,32000][i];return labelRow(a+' · ₹'+sale.toLocaleString('en-IN'),'₹'+(sale*slider.value/100).toLocaleString('en-IN'));
   }).join('');
  };slider.oninput=update;update();
 }
}

function showDetails(label,html,mode){
 detail.style.removeProperty('--accent');detail.dataset.mode=mode;
 one('#detail-type').textContent=label;
 body.innerHTML=html;
 detail.showModal();
 detail.scrollTop=0;
}
one('#close-detail').onclick=()=>detail.close();
detail.addEventListener('click',event=>{
 if(event.target!==detail)return;
 const r=detail.getBoundingClientRect();
 if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)detail.close();
});
// Only for the local, authored descriptions. External testimonials use textContent.
const techNames=/\b(React Native|React Context|React|JavaScript|TypeScript|Redux (?:Toolkit|Thunk|Saga)|Google (?:Maps|Places)|WebSockets?|Stripe|SQLite|UDP|TCP|Wi-Fi|Capacitor|Razorpay|HERE Maps|Angular Material|Angular|Next\.js|REST APIs?|APIs?|PWA|TradingView|Pusher|Formik|Yup|Material UI|MUI Data Grid|Context API|QR scanning)\b/g;
const markTech=copy=>copy.replace(techNames,'<strong class="tech-mention">$1</strong>');
const technologies=p=>'<ul class="skills">'+p.tech.map(t=>'<li>'+t+'</li>').join('')+'</ul>';
function caseStudy(current){
 const company=companies[current],p=company.projects[selected[current]];
 const intro='<h2 id="detail-title">'+p.title+'</h2><p class="role-info">'+company.role+' · '+company.name+'</p>';
 const sections='<ol class="features">'+p.parts.map(([h,d])=>'<li><h3>'+h+'</h3><p>'+markTech(d)+'</p></li>').join('')+'</ol>';
 const perspectives=p.key==='repair'?'<h3>One booking, three views</h3><p>Switch roles to see a sample repair after assignment.</p><div class="demo-card role-demo">'+roleDemo()+'</div>':'';
 showDetails('Case study / '+p.category,intro+sections+perspectives,'case');
 detail.style.setProperty('--accent',getComputedStyle(parts[current]).getPropertyValue('--accent'));
 if(p.key==='repair')setupRoles();
}
function openProduct(p){
 return p.url?'<a class="pill live-project" href="'+p.url+'" target="_blank" rel="noopener noreferrer">'+p.linkLabel+' <span aria-hidden="true">↗</span></a>':'';
}
function renderProject(current,section){
 const company=companies[current],p=company.projects[selected[current]];
 const d=one('.project-data',section);
 d.innerHTML='<div class="project-copy"><p class="eyebrow">'+p.category+(p.internal?' · Internal':'')+'</p><h3>'+p.title+'</h3><h4>'+p.hook+'</h4><p>'+markTech(p.what)+'</p>'+technologies(p)+'<div class="project-actions"><button class="btn read-story" aria-haspopup="dialog">Read case study</button>'+openProduct(p)+'</div></div>'+
 '<div class="prototype"><div class="preview-cap"><span>Interactive example</span><span>Sample data</span></div><div class="demo-card" data-demo="'+p.key+'">'+demo(p.key)+'</div><p class="demo-hint">'+p.demo+'</p></div>';
 many('.subprojects button',section).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected[current])));
 one('.read-story',d).onclick=()=>caseStudy(current);setupDemo(p.key);
}
const parts=companies.map((co,i)=>{
 const b=document.createElement('button'),article=document.createElement('article');
 b.innerHTML='<strong>'+co.name+'</strong><small>'+co.projects.length+' project'+(co.projects.length>1?'s':'')+'</small>';tabs.append(b);
 article.id='company-'+i;b.setAttribute('aria-controls',article.id);article.setAttribute('aria-label',co.name);
 article.innerHTML='<div class="company-intro"><div><h3>'+co.name+'</h3><strong>'+co.role+'</strong><span>'+co.city+' · '+co.period+'</span></div><p>'+markTech(co.focus)+'</p></div>'+
 (co.projects.length>1?'<div class="subprojects" role="group" aria-label="Projects at '+co.name+'">'+co.projects.map(p=>'<button>'+p.title+'</button>').join('')+'</div>':'')+
 '<div class="project-data"></div>';
 panel.append(article);
 many('.subprojects button',article).forEach((btn,j)=>btn.onclick=()=>{selected[i]=j;renderProject(i,article)});
 renderProject(i,article);
 b.onclick=()=>{window.scrollTo({top:scrollY+article.getBoundingClientRect().top-tabs.offsetHeight-one('#header').offsetHeight-8,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})};
 return article
});
function trackCompanies(){
 const edge=one('#header').offsetHeight+tabs.offsetHeight+innerHeight*.22;
 const i=Math.max(0,parts.findLastIndex(p=>p.getBoundingClientRect().top<edge));
 if(workSection.dataset.company===String(i)&&tabs.querySelector('[aria-current]'))return;
 workSection.dataset.company=i;
 many('button',tabs).forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));if(i===j)b.setAttribute('aria-current','location');else b.removeAttribute('aria-current')})
}
trackCompanies();
window.addEventListener('scroll',trackCompanies,{passive:true});window.addEventListener('resize',trackCompanies);
