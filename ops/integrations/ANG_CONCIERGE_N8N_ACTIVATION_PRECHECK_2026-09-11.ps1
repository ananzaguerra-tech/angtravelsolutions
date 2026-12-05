param(
  [string]$N8nBaseUrl = "https://ananza.app.n8n.cloud",
  [string]$WorkflowId = "CG2Rswart3jyS8HJ"
)

$ErrorActionPreference = 'Stop'

# Candidate Concierge V5 from the 2026-09-30 backup (C432 audit).
# Social executor IDs must never be queried as Concierge candidates.
# Read-only structural precheck: no registration, activation or message send.
if ($WorkflowId -ne 'CG2Rswart3jyS8HJ') {
  Write-Output 'PRECHECK=BLOCKED_UNCONFIRMED_CONCIERGE_WORKFLOW_ID'
  exit 6
}

# Never forward the API key to an alternate origin or a redirected URL.
# Exact allowlist by design; any future instance migration needs separate approval.
if ($N8nBaseUrl -cne 'https://ananza.app.n8n.cloud') {
  Write-Output 'PRECHECK=BLOCKED_UNAPPROVED_N8N_ORIGIN'
  exit 7
}

if (-not $env:N8N_API_KEY) {
  Write-Output 'PRECHECK=BLOCKED_N8N_API_KEY_MISSING'
  exit 2
}

$headers = @{ 'X-N8N-API-KEY' = $env:N8N_API_KEY }
$wfUrl = "https://ananza.app.n8n.cloud/api/v1/workflows/$WorkflowId"

try {
  $wf = Invoke-RestMethod -Method Get -Uri $wfUrl -Headers $headers -TimeoutSec 30 -MaximumRedirection 0 -UseBasicParsing
} catch {
  Write-Output 'PRECHECK=BLOCKED_N8N_API_UNREACHABLE_OR_UNAUTHORIZED'
  exit 3
}

if (-not $wf.id -or $wf.id -ne $WorkflowId) {
  Write-Output 'PRECHECK=BLOCKED_WORKFLOW_ID_MISMATCH'
  exit 4
}

$json = $wf | ConvertTo-Json -Depth 100
$checks = [ordered]@{
  workflow_id_ok = ($wf.id -eq $WorkflowId)
  social_workflows_absent = ($json -notmatch 'n5MIoBQbV5DpWp7H|FzQQYBrgzo2wU8bm')
  concierge_name_present = ($wf.name -match 'Concierge' -and $wf.name -match 'V5')
  phone_number_id_present = ($json -match '2449778815107389')
  expected_e164_present = ($json -match '551940404293')
  meta_credential_alias_present = ($json -match 'meta_whatsapp_auth')
  verify_token_reference_present = ($json -match 'META_VERIFY_TOKEN')
  outbound_node_present = ($json -match 'Send WhatsApp Reply')
  inbound_node_present = ($json -match 'Meta WhatsApp Inbound POST')
  # Cloud Starter does not include custom variables; do not silently take the fallback route.
  no_paid_custom_variable_dependency = ($json -notmatch '\$vars\.(ANG_CONCIERGE_WORKFLOW_ID|META_GRAPH_VERSION)\b')
}

$failed = @($checks.GetEnumerator() | Where-Object { -not $_.Value })
foreach ($c in $checks.GetEnumerator()) {
  Write-Output ("CHECK_{0}={1}" -f $c.Key.ToUpper(), $c.Value)
}

Write-Output ("WORKFLOW_ACTIVE={0}" -f $wf.active)

if ($failed.Count -gt 0) {
  if (-not $checks.no_paid_custom_variable_dependency) {
    Write-Output 'BLOCKER=STARTER_CUSTOM_VARIABLE_DEPENDENCY_REVIEW'
    Write-Output 'NEXT=Verify live plan; on Starter use verified nonsecret configuration and a verified child-workflow selector, not a paid upgrade. Export before editing; retain managed credentials.'
  }
  Write-Output 'PRECHECK=FAIL_CLOSED'
  exit 5
}

Write-Output 'PRECHECK=STRUCTURAL_PASS_ONLY'
Write-Output 'NEXT=Confirm current WABA and phone ID ownership in Meta; validate GET handshake, raw-body HMAC rejection, persistent idempotency, error workflow and isolated inbound/outbound before any activation.'
