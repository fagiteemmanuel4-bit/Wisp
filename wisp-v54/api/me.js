import {db,user,clean,ADMIN} from './_auth.js';
export default async function handler(req,res){
  res.setHeader('Cache-Control','no-store');
  const u=await user(req);
  if(!u)return res.status(401).json({message:'Please sign in.'});
  const sql=db(),b=(req.method=='POST'&&req.body)||{};
  const name=clean(String(b.name||'')).slice(0,80),campus=clean(String(b.campus||'')).slice(0,120);
  const list=Array.isArray(b.interests)?b.interests.slice(0,10).map(x=>clean(String(x))):[];
  const admin=u.email.toLowerCase()===ADMIN;
  const [p]=await sql`insert into users(id,email,full_name,role,email_verified_at,campus,interests)
    values(${u.id},${u.email},${name||clean(u.name)||''},${admin?'admin':'student'},now(),${campus},${list})
    on conflict(id) do update set
      full_name=coalesce(nullif(${name},''),users.full_name),
      campus=coalesce(nullif(${campus},''),users.campus),
      interests=case when ${list.length}>0 then excluded.interests else users.interests end,
      role=excluded.role, updated_at=now()
    returning full_name,campus,interests,role,banned`;
  res.json({name:p.full_name,campus:p.campus,interests:p.interests,admin,banned:p.banned});
}
