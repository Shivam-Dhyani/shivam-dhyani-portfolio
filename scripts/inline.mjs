import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
const types={png:'image/png',css:'text/css',html:'text/html',js:'text/javascript',woff:'font/woff',webp:'image/webp',jpg:'image/jpeg',svg:'image/svg+xml',txt:'text/plain'};
const files={};
for(let path of readdirSync('web',{recursive:true,withFileTypes:true})){
 if(!path.isFile())continue;
 const name=path.parentPath.slice(3)+'/'+path.name,mime=types[name.split('.').at(-1)];
 if(!mime)throw Error(name);
 files[name]=[mime,readFileSync('web'+name).toString('base64')];
}
writeFileSync('worker/index.js',readFileSync('worker/mentoring.mjs','utf8')+readFileSync('worker/handler.mjs','utf8')+'\nconst assets='+JSON.stringify(files)+';\n');
