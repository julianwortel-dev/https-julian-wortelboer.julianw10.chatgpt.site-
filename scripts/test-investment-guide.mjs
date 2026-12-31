import assert from 'node:assert/strict';
import handler from '../api/investment-guide.js';
const fields={name:'Example User',email:'example@example.com',role:'Investor',stage:'Exploring an idea',location:'Miami, USA',consent:'yes'};
const send=async({method='POST',origin='https://www.julianwortelboer.com',host='www.julianwortelboer.com',body=fields}={})=>{
 const out={headers:{},setHeader(k,v){this.headers[k]=v;},status(v){this.code=v;return this;},send(v){this.body=v;return this;}};
 await handler({method,headers:{origin,host},body},out);return out;
};
process.env.VERCEL_ENV='production';
process.env.ROADMAP_REVIEW_EMAIL='owner@example.com';
process.env.ROADMAP_FROM_EMAIL='Mock <guide@example.com>';
delete process.env.RESEND_API_KEY;
assert.equal((await send({method:'GET'})).code,405);
assert.equal((await send({origin:'https://evil.example'})).code,403);
assert.equal((await send({body:{...fields,consent:''}})).code,400);
assert.equal((await send({body:{...fields,email:'broken'}})).code,400);
assert.equal((await send()).code,503);
process.env.RESEND_API_KEY='mock-test-key';
let callCount=0;
global.fetch=async(url,opts)=>{
 callCount++; assert.equal(url,'https://api.resend.com/emails');
 const d=JSON.parse(opts.body);assert.equal(d.to[0],'owner@example.com');assert.equal(d.reply_to,fields.email);assert.match(d.html,/Example User/);assert.match(d.html,/No newsletter subscription/);
 return {ok:true};
};
const result=await send({body:new URLSearchParams(fields).toString()});
assert.equal(result.code,303);assert.equal(result.headers.Location,'/guide-request-complete.html');assert.match(result.body,/10-costliest-mistakes-opening-a-padel-club.pdf/);assert.equal(result.headers['Cache-Control'],'no-store');assert.equal(callCount,1);
assert.equal((await send({body:{...fields,website:'bot'}})).code,200);assert.equal(callCount,1);
global.fetch=async()=>({ok:false,status:403,json:async()=>({name:'validation_error'})});
const failed=await send();assert.equal(failed.code,502);assert.match(failed.body,/Download the PDF now/);assert.match(failed.body,/not been confirmed/);
console.log('PASS: method, origin, consent, validation, missing config, email capture, download, bot trap and provider failure');
