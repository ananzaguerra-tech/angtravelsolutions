#!/usr/bin/env bash
set -euo pipefail

payload="${1:-ops/wordpress/ANG_C415_PAGE108_SANITIZED_PAYLOAD.json}"

command -v jq >/dev/null || { echo "ERROR: jq is required" >&2; exit 2; }
[[ -f "$payload" ]] || { echo "ERROR: payload not found: $payload" >&2; exit 2; }

jq -e '
  .cycle == "C415" and
  .page_id == 108 and
  .baseline_revision_id == 153632 and
  .mode == "OFFLINE_STAGING_ONLY" and
  .publication_authorized == false and
  .transformation.replacement_strategy == "replace bounded section only" and
  (.transformation.start_marker | type == "string" and length > 0) and
  (.transformation.end_marker | type == "string" and length > 0) and
  (.gates | type == "array" and length == 5) and
  ([
    "DO_NOT_APPLY_TO_PRODUCTION",
    "REQUIRE_FULL_SITE_BACKUP",
    "REQUIRE_STAGING_PREVIEW",
    "REQUIRE_VISUAL_DIFF",
    "REQUIRE_OWNER_APPROVAL"
  ] - .gates | length == 0) and
  .validation.all_forbidden_zero == true and
  .validation.labels_preserved == true and
  .validation.label_count == 14 and
  (.preserved_labels | type == "array" and length == 14) and
  (.sanitized_content | type == "string" and length > 0)
' "$payload" >/dev/null

mapfile -t labels < <(jq -r '.preserved_labels[]' "$payload")
sanitized="$(jq -r '.sanitized_content' "$payload")"

unique_label_count="$(printf '%s\n' "${labels[@]}" | sort -u | wc -l | tr -d ' ')"
[[ "$unique_label_count" == "14" ]] || {
  echo "ERROR: preserved_labels must contain 14 unique labels; got $unique_label_count" >&2
  exit 1
}

for label in "${labels[@]}"; do
  label_occurrences="$(grep -Fo -- "$label" <<<"$sanitized" | wc -l | tr -d ' ')"
  [[ "$label_occurrences" == "1" ]] || {
    echo "ERROR: preserved label must occur exactly once in sanitized_content: $label (got $label_occurrences)" >&2
    exit 1
  }
done

start_marker="$(jq -r '.transformation.start_marker' "$payload")"
end_marker="$(jq -r '.transformation.end_marker' "$payload")"
start_occurrences="$(grep -Fo -- "$start_marker" <<<"$sanitized" | wc -l | tr -d ' ')"
end_occurrences="$(grep -Fo -- "$end_marker" <<<"$sanitized" | wc -l | tr -d ' ')"
[[ "$start_occurrences" == "1" && "$end_occurrences" == "1" ]] || {
  echo "ERROR: transformation markers must each occur exactly once: start=$start_occurrences end=$end_occurrences" >&2
  exit 1
}

start_line="$(grep -Fn -- "$start_marker" <<<"$sanitized" | cut -d: -f1)"
end_line="$(grep -Fn -- "$end_marker" <<<"$sanitized" | cut -d: -f1)"
[[ "$start_line" -lt "$end_line" ]] || {
  echo "ERROR: transformation markers are out of order: start_line=$start_line end_line=$end_line" >&2
  exit 1
}

forbidden=(
  'data-map-address'
  'ang-address-map'
  'google.com/maps?q='
  '<iframe'
  'Avenida Doutor José Bonifácio'
  'Rua Peru, 636'
  'Avenida Paulista'
  'Olegário Maciel'
)

for token in "${forbidden[@]}"; do
  if grep -Fqi -- "$token" <<<"$sanitized"; then
    echo "ERROR: forbidden token found in sanitized_content: $token" >&2
    exit 1
  fi
  [[ "$(jq -r --arg token "$token" '.validation.forbidden_occurrences[$token]' "$payload")" == "0" ]] || {
    echo "ERROR: non-zero validation counter for: $token" >&2
    exit 1
  }
done

actual_length="$(jq -r '.sanitized_content | length' "$payload")"
declared_length="$(jq -r '.validation.sanitized_raw_length' "$payload")"
[[ "$actual_length" == "$declared_length" ]] || {
  echo "ERROR: sanitized length mismatch: actual=$actual_length declared=$declared_length" >&2
  exit 1
}

echo "PASS page=108 revision=153632 labels=${#labels[@]} unique_labels=$unique_label_count markers=ordered gates=fail_closed forbidden=0 publication_authorized=false"
