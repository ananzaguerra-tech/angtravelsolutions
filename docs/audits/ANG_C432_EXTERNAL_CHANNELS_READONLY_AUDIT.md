# ANG C432 — Branding, mídia, Meta e Google Business — auditoria somente leitura

**checked_at:** 2026-12-01T11:12:00-03:00  
**regime:** fail-closed; nenhuma criação, publicação, exclusão, desconexão ou alteração de ativo/conta.

## Branding e direitos de mídia

- **ANG Luxury Brazil opção 30:** master reconfirmado no Drive, ID `1UAdgaulsz1YCFTUmMpkUoEe8D_OzbK7m`, arquivo `ANG_LUXURY_BRAZIL_MASTER_OPCAO_30_TRANSPARENT.png`, PNG, 101.732 bytes, owner Ananza Guerra, `shared=false`, `current_user_can_share=true`, permissão de owner disponível. Preservado sem aplicação. SHA-256 validado no C429: `632c4413607488df9e42ddfe537a4b7b0b73823133d41302dd692e83a5cf7fd3`. `MASTER_LOGO_VERIFIED=true` somente para ANG Luxury Brazil.
- Buscas de imagem por ANG Celebrations opção 3, ANG Travel & Celebrations, ANG Group e ANG Business Travel/MICE retornaram zero resultados. Os quatro masters permanecem `HOLD_MASTER_ISOLATED_NOT_FOUND`.
- **Il Borro:** os dois vídeos históricos permanecem no Drive: `1H1TnajWrbsulWYxcPJEXEnf8UrbIcGFK` (62.766.601 bytes) e `1uKEziBzy_wG4PMKRQKQbIq5Kanxszw3u` (58.406.933 bytes). Ambos têm `shared=true`, `permissions=null`, `current_user_can_share=false` e `source_visibility_status=access_not_verified`; não comprovam licença nem autorização de co-marketing. `REAL_MEDIA_VERIFIED=false`.
- **Miami Beach:** a busca por licença/permissão/vídeo oficial ANG trouxe apenas relatório mestre genérico, sem ativo ou autorização verificável de qualquer um dos 12 hotéis. `HOLD_MEDIA_RIGHTS_12_HOTELS` mantido.
- **Social:** a busca pelos campos obrigatórios trouxe documentos de curadoria, não um registro completo por item. Nenhum item comprovou simultaneamente `media_id`, `source`, `license_or_permission`, `brand_master_id`, `theme_key` e `visual_hash`.

## Meta/Facebook

- Inventário Windsor confirma as duas páginas Facebook Organic: `353450855530042` (ANG TRAVEL, destino permitido somente após gates) e `1214700205067389` (ANG Travel Solutions, página proibida para publicação).
- Readback solicitado, com campos oficiais do conector, para os posts `1214700205067389_122123660331441523` e `353450855530042_1651151673688735`.
- Ambos os readbacks foram recusados porque o plano Free permite 1 conta e há 9 contas conectadas. Nenhuma exclusão, ocultação ou alteração foi executada ou afirmada.
- Estado: `SOCIAL_POST_DELETION_UNVERIFIED`.

## Google Business

- Duas locations continuam ativas no inventário: `locations/9303824683971440569` e `locations/13216142187597837770`.
- Sete locations permanecem inativas com `sign_in_again`: `11334770615404334688`, `12933029343681428026`, `16691926049244236013`, `17674728025304125806`, `4436992962218850026`, `7076686661112676445`, `8821479059093418319`.
- A leitura de `account_verification_state`, `location_open_info_status`, Maps URI e Place ID das duas locations ativas também foi recusada pelo limite Windsor. Nenhuma ficha foi desativada, excluída, duplicada ou atualizada.
- Estado: `GBP_OPEN_VERIFICATION_UNREADABLE`.

## Paliativa segura e ação humana mínima

- Não desconectar contas, pois isso pode romper integrações independentes.
- Restaurar leitura Windsor por upgrade autorizado ou fornecer sessão autenticada dedicada Meta/GBP para readback controlado. Qualquer custo requer autorização humana explícita.
- Para mídia, obter autorização formal do proprietário/canal com escopo, plataformas, território e prazo; não inferir direitos a partir de existência no Drive.

## Rollback

- Nenhum rollback externo necessário: a rodada foi exclusivamente de leitura.
- Para desfazer apenas esta documentação, reverter o commit GitHub que a persistir.
