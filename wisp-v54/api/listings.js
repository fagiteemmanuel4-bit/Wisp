import {db,user,clean} from './_auth.js';
const pic=v=>typeof v=='string'&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v);
export default async function handler(req,res){
  res.setHeader('Cache-Control','no-store');
  const sql=db();
  if(req.method=='GET'){
    const rows=await sql`select l.num,l.details,l.image_urls[1] as img,u.full_name,l.seller_id from listings l
      join users u on u.id=l.seller_id where l.status='active' and not u.banned order by l.created_at desc,l.num desc limit 400`;
    return res.json(rows.map(r=>({...r.details,id:Number(r.num),sid:r.seller_id,by:r.full_name,img:r.img||'img/campus.jpeg'})));
  }
  if(req.method!='POST')return res.status(405).end();
  const u=await user(req);
  if(!u)return res.status(401).json({message:'Please sign in.'});
  const [me]=await sql`select banned from users where id=${u.id}`;
  if(!me||me.banned)return res.status(403).json({message:'You can’t post.'});
  const {img,imgs,id,sid,by,media,...rest}=req.body||{};
  const d={};
  for(const [k,v] of Object.entries(rest))d[clean(k)]=Array.isArray(v)?v.slice(0,20).map(clean):v&&typeof v=='object'?JSON.parse(JSON.stringify(v),(_,x)=>clean(x)):clean(v);
  if(d.link&&!/^(https:\/\/|\+?[\d ]{7,20}$)/.test(d.link))d.link='';
  const title=String(d.t||''),price=Number(d.p);
  if(title.length<3||title.length>160||!(price>=0))return res.status(400).json({message:'Check the name and price.'});
  const photos=(Array.isArray(imgs)?imgs:[img]).filter(pic).slice(0,4);
  const [row]=await sql`insert into listings(seller_id,title,description,category,price,campus,image_urls,details)
    values(${u.id},${title},${String(d.d||'')},${String(d.c||'Other')},${price},${String(d.u||'')},${photos},${JSON.stringify(d)}) returning num`;
  res.json({id:Number(row.num),sid:u.id});
}
