'use strict';
// Offline reference only. No network, credentials, or n8n deployment.
const {createHmac,timingSafeEqual}=require('node:crypto');
const assert=require('node:assert/strict');
function same(a,b){if(typeof a!=='string'||typeof b!=='string')return false;const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y);}
function handshake(q,token){return token&&q['hub.mode']==='subscribe'&&typeof q['hub.challenge']==='string'&&q['hub.challenge']&&same(q['hub.verify_token'],token)?{status:200,body:q['hub.challenge']}:{status:403,body:'Forbidden'};}
function inbound(raw,signature,{secret,waba,phone}){
 if(!secret||!waba||!phone)throw new Error('CONFIG_MISSING');
 if(!Buffer.isBuffer(raw)||typeof signature!=='string'||!/^sha256=[a-f0-9]{64}$/.test(signature)||!same(signature,'sha256='+createHmac('sha256',secret).update(raw).digest('hex')))throw new Error('SIGNATURE_INVALID');
 const body=JSON.parse(raw.toString('utf8'));if(body.object!=='whatsapp_business_account')throw new Error('OBJECT_INVALID');
 const rows=[];for(const e of body.entry||[]){if(e.id!==waba)continue;for(const c of e.changes||[]){const v=c.value||{};if(c.field!=='messages'||v.metadata?.phone_number_id!==phone)continue;for(const m of v.messages||[]){if(m.type!=='text'||typeof m.id!=='string'||!m.id||typeof m.from!=='string'||!m.from||typeof m.text?.body!=='string')continue;rows.push({key:JSON.stringify([waba,phone,m.id]),wamid:m.id,from:m.from,text:m.text.body});}}}return rows;
}
function correlate(original,response){if(response?.key!==original.key||typeof response.reply!=='string'||!response.reply.trim())throw new Error('CORRELATION_INVALID');return {to:original.from,reply:response.reply};}
module.exports={handshake,inbound,correlate};
if(require.main===module){
 const cfg={secret:'synthetic-secret',waba:'test-waba',phone:'test-phone'},q={'hub.mode':'subscribe','hub.challenge':'123','hub.verify_token':'test-token'};
 const msg=(id,from)=>({id,from,type:'text',text:{body:'synthetic'}});
 const change=(phone,messages)=>({field:'messages',value:{metadata:{phone_number_id:phone},messages}});
 const payload={object:'whatsapp_business_account',entry:[{id:cfg.waba,changes:[change(cfg.phone,[msg('1','A'),msg('2','B')]),change('other',[msg('3','C')])]},{id:'other',changes:[change(cfg.phone,[msg('4','D')])]}]};
 const raw=Buffer.from(JSON.stringify(payload));const sign=x=>'sha256='+createHmac('sha256',cfg.secret).update(x).digest('hex');
 const cases=[['valid GET',()=>assert.deepEqual(handshake(q,'test-token'),{status:200,body:'123'})],['invalid GET',()=>assert.equal(handshake(q,'different').status,403)],['missing signature',()=>assert.throws(()=>inbound(raw,null,cfg),/SIGNATURE_INVALID/)],['modified bytes',()=>assert.throws(()=>inbound(Buffer.concat([raw,Buffer.from(' ')]),sign(raw),cfg),/SIGNATURE_INVALID/)],['tenant filter and batch',()=>assert.deepEqual(inbound(raw,sign(raw),cfg).map(x=>x.from),['A','B'])],['stable distinct idempotency keys',()=>{const r=inbound(raw,sign(raw),cfg);assert.notEqual(r[0].key,r[1].key);assert.equal(inbound(raw,sign(raw),cfg)[0].key,r[0].key);}],['recipient correlation',()=>{const r=inbound(raw,sign(raw),cfg);assert.equal(correlate(r[1],{key:r[1].key,reply:'B reply'}).to,'B');assert.throws(()=>correlate(r[0],{key:r[1].key,reply:'B reply'}),/CORRELATION_INVALID/);}],['status-only',()=>{const p=Buffer.from(JSON.stringify({object:payload.object,entry:[{id:cfg.waba,changes:[change(cfg.phone,[])]}]}));assert.equal(inbound(p,sign(p),cfg).length,0);}]];
 for(const [name,test] of cases){test();console.log('PASS '+name);}console.log(cases.length+'/'+cases.length+' PASS; no durable claim store or live E2E tested');
}
