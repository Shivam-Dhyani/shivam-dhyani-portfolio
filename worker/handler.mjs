const resume='/Shivam_Dhyani_Resume.pdf';
const drive='https://drive.google.com/file/d/1IPfV8I4q0G_UTYn516HY5dE2KKcKasCu/view?usp=drivesdk';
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
