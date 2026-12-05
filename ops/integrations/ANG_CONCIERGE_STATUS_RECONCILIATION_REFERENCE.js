// ANG Concierge, case 2832394223808758, 2026-12-04. Offline reference only.
// Adapter MUST validate HMAC on original bytes before classification; trusted flag
// is internal, never sourced from webhook payload. Use canonical configured IDs.
// Only individual outbound receipts; history, SMB echoes, state sync are separate,
// never inbound triggers. Unknown/malformed receipts need separate durable quarantine.
// Persist a unique random opaque callback token (no PII) per dispatch atomically
// BEFORE POST, send as biz_opaque_callback_data; do not re-send on ambiguity.
// Match exactly one row by scoped callback or known outbound wamid, verify both
// if supplied. Enforce uniqueness and transaction/CAS on row version, including
// racing HTTP success/timeout. Record receipt before ACK and dedupe durably;
// this pure function alone does none of that. Never use receipt to grant cost-zero.
// billable alert requires durable stop gate and review; missing flag isn't free.
// State sent retains existing ledger meaning (provider accepted/observed), delivery
// separate, failed never auto-retries. Quarantine contradictory or unmatched receipts.
// BSUID and phone are distinct identifiers; do not guess equivalence.
// No database migration, credential, HTTP request or workflow activation here.
// https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/reference/messages/status/
// https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users
function classify(envelope, trusted, target) {
 if(trusted !== true || envelope?.object !== "whatsapp_business_account") return [];
 const result=[];
 for(const e of Array.isArray(envelope.entry)?envelope.entry:[]) {
  if(e.id!==target.waba) continue;
  for(const c of Array.isArray(e.changes)?e.changes:[]) {
   const v=c.value;
   if(c.field!=="messages" || v?.messaging_product!=="whatsapp" || v?.metadata?.phone_number_id!==target.phone) continue;
   for(const s of Array.isArray(v.statuses)?v.statuses:[]) {
    if(!s || !["sent","delivered","read","failed"].includes(s.status) || typeof s.id!=="string" || !s.id.startsWith("wamid.") || typeof s.timestamp!=="string" || !/^\d{1,12}$/.test(s.timestamp) || s.recipient_type==="group") continue;
    result.push({waba:e.id,phone:target.phone,wamid:s.id,status:s.status,at:Number(s.timestamp),callback:s.biz_opaque_callback_data??null,recipient:s.recipient_id??null,user:s.recipient_user_id??null,billable:s.pricing?.billable===true});
   }
  }
 }
 return result;
}
function reconcile(row, event) {
 const hold=(reason)=>({decision:reason,row,retry:false,billingAlert:event.billable===true});
 if(row.waba!==event.waba||row.phone!==event.phone) return hold("HOLD_TENANT");
 if(!["dispatching","uncertain","sent"].includes(row.state)) return hold("HOLD_NOT_DISPATCHED");
 if(event.recipient!==null && row.recipient!==null && event.recipient!==row.recipient) return hold("HOLD_RECIPIENT");
 if(event.user!==null && row.user!==null && event.user!==row.user) return hold("HOLD_RECIPIENT");
 if(event.callback!==null && event.callback!==row.callback) return hold("HOLD_CALLBACK");
 if(row.outboundWamid && row.outboundWamid!==event.wamid) return hold("HOLD_WAMID_CONFLICT");
 if(!row.outboundWamid && (!row.callback || event.callback!==row.callback)) return hold("HOLD_NO_CORRELATION");
 if(!row.outboundWamid && !((row.recipient!==null && event.recipient===row.recipient)||(row.user!==null && event.user===row.user))) return hold("HOLD_NO_IDENTITY");
 if(!Number.isSafeInteger(event.at)||event.at<row.claimAt) return hold("HOLD_TIMESTAMP");
 const rank={sent:1,delivered:2,read:3};
 const old=row.delivery??null;
 let next=old;
 if(event.status==="failed") {
  if(old==="delivered"||old==="read") return hold("HOLD_CONTRADICTORY_FAILURE");
  next="failed";
 } else if(old==="failed") {
  if(event.status==="sent") return hold("IGNORE_LATE_SENT");
  return hold("HOLD_CONTRADICTORY_SUCCESS");
 } else if((rank[event.status]??0)>(rank[old]??0)) next=event.status;
 if(next===old && row.state==="sent" && row.outboundWamid===event.wamid) return hold("NO_CHANGE");
 return {decision:"RECONCILE",row:{...row,state:"sent",outboundWamid:event.wamid,delivery:next},retry:false,billingAlert:event.billable===true};
}
function runTests(){
 const t={waba:"w",phone:"p"},s={id:"wamid.synthetic",status:"read",timestamp:"110",recipient_id:"A",biz_opaque_callback_data:"random-opaque"};
 const c={field:"messages",value:{messaging_product:"whatsapp",metadata:{phone_number_id:"p"},statuses:[s]}};
 const env={object:"whatsapp_business_account",entry:[{id:"w",changes:[c]}]};
 const ev=classify(env,true,t)[0];
 const row={...t,state:"uncertain",callback:"random-opaque",recipient:"A",user:null,outboundWamid:null,delivery:null,claimAt:100};
 let n=0; const check=(name,pass)=>{if(!pass)throw Error(name);n++};
 check("status extraction",ev.status==="read");
 check("reject unverified",classify(env,false,t).length===0);
 check("wrong tenant",classify(env,true,{...t,waba:"other"}).length===0);
 check("wrong phone",classify(env,true,{...t,phone:"other"}).length===0);
 check("history and echo excluded",classify({...env,entry:[{id:"w",changes:[{...c,field:"history"},{...c,field:"smb_message_echoes"},{...c,field:"smb_app_state_sync"}]}]},true,t).length===0);
 check("group excluded",classify({...env,entry:[{id:"w",changes:[{...c,value:{...c.value,statuses:[{...s,recipient_type:"group"}]}}]}]},true,t).length===0);
 const resolved=reconcile(row,ev);
 check("uncertain resolves by callback and identity",resolved.decision==="RECONCILE"&&resolved.row.delivery==="read"&&!resolved.retry);
 check("read implies delivery; late sent ignored",reconcile(resolved.row,{...ev,status:"sent"}).decision==="NO_CHANGE");
 check("duplicate read",reconcile(resolved.row,ev).decision==="NO_CHANGE");
 check("wrong callback",reconcile(row,{...ev,callback:"other"}).decision==="HOLD_CALLBACK");
 check("no callback before wamid known",reconcile(row,{...ev,callback:null}).decision==="HOLD_NO_CORRELATION");
 check("wrong recipient",reconcile(row,{...ev,recipient:"B"}).decision==="HOLD_RECIPIENT");
 check("no identity before wamid known",reconcile(row,{...ev,recipient:null}).decision==="HOLD_NO_IDENTITY");
 check("known wamid conflict",reconcile(resolved.row,{...ev,wamid:"wamid.other"}).decision==="HOLD_WAMID_CONFLICT");
 check("failure after read quarantined",reconcile(resolved.row,{...ev,status:"failed"}).decision==="HOLD_CONTRADICTORY_FAILURE");
 const failed=reconcile(row,{...ev,status:"failed"});
 check("failure never triggers retry",failed.row.delivery==="failed"&&!failed.retry);
 check("late success after failure quarantined",reconcile(failed.row,ev).decision==="HOLD_CONTRADICTORY_SUCCESS");
 check("stale status",reconcile(row,{...ev,at:99}).decision==="HOLD_TIMESTAMP");
 check("billable alert even duplicate",reconcile(resolved.row,{...ev,billable:true}).billingAlert===true);
 check("not dispatched",reconcile({...row,state:"ready"},ev).decision==="HOLD_NOT_DISPATCHED");
 check("known wamid can match without callback",reconcile(resolved.row,{...ev,callback:null}).decision==="NO_CHANGE");
 const u={...row,recipient:null,user:"US.synthetic"};
 check("BSUID only",reconcile(u,{...ev,recipient:null,user:"US.synthetic"}).decision==="RECONCILE");
 return n;
}
if(typeof module!=="undefined") module.exports={classify,reconcile,runTests};
if(typeof require!=="undefined"&&require.main===module) console.log(runTests()+" PASS synthetic only");
