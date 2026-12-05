'use strict';
// ANG Concierge case 2832394223808758. Offline decision helper, no API calls.
// https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.whatsapptrigger/
// https://github.com/n8n-io/n8n/blob/master/packages/nodes-base/nodes/WhatsApp/WhatsAppTrigger.node.ts
// Independently verify each input from authorized configuration. known:true,url:null means confirmed no override; unknown is not absent.
// Conservative plain HTTPS callback path shape only; URLs with queries or other shapes require manual review. Exact string comparison; not a URL security validator or network target.
// Never use the native trigger to test the production app: registration/unpublication can change its webhook. Bodyless POST subscribed_apps may remove an existing override.
// Upstream native trigger uses onReceived response mode and flattens entry.changes, dropping entry.id; confirm deployed version before considering replacement.
function valid(x){return typeof x==='string'&&/^https:\/\/[a-zA-Z0-9.-]+(?::[0-9]{1,5})?\/[a-zA-Z0-9._~!$&'()*+,;=:@%/-]+$/.test(x)&&!x.includes('/../')&&!x.includes('/./')}
function inspectRoute(e){
 const hold=reason=>({decision:'HOLD',reason,productionReady:false});
 if(!e||!valid(e.expected))return hold('EXPECTED_CALLBACK_UNKNOWN');
 if(e.assetIdentity!==true)return hold('ASSET_IDENTITY_UNPROVEN');
 if(e.subscribed!==true)return hold(e.subscribed===false?'APP_NOT_SUBSCRIBED':'SUBSCRIPTION_UNKNOWN');
 for(const name of ['phone','waba','app']){
  const record=e[name];
  if(record?.known!==true)return hold(name.toUpperCase()+'_ROUTE_UNKNOWN');
  if(record.url===null&&name!=='app')continue;
  if(!valid(record.url))return hold(name.toUpperCase()+'_ROUTE_INVALID');
  if(record.url!==e.expected)return hold(name.toUpperCase()+'_CALLBACK_MISMATCH');
  if(e.appActive!==true||e.messagesField!==true)return hold('APP_WEBHOOK_NOT_PROVEN');
  return {decision:'ROUTE_MATCH_ONLY',source:name,productionReady:false,reason:'HMAC_DURABLE_ACK_AND_REAL_DELIVERY_REQUIRED'};
 }
 return hold('NO_ROUTE');
}
function selftest(){
 const u='https://example.invalid/webhook/synthetic',other='https://else.invalid/webhook/other';
 const x={expected:u,assetIdentity:true,subscribed:true,phone:{known:true,url:null},waba:{known:true,url:null},app:{known:true,url:u},appActive:true,messagesField:true};
 const tests=[
 [x,'ROUTE_MATCH_ONLY','app'],
 [{...x,waba:{known:true,url:u}},'ROUTE_MATCH_ONLY','waba'],
 [{...x,phone:{known:true,url:u},waba:{known:true,url:other}},'ROUTE_MATCH_ONLY','phone'],
 [{...x,phone:{known:true,url:other}},'PHONE_CALLBACK_MISMATCH'],
 [{...x,waba:{known:true,url:other}},'WABA_CALLBACK_MISMATCH'],
 [{...x,phone:{known:false}},'PHONE_ROUTE_UNKNOWN'],
 [{...x,waba:{known:true}},'WABA_ROUTE_INVALID'],
 [{...x,app:{known:true,url:u+'/'}},'APP_CALLBACK_MISMATCH'],
 [{...x,subscribed:false},'APP_NOT_SUBSCRIBED'],
 [{...x,subscribed:null},'SUBSCRIPTION_UNKNOWN'],
 [{...x,appActive:false},'APP_WEBHOOK_NOT_PROVEN'],
 [{...x,messagesField:false},'APP_WEBHOOK_NOT_PROVEN'],
 [{...x,assetIdentity:false},'ASSET_IDENTITY_UNPROVEN'],
 [{...x,expected:'http://example.invalid/webhook/a'},'EXPECTED_CALLBACK_UNKNOWN'],
 [{...x,phone:{known:true,url:'https://name:secret@example.invalid/webhook/a'}},'PHONE_ROUTE_INVALID'],
 [{...x,expected:u+'?secret=x'},'EXPECTED_CALLBACK_UNKNOWN']
 ];
 for(const [input,out,source] of tests){const r=inspectRoute(input);if((r.decision==='ROUTE_MATCH_ONLY'?r.decision:r.reason)!==out||(source&&r.source!==source)||r.productionReady!==false||JSON.stringify(r).includes('https://'))throw Error('FAIL '+out+' '+JSON.stringify(r))}
 return tests.length;
}
module.exports={inspectRoute,selftest};if(require.main===module)console.log(selftest()+' synthetic PASS');
