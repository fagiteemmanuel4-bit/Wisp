import {neon} from '@neondatabase/serverless';
/* Public settings live here, so Vercel only has to supply DATABASE_URL (the Neon integration adds it). */
export const AUTH=process.env.NEON_AUTH_URL||'https://ep-royal-unit-bhoxzlbk.neonauth.c-10.eu-central-1.aws.neon.tech/campus_cart/auth';
export const ADMIN=(process.env.ADMIN_EMAIL||'ayodelee87@gmail.com').toLowerCase();
export const db=()=>{const u=new URL(process.env.DATABASE_URL||process.env.POSTGRES_URL);u.pathname='/campus_cart';return neon(u.toString())};
export async function user(req){
  const r=await fetch(AUTH+'/get-session',{headers:{cookie:req.headers.cookie||''}});
  const u=r.ok?(await r.json())?.user:null;
  return u?.emailVerified?u:null;
}
export const clean=v=>typeof v=='string'?v.replace(/[<>"'`\\]/g,'’').slice(0,2000):v;
