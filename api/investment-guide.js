import { createHash } from 'node:crypto';
const CANONICAL = new Set(['julianwortelboer.com','www.julianwortelboer.com']);
const PAGE = '/padel-club-investment-guide';
const GUIDE = '/assets/resources/10-costliest-mistakes-opening-a-padel-club.pdf';
const ROLES = new Set(['Investor','Future club owner','Existing club owner/operator','Club manager','Other']);
const STAGES = new Set(['Exploring an idea','Evaluating a site','Planning or construction','Already operating','Other']);
const clean = value => typeof value === 'string' ? value.trim() : '';
const htmlEscape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
function page(title,message,success=false){
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>'+title+' | Julian Wortelboer</title><style>*{box-sizing:border-box}body{background:#f5f2eb;color:#171717;font:17px/1.6 Arial,sans-serif;margin:0;padding:7vh 20px}main{max-width:700px;margin:auto;border-top:7px solid #ffc638;background:#fff;padding:clamp(24px,5vw,52px)}h1{font-size:clamp(32px,5vw,53px);line-height:1.05;letter-spacing:-.04em;margin:.5em 0}p{margin:1em 0}a.btn{display:inline-block;background:#ffc638;padding:14px 20px;font-weight:bold;text-decoration:none;color:#171717;margin:10px 0}a{color:inherit}hr{border:0;border-top:1px solid #ddd;margin:30px 0}.label{font-size:12px;letter-spacing:.13em;font-weight:bold;text-transform:uppercase}</style></head><body><main><p class="label">Julian Wortelboer · The Padel Business Series</p><h1>'+title+'</h1><p>'+message+'</p>'+(success?'<a class="btn" href="'+GUIDE+'" download>Download the PDF →</a><hr><h2>Ready for the next step?</h2><p>Take the complimentary <a href="/padel-club-growth-roadmap">Padel Club Growth Roadmap</a> or <a href="/contact">discuss your project with Julian</a>.</p>':'<a class="btn" href="'+PAGE+'">Return to the guide</a><p>Still having trouble? <a href="/contact">Contact Julian</a>.</p>')+'<p><a href="/">Back to home</a></p></main></body></html>';
}
export default async function handler(req,res){
  res.setHeader('Content-Type','text/html; charset=utf-8');
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Robots-Tag','noindex');
  res.setHeader('X-Content-Type-Options','nosniff');
  const reply=(status,title,message,success=false)=>res.status(status).send(page(title,message,success));
  if(req.method!=='POST') {res.setHeader('Allow','POST');return reply(405,'Get the free guide','Please complete the guide request form.');}
  const host=clean(req.headers.host).toLowerCase();
  const preview=process.env.VERCEL_ENV!=='production' && /^https-julian-wortelboer-julianw10-[a-z0-9-]+\.vercel\.app$/.test(host);
  if(!(CANONICAL.has(host)||preview)||clean(req.headers.origin)!=='https://'+host)return reply(403,'Unable to submit','Please use the guide form on our website.');
  if(Number(req.headers['content-length']||0)>15000)return reply(413,'Submission too large','Please shorten your details.');
  let body=req.body;
  if(typeof body==='string')body=Object.fromEntries(new URLSearchParams(body));
  if(!body||typeof body!=='object'||Array.isArray(body))body={};
  const values={name:clean(body.name),email:clean(body.email).toLowerCase(),role:clean(body.role),stage:clean(body.stage),location:clean(body.location)};
  if(clean(body.website))return reply(200,'Your guide is ready','Download your copy below.',true);
  if(values.name.length<2||values.name.length>120||values.email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)||!ROLES.has(values.role)||!STAGES.has(values.stage)||values.location.length<1||values.location.length>120||body.consent!=='yes')return reply(400,'Please check your details','Complete your name, email, role, project stage, location and consent.');
  const apiKey=process.env.RESEND_API_KEY;
  if(!apiKey)return reply(503,'Guide requests are being configured','Please try again shortly, or contact Julian directly.');
  const reviewEmail=process.env.ROADMAP_REVIEW_EMAIL||'julianwortel@gmail.com';
  const fromEmail=process.env.ROADMAP_FROM_EMAIL||'Padel Club Growth Roadmap <roadmap@julianwortelboer.com>';
  const leadId=createHash('sha256').update(JSON.stringify(values)+'|'+new Date().toISOString().slice(0,10)).digest('hex');
  const rows=Object.entries(values).map(([key,value])=>'<tr><th style="text-align:left;padding:8px;border-bottom:1px solid #ddd">'+htmlEscape(key)+'</th><td style="padding:8px;border-bottom:1px solid #ddd">'+htmlEscape(value)+'</td></tr>').join('');
  const message='<div style="font:16px/1.5 Arial,sans-serif;max-width:650px"><div style="background:#ffc638;padding:20px"><h1 style="margin:0">New padel investment guide lead</h1></div><p>A visitor requested The 10 Costliest Mistakes When Opening a Padel Club.</p><table style="width:100%;border-collapse:collapse">'+rows+'</table><p>Consent: guide delivery and project-related follow-up only. No newsletter subscription.</p><p>Source: julianwortelboer.com/padel-club-investment-guide</p></div>';
  try {
    const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+apiKey,'Content-Type':'application/json','Idempotency-Key':'investment-guide-'+leadId},body:JSON.stringify({from:fromEmail,to:[reviewEmail],reply_to:values.email,subject:'New padel investment guide lead',html:message}),signal:AbortSignal.timeout(9000)});
    if(!response.ok)throw Error('Email provider rejected request');
    // The guide is delivered on-screen even if the optional transactional email is delayed.
    // This is a requested resource email, not newsletter or marketing enrollment.
    const origin='https://www.julianwortelboer.com';
    const guideUrl=origin+GUIDE;
    const deliveryHtml='<div style="font:16px/1.6 Arial,sans-serif;max-width:650px"><h1>Your padel club investment guide</h1><p>Hello '+htmlEscape(values.name)+',</p><p>Thank you for requesting <strong>The 10 Costliest Mistakes When Opening a Padel Club</strong>.</p><p><a href="'+guideUrl+'" style="display:inline-block;background:#ffc638;color:#171717;font-weight:bold;padding:14px 20px;text-decoration:none">Download your free PDF</a></p><p>The guide includes a 20-question readiness assessment. When you are ready, explore the <a href="'+origin+'/padel-club-growth-roadmap">Padel Club Growth Roadmap</a>.</p><p>Julian Wortelboer<br>Chief Padel Officer &amp; Business Development, ICON Padel Club<br>Co-Founder, Padel Smash Academy &amp; Padel Smash TV</p><p style="font-size:12px;color:#666">You received this one-time email because you requested the guide. You have not been subscribed to a newsletter.</p></div>';
    try {
      await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+apiKey,'Content-Type':'application/json','Idempotency-Key':'investment-guide-delivery-'+leadId},body:JSON.stringify({from:fromEmail,to:[values.email],subject:'Your free padel club investment guide',html:deliveryHtml}),signal:AbortSignal.timeout(9000)});
    } catch {
      // Do not block the requested download if the email service is unavailable.
    }
    return reply(200,'Your guide is ready.','Thank you for your interest. Download the free PDF and use the readiness assessment to identify your next decisions.',true);
  } catch {return reply(502,'We could not complete your request','Please try again shortly. Your guide request has not been confirmed.');}
}
