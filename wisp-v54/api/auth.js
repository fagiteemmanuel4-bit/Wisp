import {AUTH} from './_auth.js';
/* Forwards /api/auth/* to Neon Auth with clean headers. A plain Vercel rewrite adds
   x-forwarded-host, which Neon rejects with INVALID_HOSTNAME. */
const PASS=['cookie','content-type','accept','origin','referer','user-agent','x-forwarded-for'];
export default async function handler(req,res){
  res.setHeader('Cache-Control','no-store');
  const {__path,...query}=req.query;
  const path=[].concat(__path||[]).join('/');
  if(!/^[\w-]+(\/[\w-]+)*\/?$/.test(path))return res.status(404).json({message:'Not found.'});
  const url=new URL(AUTH+'/'+path);
  for(const [k,v] of Object.entries(query))for(const x of [].concat(v))url.searchParams.append(k,x);
  const headers={};
  for(const h of PASS)if(req.headers[h])headers[h]=req.headers[h];
  const hasBody=!['GET','HEAD'].includes(req.method);
  let body;
  if(hasBody&&req.body!==undefined)body=typeof req.body=='string'||Buffer.isBuffer(req.body)?req.body:JSON.stringify(req.body);
  try{
    const r=await fetch(url,{method:req.method,headers,body,redirect:'manual'});
    for(const h of ['content-type','location','set-auth-jwt']){const v=r.headers.get(h);if(v)res.setHeader(h,v)}
    const cookies=r.headers.getSetCookie();
    if(cookies.length)res.setHeader('Set-Cookie',cookies.map(c=>c.replace(/;\s*Domain=[^;]+/i,'')));
    res.status(r.status).send(Buffer.from(await r.arrayBuffer()));
  }catch(e){
    console.error('auth proxy failed',path,e.message);
    res.status(502).json({message:'Sign-in is unavailable right now. Try again.'});
  }
}
