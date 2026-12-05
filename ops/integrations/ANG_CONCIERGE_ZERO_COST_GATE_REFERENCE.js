// ANG Concierge: offline fail-closed outbound policy candidate, 2026-12-04.
// Case 2832394223808758. This is NOT an n8n integration or provider billing guarantee.
// Meta changed service pricing on 2026-10-01: 1,000 delivered service messages per
// phone per month, then charges; app manual 1:1 messages remain free. A local
// counter alone cannot guarantee a zero bill across all accounts/senders.
// Until a provider-enforced zero-cost constraint and processing costs are
// independently verified, adapter MUST pass false/unknown and HOLD.
// No template fallback, no automatic retries, no billing method changes.
// A provider-enforced hard-zero-cost facility has NOT been confirmed for ANG.
// Synthetic positive test is conditional, not proof such a facility exists.
// Timestamps are integer UNIX seconds from authenticated live inbound and server clock;
// historical sync, app echoes and status receipts must never open a service window.
// Conservative 120s margin is an engineering choice; recheck immediately before POST.
// Actual ledger claim must be atomic and persistent, never an input from customers/AI.
// https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/
// https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users
function outboundGate(x) {
  // The calling adapter must obtain evidence from trusted, authorized sources,
  // never from customer payloads or model-generated fields.
  if (x.hmacVerified !== true || x.liveInbound !== true || x.tenantVerified !== true) return "HOLD_INBOUND";
  if (x.kind !== "text" || x.automationType !== "service" || x.isGroup !== false) return "HOLD_CATEGORY";
  if (![x.inboundAt,x.now].every(Number.isSafeInteger) || x.inboundAt < 0 || x.now < x.inboundAt || x.now-x.inboundAt >= 86400-120) return "HOLD_WINDOW";
  if (x.costControl !== "provider_verified_hard_zero_cost" || x.costEvidenceCurrent !== true || x.allSendersCovered !== true) return "HOLD_COST";
  if (x.processingCostVerifiedZero !== true) return "HOLD_PROCESSING_COST";
  if (x.dispatchClaim !== true) return "HOLD_CLAIM";
  return "ALLOW_CANDIDATE";
}
function runTests() {
 const b={hmacVerified:true,liveInbound:true,tenantVerified:true,kind:"text",automationType:"service",isGroup:false,inboundAt:100000,now:100100,costControl:"provider_verified_hard_zero_cost",costEvidenceCurrent:true,allSendersCovered:true,processingCostVerifiedZero:true,dispatchClaim:true};
 const tests=[
 ["eligible synthetic",{ },"ALLOW_CANDIDATE"],["history replay",{liveInbound:false},"HOLD_INBOUND"],["wrong tenant",{tenantVerified:false},"HOLD_INBOUND"],["unverified HMAC",{hmacVerified:false},"HOLD_INBOUND"],["template",{kind:"template"},"HOLD_CATEGORY"],["group",{isGroup:true},"HOLD_CATEGORY"],["expired window",{now:186400},"HOLD_WINDOW"],["near expiry",{now:186281},"HOLD_WINDOW"],["future timestamp",{now:99999},"HOLD_WINDOW"],["missing date",{inboundAt:undefined},"HOLD_WINDOW"],["local count only",{costControl:"local_counter"},"HOLD_COST"],["other sender unknown",{allSendersCovered:false},"HOLD_COST"],["stale cost evidence",{costEvidenceCurrent:false},"HOLD_COST"],["unknown AI cost",{processingCostVerifiedZero:undefined},"HOLD_PROCESSING_COST"],["missing atomic claim",{dispatchClaim:false},"HOLD_CLAIM"]];
 for(const [name,patch,expected] of tests){const got=outboundGate({...b,...patch});if(got!==expected)throw Error(name+": "+got);}
 return tests.length;
}
if (typeof module !== "undefined") module.exports={outboundGate,runTests};
if (typeof require !== "undefined" && require.main===module) console.log(runTests()+"/15 PASS synthetic only");
