# ANG C430 — Integrações, Console, Concierge, Meta e Google Business

**checked_at:** 2026-11-28T04:05:00-03:00  
**regime:** somente leitura; nenhuma conta desconectada; nenhum workflow, post, ficha ou página alterado.

## Inventário conectado

- Windsor: 9 contas — Facebook Ads 3, Facebook Organic 2, Google Business 1, Instagram 1, n8n 1 e WordPress 1.
- Facebook Organic:
  - `353450855530042` — ANG TRAVEL, única página autorizada para futuras publicações após todos os gates.
  - `1214700205067389` — ANG Travel Solutions, página proibida para novas publicações.
- Google Business ativas:
  - `locations/9303824683971440569` — ANG TRAVEL | AGÊNCIA DE VIAGENS, TURISMO, EVENTOS & OUTSOURCING.
  - `locations/13216142187597837770` — ANG TRAVEL SOLUTIONS | Campinas.
- n8n: conta `173`, `https://ananza.app.n8n.cloud`.

## Google Business — contas inativas

Sete locations permanecem `sign_in_again`: `11334770615404334688`, `12933029343681428026`, `16691926049244236013`, `17674728025304125806`, `4436992962218850026`, `7076686661112676445`, `8821479059093418319`.

## Readbacks tentados

- Posts incorretos: `1214700205067389_122123660331441523` e `353450855530042_1651151673688735`.
- Campos pedidos após descoberta válida: `post_id`, `type`, `full_picture`, `permalink_url`, `is_published`.
- GBP: `location_id`, `location_open_info_status`, `location_metadata_maps_uri`, `location_metadata_place_id`, `account_verification_state` para as duas locations ativas.
- Resultado: Windsor recusou todas as leituras porque há 9 contas conectadas e o plano Free inclui 1. Nenhuma conta foi desconectada e nenhuma exclusão/verificação foi afirmada.

## n8n, Concierge e Console

- `get_fields(n8n)` permanece indisponível: “We don't have a field list for this connector yet”. Não há rota de leitura segura de executions por este conector.
- Drive: zero resultados exatos para os dois post IDs; busca de `execution_id` trouxe somente relatórios históricos, nenhum execution ID real novo.
- Drive: zero prova nova do fluxo de cotação completo entrada→cálculo→revisão→link protegido→PDF→persistência.
- GitHub/default branch: zero resultados para `execution_id` Concierge E2E, fluxo de cotação completo ou os dois post IDs.

## Estados fail-closed

- `SOCIAL_POST_DELETION_UNVERIFIED`
- `GBP_OPEN_VERIFICATION_UNREADABLE`
- `CONCIERGE_E2E_UNVERIFIED`
- `CONSOLE_QUOTE_E2E_UNVERIFIED`
- `PUBLISHED=false`

## Solução tentada e paliativa segura

- Inventário, fields válidos e leitura individual por conta foram tentados antes da classificação de bloqueio.
- Paliativa: sessão autenticada dedicada Meta/GBP/n8n ou restauração/upgrade de leitura Windsor. Não desconectar contas existentes.
- O payload proibido `CURADORIA_ANG_AGOSTO` não foi reutilizado.

## Rollback

Nenhum rollback externo é necessário: o ciclo foi integralmente read-only. Reverter apenas este arquivo de auditoria se ele for substituído por evidência posterior mais forte.
