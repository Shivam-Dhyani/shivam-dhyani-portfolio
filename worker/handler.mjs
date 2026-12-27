const resume='/Shivam_Dhyani_Resume.pdf';
const topmate='https://topmate.io/shivam_dhyani';
const drive='https://drive.google.com/file/d/1IPfV8I4q0G_UTYn516HY5dE2KKcKasCu/view?usp=drivesdk';
const textOf=html=>html.replace(/<(script|style|noscript|svg)\b[^>]*>[\s\S]*?<\/\1>/gi,' ').replace(/<!--[\s\S]*?-->/g,'').replace(/<[^>]*>/g,' ').replace(/&quot;/g,'"').replace(/&amp;/g,'&').replace(/&#x27;|&#39;|&apos;/g,"'").replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
function parseProfile(html){
 const info=textOf(html.match(/<aside\b[^>]*>([\s\S]*?)<\/aside>/i)?.[1] || html);
 const profileText=textOf(html);
 const stats=info.match(/([1-5](?:\.\d+)?)\s*\/\s*5\s*([\d,]+)\s*ratings?\s*([\d,]+)\s*bookings?\s*([\d,]+)\s*testimonials?/i)||profileText.match(/([1-5](?:\.\d+)?)\s*\/\s*5\D{0,18}([\d,]+)\s*ratings?\D{0,40}([\d,]+)\s*bookings?\D{0,40}([\d,]+)\s*testimonials?/i);
 if(!stats)console.log('Topmate profile layout',html.length,profileText.length,profileText.match(/.{0,30}ratings.{0,70}/i)?.[0]||profileText.slice(0,86));
 if(!stats)return null;
 const pinned=[];
 for(const [,figure] of html.matchAll(/<figure\b[^>]*>([\s\S]*?)<\/figure>/gi)){
  if(!/\bPinned\b/i.test(textOf(figure)))continue;
  const quote=figure.match(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/i);
  if(!quote)continue;
  const text=textOf(quote[1]).slice(0,1600);
  if(text&&!pinned.some(r=>r.text===text))pinned.push({text,pinned:true});
  if(pinned.length>=6)break;
 }
 const [,stars,ratings,bookings,count]=stats;
 return {stars,ratings,bookings,count,pinned,checked:Date.now()};
}
let recent=null,nextCheck=0,checking;
async function poll(){
 try{
  const res=await fetch(topmate,{headers:{Accept:'text/html'},signal:AbortSignal.timeout(6500)});
  if(!res.ok) console.log('Topmate profile fetch',res.status);
  if(res.ok){
   const fresh=parseProfile(await res.text());
   if(fresh){recent=fresh;console.log('Topmate updated',fresh.ratings,fresh.bookings)}
  }
 }catch(e){console.log('Topmate profile fetch',e.name,e.message.slice(0,130))}
 nextCheck=Date.now()+(recent?600000:120000);
}
async function profile(){
 if(Date.now()>nextCheck){checking??=poll().finally(()=>{checking=null});await checking}
 return Response.json(recent||{checked:null},{headers:{'Cache-Control':'public, max-age=120'}})
}
function bytes(s){return Uint8Array.from(atob(s),c=>c.charCodeAt(0))}
export default {async fetch(request){
 const {pathname}=new URL(request.url);
 if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405});
 if(pathname==='/api/mentoring')return profile();
 const path=pathname==='/'?'/index.html':pathname;
 if(path===resume)return new Response(null,{status:302,headers:{Location:drive,'Cache-Control':'no-store'}});
 if(!Object.hasOwn(assets,path))return new Response('Page not found',{status:404});
 const [type,encoded]=assets[path];
 const data=bytes(encoded);
 const headers={'Content-Type':type+(type.startsWith('text/')?'; charset=utf-8':''),'X-Content-Type-Options':'nosniff','Cache-Control':path.startsWith('/assets/')?'public, max-age=86400':'no-cache','Content-Length':String(data.length)};
 return new Response(request.method==='HEAD'?null:data,{headers});
}};
