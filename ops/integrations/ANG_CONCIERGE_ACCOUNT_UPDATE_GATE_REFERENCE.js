// ANG Concierge — offline account_update safety reference, case 2832394223808758.
// Official schema: https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/reference/account_update
// No network or production mutation. authenticated MUST come from internal raw-byte HMAC
// verification, never a JSON field or external caller. Config must be independently verified.
// Persist receipt, quarantine and gate revision in one transaction before ACK. Serialize
// dispatch claim with gate row; recheck before external POST. Already in-flight calls cannot
// be recalled; reconcile them, never reset uncertain sends. Do not delete or flush queue.
// Receipt deduplication, PostgreSQL locking, manual release with fresh evidence,
// and integration with actual n8n workflow are NOT implemented here. No automatic release.
// Calling-only restrictions conservatively trigger review of all automated sends.
// Run: node <file> (synthetic tests only).
"use strict";
function classifyAccountUpdates(payload, authenticated, cfg) {
  if (authenticated !== true) throw new Error("UNAUTHENTICATED");
  const id = v => typeof v === "string" && /^[0-9]+$/.test(v);
  if (!cfg || ![cfg.waba,cfg.owner,cfg.app,cfg.partner].every(id)) throw new Error("UNVERIFIED_CONFIGURATION");
  if (payload?.object !== "whatsapp_business_account" || !Array.isArray(payload.entry)) throw new Error("INVALID_ENVELOPE");
  const direct = new Set(["ACCOUNT_OFFBOARDED","ACCOUNT_RECONNECTED","ACCOUNT_DELETED","ACCOUNT_RESTRICTION","ACCOUNT_VIOLATION","DISABLED_UPDATE"]);
  const partner = new Set(["PARTNER_REMOVED","PARTNER_ADDED","PARTNER_APP_UNINSTALLED","PARTNER_APP_INSTALLED"]);
  const results=[];
  for (const entry of payload.entry) {
    if (!Array.isArray(entry?.changes)) throw new Error("INVALID_CHANGES");
    for (const change of entry.changes) {
      if (change?.field !== "account_update") continue;
      const v=change.value, event=v?.event, isPartner=partner.has(event);
      if (!direct.has(event) && !isPartner) continue;
      let scope="MATCH";
      if (isPartner) {
        const w=v.waba_info;
        if (id(w?.waba_id) && w.waba_id!==cfg.waba) continue;
        if (!id(w?.waba_id)) {
          if (entry.id!==cfg.partner && entry.id!==cfg.waba) continue;
          scope="AMBIGUOUS";
        }
        if (w?.owner_business_id!==cfg.owner || entry.id!==cfg.partner) scope="AMBIGUOUS";
        if (event==="PARTNER_APP_UNINSTALLED" || event==="PARTNER_APP_INSTALLED") {
          if (id(w?.partner_app_id) && w.partner_app_id!==cfg.app && scope==="MATCH") continue;
          if (w?.partner_app_id!==cfg.app) scope="AMBIGUOUS";
        }
      } else if (entry.id!==cfg.waba) continue;
      const time=Number.isSafeInteger(entry.time)&&entry.time>0?entry.time:null;
      if (time===null) scope="AMBIGUOUS";
      results.push({waba:cfg.waba,event,time,scope,action:"HOLD_REVALIDATE"});
    }
  }
  return results;
}
function dispatchGate(snapshot, nowSec, maxEvidenceAgeSec) {
  // Trusted persisted state and server clock only; never take these from a webhook.
  // Operator must configure a finite evidence lifetime; no implicit default.
  // evidenceDeadlineSec is the earliest applicable verified credential/data-access
  // or operational evidence deadline (not a raw Meta expires_at=0).
  const positive = n => Number.isSafeInteger(n) && n > 0;
  if (![nowSec,maxEvidenceAgeSec,snapshot?.verifiedAtSec,snapshot?.evidenceDeadlineSec].every(positive)) return "HOLD";
  if (snapshot.verifiedAtSec>nowSec || nowSec-snapshot.verifiedAtSec>=maxEvidenceAgeSec ||
      nowSec>=snapshot.evidenceDeadlineSec) return "HOLD";
  return snapshot?.hold === false && snapshot?.revalidated === true &&
    Number.isSafeInteger(snapshot?.revision) && snapshot.revision>=1 &&
    snapshot.revision===snapshot.approvedRevision ? "ALLOW_CLAIM" : "HOLD";
}
function applyAccountEvents(snapshot, events) {
  // A pure reducer; use a durable serialized transaction and authenticated receipt ledger.
  if (!Number.isSafeInteger(snapshot?.revision) || snapshot.revision<0 || snapshot.revision>=Number.MAX_SAFE_INTEGER) throw new Error("INVALID_REVISION");
  if (!Array.isArray(events)) throw new Error("INVALID_EVENTS");
  if (!events.length) return {...snapshot};
  // Caller deduplicates exact receipts durably; even a late disconnect blocks.
  // Reconnection, reinstatement and partner additions are NOT release authority.
  return {...snapshot,hold:true,revalidated:false,revision:snapshot.revision+1};
}
function selftest(){
 const cfg={waba:"101",owner:"202",app:"303",partner:"404"};
 const wrap=(event,entryId="101",extra={},time=123)=>({object:"whatsapp_business_account",entry:[{id:entryId,time,changes:[{field:"account_update",value:{event,...extra}}]}]});
 const w={waba_info:{waba_id:"101",owner_business_id:"202",partner_app_id:"303"}};
 const classify=(...args)=>classifyAccountUpdates(wrap(...args),true,cfg);
 const ok={hold:false,revalidated:true,revision:4,approvedRevision:4,verifiedAtSec:100,evidenceDeadlineSec:200};
 const gate=s=>dispatchGate(s,120,60);
 const checks=[];
 const check=(n,b)=>{if(!b)throw new Error(n);checks.push(n)};
 const throws=f=>{try{f();return false}catch{return true}};
 check("reject untrusted signature",throws(()=>classifyAccountUpdates(wrap("ACCOUNT_OFFBOARDED"),false,cfg)));
 check("reject missing config",throws(()=>classifyAccountUpdates(wrap("ACCOUNT_OFFBOARDED"),true,{})));
 check("offboard holds",classify("ACCOUNT_OFFBOARDED")[0].action==="HOLD_REVALIDATE");
 check("reconnect holds",classify("ACCOUNT_RECONNECTED")[0].action==="HOLD_REVALIDATE");
 check("unrelated direct ignored",classify("ACCOUNT_OFFBOARDED","999").length===0);
 check("partner owner and target identified",classify("PARTNER_REMOVED","404",w)[0].scope==="MATCH");
 check("partner unrelated ignored",classify("PARTNER_REMOVED","404",{waba_info:{waba_id:"999",owner_business_id:"202"}}).length===0);
 check("partner owner mismatch quarantine",classify("PARTNER_REMOVED","404",{waba_info:{waba_id:"101",owner_business_id:"999"}})[0].scope==="AMBIGUOUS");
 check("missing partner identity quarantine",classify("PARTNER_REMOVED","404")[0].scope==="AMBIGUOUS");
 check("unrelated app ignored",classify("PARTNER_APP_UNINSTALLED","404",{waba_info:{...w.waba_info,partner_app_id:"999"}}).length===0);
 check("target app revoked",classify("PARTNER_APP_UNINSTALLED","404",w)[0].scope==="MATCH");
 check("invalid timestamp quarantine",classify("ACCOUNT_OFFBOARDED","101",{},null)[0].scope==="AMBIGUOUS");
 check("pricing event not disconnect",classify("VOLUME_BASED_PRICING_TIER_UPDATE").length===0);
 check("unknown gate blocked",gate(null)==="HOLD");
 check("approved revision claim",gate(ok)==="ALLOW_CLAIM");
 const stopped=applyAccountEvents(ok,classify("ACCOUNT_OFFBOARDED"));
 check("disconnect invalidates prior approval",gate(stopped)==="HOLD"&&stopped.revision===5);
 check("reconnect cannot release",gate(applyAccountEvents(stopped,classify("ACCOUNT_RECONNECTED")))==="HOLD");
 check("late event cannot release",gate(applyAccountEvents(ok,classify("ACCOUNT_OFFBOARDED","101",{},1)))==="HOLD");
 check("unrelated event preserves state",gate(applyAccountEvents(ok,[]))==="ALLOW_CLAIM");
 check("stale approval rejected",gate({...ok,revision:5})==="HOLD");
 check("batch holds despite reconnection",applyAccountEvents(ok,[...classify("ACCOUNT_OFFBOARDED"),...classify("ACCOUNT_RECONNECTED")]).hold===true);
 check("legacy snapshot without timestamps denied",gate({hold:false,revalidated:true,revision:4,approvedRevision:4})==="HOLD");
 check("missing clock denied",dispatchGate(ok,undefined,60)==="HOLD");
 check("missing freshness policy denied",dispatchGate(ok,120,undefined)==="HOLD");
 check("zero freshness policy denied",dispatchGate(ok,120,0)==="HOLD");
 check("future evidence denied",gate({...ok,verifiedAtSec:121})==="HOLD");
 check("evidence age at boundary denied",dispatchGate(ok,160,60)==="HOLD");
 check("deadline at boundary denied",dispatchGate(ok,200,1000)==="HOLD");
 check("expired credential deadline denies recent evidence",gate({...ok,evidenceDeadlineSec:119})==="HOLD");
 check("fresh evidence before both boundaries allowed",dispatchGate(ok,159,60)==="ALLOW_CLAIM");
 check("invalid fractional evidence timestamp denied",gate({...ok,verifiedAtSec:100.5})==="HOLD");
 return checks;
}
if (typeof module !== "undefined") {
 module.exports={classifyAccountUpdates,dispatchGate,applyAccountEvents,selftest};
 if (require.main===module) console.log(selftest().length+"/31 PASS (synthetic only)");
}
