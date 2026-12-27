const {authorized,readRecords,workbook}=require('../lib/export.cjs');
module.exports=async function(req,res){
 res.setHeader('Cache-Control','no-store, private');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');
 if(process.env.VERCEL_ENV!=='production')return res.status(403).send('Exports disabled in preview.');
 if(req.method!=='POST')return res.status(405).send('Use the owner export page.');
 if(req.headers.origin!=='https://get-your-lore.vercel.app'||Number(req.headers['content-length']||0)>1024)return res.status(403).send('Forbidden');
 let b=req.body;if(typeof b==='string'){try{b=JSON.parse(b)}catch{return res.status(400).send('Invalid request')}}
 if(!authorized(b?.password,process.env.LORE_EXPORT_PASSWORD))return res.status(401).send('Incorrect owner password.');
 try{
  const blob=require('@vercel/blob');const [subs,eng]=await Promise.all([readRecords(blob,'lore/submissions/'),readRecords(blob,'lore/engagement/')]);const file=await workbook(subs,eng);
  res.setHeader('Content-Type','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition','attachment; filename="LORE-user-data-'+new Date().toISOString().slice(0,10)+'.xlsx"');
  return res.status(200).send(file);
 }catch{return res.status(503).send('Export unavailable. Large exports above 5,000 records per group must be handled separately.')}
}
