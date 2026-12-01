# C435 — Delta read-only de canais externos, branding e mídia

- `checked_at`: 2026-12-01 13:55–14:00 BRT
- Baseline: `C434_EXTERNAL_CHANNELS_AUDIT.md`
- Mutação: **nenhuma**. Nenhuma publicação, exclusão, desconexão, atualização de ficha, download ou ingestão de mídia.

## EXECUTADO

- Inventário Windsor.ai relido para Facebook, Instagram, Google Business, n8n e WordPress.
- Consulta exata dos dois posts incorretos preparada com campos oficiais e os dois `post_id`.
- Consulta das duas localizações Google Business ativas preparada com `location_open_info_status`, Maps URI, Voice of Merchant, pendências e atualizações do Google.
- Tentativa de leitura atual com `force_refresh=true`; após erro de plano, repetição reversível sem refresh para testar cache.
- Google Drive pesquisado por novos documentos/materiais de Miami, licenças/permissões e masters ANG modificados depois do checkpoint C434.

## EVIDÊNCIA / DELTA

### Facebook / Instagram

- Inventário sem mudança:
  - `353450855530042` — **ANG TRAVEL**, único destino autorizado depois dos gates.
  - `1214700205067389` — **ANG Travel Solutions**, proibida para novas publicações.
  - Instagram `17841412943477625` — `angtravelbr`.
- A tentativa de refresh foi recusada porque o plano Free não oferece `force_refresh`.
- A repetição sem refresh foi recusada: leituras pausadas por 9 contas conectadas, enquanto o plano Free inclui 1.
- Portanto os posts `1214700205067389_122123660331441523` e `353450855530042_1651151673688735` continuam `REMOVAL_UNVERIFIED`.
- Não há novo `publication_id`, permalink, URL ou evidência de remoção.

### Google Business Profile

- Inventário sem mudança:
  - `locations/9303824683971440569` — ANG TRAVEL | AGÊNCIA DE VIAGENS, TURISMO, EVENTOS & OUTSOURCING.
  - `locations/13216142187597837770` — ANG TRAVEL SOLUTIONS | Campinas.
- Permanecem sete localizações `sign_in_again`: Luxembourg, Miami, São Paulo, Johannesburg, outra ANG TRAVEL, Lisboa e New York.
- A leitura de OPEN/Maps/Voice of Merchant/pendências falhou pelos mesmos dois limites: refresh indisponível no Free e 9 contas para limite 1.
- Nenhuma ficha foi desativada, excluída, duplicada ou alterada.

### Miami Beach Reel/Short e direitos

- Drive não retornou novo documento, master, licença, permissão ou material Miami modificado após `2026-12-01T16:08:00Z` nas buscas `Miami Beach`, `permission license Miami hotel video` e `master logo ANG`.
- A matriz C434 continua canônica e inalterada: 12/12 hotéis em `HOLD_RIGHTS`.
- Nenhum `media_id`, `license_or_permission`, `theme_key` ou `visual_hash` novo foi emitido.
- `REAL_MEDIA_VERIFIED=FAIL`; `MASTER_LOGO_VERIFIED=FAIL/NOT_EVALUATED` para a peça; `NO_DUPLICATE_PASS=NOT_RUN`; `COPY_QA_PASS=NOT_RUN`.
- ANG Luxury Brazil opção 30 permanece o único master previamente verificado para essa unidade; isso não libera o Reel Miami nem substitui os masters HOLD das demais unidades.

## URL/ID/COMMIT

- Facebook permitido: `353450855530042`.
- Facebook proibido: `1214700205067389`.
- Posts: `1214700205067389_122123660331441523`; `353450855530042_1651151673688735`.
- GBP: `locations/9303824683971440569`; `locations/13216142187597837770`.
- Commit C435: a preencher pelo agente principal após persistência.

## NÃO FEITO

- Nenhum post foi publicado ou removido.
- Nenhuma página Facebook foi alterada ou excluída.
- Nenhuma ficha GBP teve status, endereço, nome, categoria ou mídia alterados.
- Nenhum vídeo Miami foi baixado, recortado, editado ou publicado.
- Nenhum master foi redesenhado, inferido, vetorado ou recortado de prancha.

## MOTIVO / BLOQUEIO

- `WINDSOR_FREE_FORCE_REFRESH_UNAVAILABLE`.
- `WINDSOR_READS_PAUSED_9_ACCOUNTS_FREE_LIMIT_1`.
- `SOCIAL_POST_DELETION_UNVERIFIED`.
- `GBP_OPEN_VERIFICATION_UNREADABLE`.
- `HOLD_MEDIA_RIGHTS_12_HOTELS`.
- `MASTER_LOGOS_REMAINING_HOLD`.

## SOLUÇÃO TENTADA

- Refresh atual tentado e, após recusa, leitura cacheada tentada sem refresh.
- Campos e filtros exatos validados antes das consultas.
- Drive pesquisado apenas por delta posterior ao C434, evitando repetir inventário fechado.
- Contas permaneceram conectadas; não foi aceita a alternativa destrutiva de desconectar oito contas.

## AÇÃO HUMANA MÍNIMA

- Migrar Windsor.ai para Standard ou oferecer acesso Meta/GBP autenticado somente leitura; **não desconectar contas**.
- Para cada hotel Miami, obter autorização escrita cobrindo master, download, recorte 9:16, legendas PT-BR/EN, publicação orgânica/paga, território, prazo, créditos, música e talentos.
- Fornecer masters isolados oficiais para as unidades ainda HOLD.

## PRÓXIMA AÇÃO

1. Após liberar leitura, verificar exatamente os dois posts e registrar URL/estado antes de qualquer exclusão.
2. Ler OPEN/VERIFIED, Maps URI, Voice of Merchant e pendências das duas fichas ativas antes de atualizar.
3. Quando houver licença Miami, registrar o documento, inspecionar master, calcular `visual_hash` e executar dedupe antes de edição.

## ROLLBACK

- Não aplicável: ciclo estritamente read-only; nenhuma alteração externa foi feita.
