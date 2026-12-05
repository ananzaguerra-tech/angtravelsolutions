'use strict';
// Offline adapter only. No HTTP server, n8n deployment, secrets or writes.
// cfg and secret must come from independently verified internal configuration.
// Use exact raw HTTP bytes (n8n Raw Body binary buffer), never JSON.stringify(body).
// Persist every returned hold event and apply gate revision before acknowledging.
// This adapter does not implement receipt deduplication, transactions or ACK.
const {createHmac,timingSafeEqual}=require('node:crypto');
const {TextDecoder}=require('node:util');
const {classifyAccountUpdates}=require('./ANG_CONCIERGE_ACCOUNT_UPDATE_GATE_REFERENCE.js');
function authenticatedAccountUpdates(raw,signature,secret,cfg){
 if(typeof secret!=='string'||!secret.trim())throw new Error('CONFIG_MISSING');
 if(!Buffer.isBuffer(raw)||typeof signature!=='string'||!/^sha256=[a-f0-9]{64}$/.test(signature))throw new Error('SIGNATURE_INVALID');
 const expected=createHmac('sha256',secret).update(raw).digest();
 const supplied=Buffer.from(signature.slice(7),'hex');
 if(!timingSafeEqual(expected,supplied))throw new Error('SIGNATURE_INVALID');
 let body;
 try{body=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(raw));}catch{throw new Error('INVALID_BODY');}
 return classifyAccountUpdates(body,true,cfg);
}
module.exports={authenticatedAccountUpdates};
if(require.main===module){
 const assert=require('node:assert/strict');
 const cfg={waba:'101',owner:'202',app:'303',partner:'404'}, secret='synthetic-only';
 const payload=(event='ACCOUNT_OFFBOARDED',id='101')=>({object:'whatsapp_business_account',entry:[{id,time:123,changes:[{field:'account_update',value:{event}}]}]});
 const raw=Buffer.from(JSON.stringify(payload()));
 const sign=b=>'sha256='+createHmac('sha256',secret).update(b).digest('hex');
 const call=(b,s=sign(b))=>authenticatedAccountUpdates(b,s,secret,cfg);
 const tests=[
 ['signed disconnect holds',()=>assert.equal(call(raw)[0].action,'HOLD_REVALIDATE')],
 ['signed reconnect holds',()=>assert.equal(call(Buffer.from(JSON.stringify(payload('ACCOUNT_RECONNECTED'))))[0].action,'HOLD_REVALIDATE')],
 ['other WABA ignored',()=>assert.deepEqual(call(Buffer.from(JSON.stringify(payload('ACCOUNT_OFFBOARDED','999')))),[])],
 ['changed raw bytes rejected',()=>assert.throws(()=>call(Buffer.concat([raw,Buffer.from(' ')]),sign(raw)),/SIGNATURE_INVALID/)],
 ['missing signature rejected',()=>assert.throws(()=>call(raw,null),/SIGNATURE_INVALID/)],
 ['duplicate signature header rejected',()=>assert.throws(()=>call(raw,sign(raw)+','+sign(raw)),/SIGNATURE_INVALID/)],
 ['parsed body cannot impersonate bytes',()=>assert.throws(()=>authenticatedAccountUpdates(payload(),sign(raw),secret,cfg),/SIGNATURE_INVALID/)],
 ['body authenticated flag cannot bypass signature',()=>{const b=Buffer.from(JSON.stringify({...payload(),authenticated:true}));assert.throws(()=>call(b,sign(raw)),/SIGNATURE_INVALID/);}],
 ['wrong secret rejected',()=>assert.throws(()=>authenticatedAccountUpdates(raw,sign(raw),'other',cfg),/SIGNATURE_INVALID/)],
 ['invalid UTF8 rejected even if signed',()=>assert.throws(()=>call(Buffer.from([0xc3,0x28])),/INVALID_BODY/)],
 ['malformed JSON rejected even if signed',()=>assert.throws(()=>call(Buffer.from('{')),/INVALID_BODY/)],
 ['missing independently verified config rejected',()=>assert.throws(()=>authenticatedAccountUpdates(raw,sign(raw),secret,{}),/UNVERIFIED_CONFIGURATION/)],
 ['mixed batch still identifies hold',()=>{const p=payload();p.entry[0].changes.unshift({field:'messages',value:{messages:[]}});assert.equal(call(Buffer.from(JSON.stringify(p))).length,1);}],
 ['signed unrelated event ignored',()=>assert.deepEqual(call(Buffer.from(JSON.stringify(payload('VOLUME_BASED_PRICING_TIER_UPDATE')))),[])]
 ];
 for(const [name,fn] of tests){fn();console.log('PASS '+name);}
 console.log(tests.length+'/'+tests.length+' PASS (synthetic only)');
}
