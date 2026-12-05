'use strict';
// ANG Concierge 2832394223808758. Node >=18; read-only, no production approval.
// --selftest uses fixtures; --live requires authorized env configuration.
// Official references checked 2026-12-05:
// https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/phone-numbers
// https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users
// https://developers.facebook.com/documentation/business-messaging/whatsapp/reference/whatsapp-business-account/phone-number-management-api
// https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account/subscribed_apps
// Profile reference: https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account-to-number-current-status/whatsapp_business_profile/
// Existing-app onboarding uses in-app verification. Never register again after coexistence.
// For eligible separate voice verification only: obtain caller IDs from Meta in existing case,
// verify international reception and no incremental fees, route only authorized callers to a human,
// preserve and restore URA routing; no OTP in logs, no duplicate ticket, no deletion or migration.
// GET success is not proof of send permissions, HMAC, webhook delivery, cost zero, or E2E.
// https://developers.facebook.com/docs/graph-api/reference/debug_token/ — official token metadata.
// Inspect the exact credential locally using authorized official debugger; verify app_id, validity,
// expiry/data expiry, management and messaging scopes, and granular target IDs where applicable.
// Do not paste tokens, secrets or debugger payloads into tickets, git, or chat.
async function inspectMeta(cfg,transport){
 const r={case:"2832394223808758",checks:{},decision:"HOLD",productionReady:false,preflightComplete:false,assetPreflightComplete:false,credentialEvidence:{tokenAppBinding:"UNVERIFIED",tokenValidity:"UNVERIFIED",messagingScope:"UNVERIFIED",managementScope:"UNVERIFIED",targetScope:"UNVERIFIED"}};
 const {version,waba,phone,app,expectedNumber,token}=cfg;
 if(!/^v\d+\.\d+$/.test(version||"")||![waba,phone,app].every(x=>typeof x==="string"&&/^\d+$/.test(x))||!/^\+[1-9]\d{7,14}$/.test(expectedNumber||"")||!token?.trim()){r.reason="MISSING_AUTHORIZED_CONFIG";return r}
 async function read(label,route,params={}){
  const url="https://graph.facebook.com/"+version+"/"+route+"?"+Object.entries(params).map(([k,v])=>encodeURIComponent(k)+"="+encodeURIComponent(v)).join("&");
  try{
   const res=await transport(url,{method:"GET",redirect:"error",headers:{Authorization:"Bearer "+token,Accept:"application/json"}});
   const d=await res.json();
   if(!res.ok||d.error){r.checks[label]={ok:false,http:res.status,code:Number.isInteger(d.error?.code)?d.error.code:null};return null}
   r.checks[label]={ok:true,http:res.status};return d;
  }catch{r.checks[label]={ok:false,error:"TRANSPORT_OR_RESPONSE"};return null}
 }
 async function member(label,route,pick,id,params){
  let after;const seen=new Set();
  for(let i=0;i<20;i++){
   const d=await read(label,route,{...params,...(after?{after}:{})});
   if(!Array.isArray(d?.data))return null;
   if(d.data.some(x=>pick(x)===id))return true;
   if(!d.paging?.next)return false;
   after=d.paging?.cursors?.after;
   if(typeof after!=="string"||!after||seen.has(after))return null;
   seen.add(after);
  }return null;
 }
 const w=await read("waba",waba,{fields:"id,business_verification_status"});
 const p=await read("phone",phone,{fields:"id,display_phone_number,status,code_verification_status"});
 const c=await read("coexistence",phone,{fields:"is_on_biz_app,platform_type"});
 const membership=await member("phone_membership",waba+"/phone_numbers",x=>x?.id,phone,{fields:"id",limit:"100"});
 const subscribed=await member("app_subscription",waba+"/subscribed_apps",x=>x?.whatsapp_business_api_data?.id||x?.id,app,{});
 r.identity={wabaMatch:w?.id===waba,phoneMatch:p?.id===phone,numberMatch:typeof p?.display_phone_number==="string"&&p.display_phone_number.replace(/\D/g,"")===expectedNumber.slice(1),membership,subscribed};
 r.state={connected:p?.status==="CONNECTED",codeVerified:p?.code_verification_status==="VERIFIED",businessVerified:w?.business_verification_status==="verified",coexistence:c?.id===phone&&c?.is_on_biz_app===true&&c?.platform_type==="CLOUD_API"};
 // Separate asset identity from application subscription, which can be pending during onboarding.
 const assetIdentity=[r.identity.wabaMatch,r.identity.phoneMatch,r.identity.numberMatch,membership].every(x=>x===true);
 if(!assetIdentity||!r.checks.coexistence.ok||c?.id!==phone){r.reason="ASSET_IDENTITY_OR_COEXISTENCE_NOT_PROVEN";return r}
 // Profile read is optional evidence, never write. Do not retain raw profile values.
 const profile=await read("business_profile",phone+"/whatsapp_business_profile",{fields:"messaging_product,vertical,websites,about,description"});
 const row=Array.isArray(profile?.data)&&profile.data.length===1?profile.data[0]:null;
 r.profile={readable:row?.messaging_product==="whatsapp",travelCategory:row?.vertical==="TRAVEL",websitePresent:Array.isArray(row?.websites)&&row.websites.some(x=>typeof x==="string"&&(x.startsWith("https://")||x.startsWith("http://"))),aboutPresent:typeof row?.about==="string"&&!!row.about.trim(),descriptionPresent:typeof row?.description==="string"&&!!row.description.trim()};
 // A successful GET and separate app membership do not bind the token to that app.
 // Require official Access Token Debugger evidence for the same credential before operational approval.
 // This script deliberately never transmits an additional token via a URL or records debugger output.
 r.assetPreflightComplete=r.state.connected&&r.state.codeVerified&&subscribed===true&&r.profile.readable===true;
 r.webhookSubscription=subscribed===true?"SUBSCRIBED_NOT_DELIVERY_PROOF":subscribed===false?"NOT_SUBSCRIBED":"UNKNOWN";

 if(r.state.coexistence){r.decision="COEXISTENCE_CONFIRMED_DO_NOT_REGISTER";r.reason=r.assetPreflightComplete?"ASSET_CHECKS_COMPLETE_TOKEN_BINDING_UNVERIFIED":"COEXISTENCE_PRESENT_PREFLIGHT_INCOMPLETE";return r}
 if(c.is_on_biz_app===true){r.decision="PRESERVE_APP_USE_ELIGIBLE_EMBEDDED_SIGNUP_ONLY";return r}
 if(r.state.codeVerified){r.decision="NO_NEW_OTP";return r}
 r.reason="UNKNOWN_ELIGIBILITY_USE_OFFICIAL_SUPPORT";return r;
}
async function selftest(){
 const cfg={version:"v27.0",waba:"101",phone:"202",app:"303",expectedNumber:"+5511999990000",token:"synthetic-token"};
 let n=0;function check(x,label){if(!x)throw Error(label);n++}
 function mock(over={}){
  const calls=[];
  return {calls,fn:async(url,opt)=>{
   calls.push({url,opt});
   if(opt.method!=="GET"||opt.redirect!=="error"||!url.startsWith("https://graph.facebook.com/")||url.includes(cfg.token))throw Error("unsafe");
   const d=url.includes("/whatsapp_business_profile?")?(over.profile??{data:[{messaging_product:"whatsapp",vertical:"TRAVEL",websites:["https://example.invalid"],about:"fixture",description:"fixture"}]}):url.includes("/phone_numbers?")?(over.members??{data:[{id:"202"}]}):url.includes("/subscribed_apps?")?(over.apps??{data:[{whatsapp_business_api_data:{id:"303"}}]}):url.includes("is_on_biz_app")?(over.coexist??{id:"202",is_on_biz_app:true,platform_type:"CLOUD_API"}):url.includes("/202?")?(over.phone??{id:"202",display_phone_number:"+55 11 99999-0000",status:"CONNECTED",code_verification_status:"VERIFIED"}):{id:"101",business_verification_status:"verified"};
   return {ok:!d.error,status:d.error?403:200,json:async()=>d};
  }};
 }
 let m=mock(),r=await inspectMeta(cfg,m.fn);
 check(r.decision==="COEXISTENCE_CONFIRMED_DO_NOT_REGISTER","coexistence");
 check(r.productionReady===false,"no production approval");
 check(m.calls.length===6&&m.calls.every(c=>c.opt.method==="GET"&&!c.url.includes(cfg.token)),"GET only");
 check(!JSON.stringify(r).includes(cfg.token)&&!JSON.stringify(r).includes(cfg.expectedNumber),"redaction");
 m=mock();r=await inspectMeta({...cfg,token:""},m.fn);check(m.calls.length===0&&r.decision==="HOLD","missing credentials");
 m=mock({phone:{id:"202",display_phone_number:"+5511000000000"}});r=await inspectMeta(cfg,m.fn);check(r.decision==="HOLD","wrong phone");
 m=mock({members:{data:[]}});r=await inspectMeta(cfg,m.fn);check(r.identity.membership===false&&r.decision==="HOLD","wrong membership");
 m=mock({apps:{data:[]}});r=await inspectMeta(cfg,m.fn);check(r.identity.subscribed===false&&r.decision==="COEXISTENCE_CONFIRMED_DO_NOT_REGISTER"&&!r.preflightComplete,"missing app");
 m=mock({coexist:{error:{code:200,message:cfg.token}}});r=await inspectMeta(cfg,m.fn);check(r.checks.coexistence.code===200&&!JSON.stringify(r).includes(cfg.token)&&r.decision==="HOLD","permission and redaction");
 m=mock({coexist:{id:"202",is_on_biz_app:true,platform_type:"OTHER"}});r=await inspectMeta(cfg,m.fn);check(r.decision==="PRESERVE_APP_USE_ELIGIBLE_EMBEDDED_SIGNUP_ONLY","preserve app");
 m=mock({coexist:{id:"202",is_on_biz_app:false,platform_type:"CLOUD_API"}});r=await inspectMeta(cfg,m.fn);check(r.decision==="NO_NEW_OTP","no redundant OTP");
 m=mock({members:{data:[],paging:{next:"https://untrusted.invalid",cursors:{after:"x"}}}});r=await inspectMeta(cfg,m.fn);check(r.identity.membership===null&&m.calls.every(c=>c.url.startsWith("https://graph.facebook.com/")),"pagination bounded");
 m=mock({profile:{error:{code:200,message:cfg.token}}});r=await inspectMeta(cfg,m.fn);check(!r.profile.readable&&!r.preflightComplete&&r.decision==="COEXISTENCE_CONFIRMED_DO_NOT_REGISTER","profile permissions independent");
 m=mock({phone:{id:"202",display_phone_number:"+5511999990000",status:"DISCONNECTED",code_verification_status:"VERIFIED"}});r=await inspectMeta(cfg,m.fn);check(!r.preflightComplete&&r.decision==="COEXISTENCE_CONFIRMED_DO_NOT_REGISTER","disconnected not ready");
 m=mock({profile:{data:[]}});r=await inspectMeta(cfg,m.fn);check(!r.profile.readable&&!r.preflightComplete,"empty profile");
 m=mock();r=await inspectMeta(cfg,m.fn);check(r.assetPreflightComplete&&r.profile.travelCategory&&r.profile.websitePresent&&!JSON.stringify(r).includes("example.invalid")&&!JSON.stringify(r).includes("fixture"),"profile redaction and preflight");
 m=mock({apps:{error:{code:200}}});r=await inspectMeta(cfg,m.fn);check(r.webhookSubscription==="UNKNOWN"&&r.state.coexistence&&!r.preflightComplete,"unknown subscription not negative coexistence");
 check(r.credentialEvidence.tokenAppBinding==="UNVERIFIED"&&!r.preflightComplete&&!r.productionReady,"GET never proves token binding");
 m=mock();r=await inspectMeta(cfg,m.fn);check(r.assetPreflightComplete&&!r.preflightComplete&&r.reason==="ASSET_CHECKS_COMPLETE_TOKEN_BINDING_UNVERIFIED","asset pass is not operational pass");
 return n;
}
async function main(){
 if(process.argv.includes('--selftest')){console.log((await selftest())+' synthetic PASS');return}
 if(!process.argv.includes('--live')){console.log('HOLD: explicit --live required');process.exitCode=2;return}
 const e=process.env;
 const r=await inspectMeta({version:e.ANG_META_GRAPH_VERSION,waba:e.ANG_META_WABA_ID,phone:e.ANG_META_PHONE_ID,app:e.ANG_META_APP_ID,expectedNumber:e.ANG_META_EXPECTED_E164,token:e.ANG_META_TOKEN},(url,opts)=>fetch(url,{...opts,signal:AbortSignal.timeout(15000)}));
 console.log(JSON.stringify(r,null,2));process.exitCode=2; // live inspection is partial until credential binding is independently proven
}
if(require.main===module)main().catch(()=>{console.error('HOLD: diagnostic failed');process.exitCode=2});
module.exports={inspectMeta,selftest};
