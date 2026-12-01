# ANG C433 — Branding, mídia, Meta e Google Business — auditoria somente leitura

**checked_at:** 2026-12-01T12:08:00-03:00  
**regime:** fail-closed; nenhuma criação, publicação, exclusão, desconexão ou alteração de ativo/conta.

## Branding e direitos

- **ANG Luxury Brazil opção 30** reconfirmado e preservado sem aplicação: Drive `1UAdgaulsz1YCFTUmMpkUoEe8D_OzbK7m`, PNG `ANG_LUXURY_BRAZIL_MASTER_OPCAO_30_TRANSPARENT.png`, 101.732 bytes, owner Ananza Guerra, `shared=false`, `current_user_can_share=true`, permissão owner disponível. SHA-256 previamente validado: `632c4413607488df9e42ddfe537a4b7b0b73823133d41302dd692e83a5cf7fd3`. `MASTER_LOGO_VERIFIED=true` somente para ANG Luxury Brazil.
- Buscas `item_type=image` por ANG Celebrations opção 3, ANG Travel & Celebrations, ANG Group e ANG Business Travel/MICE retornaram zero resultados. Estados `HOLD_MASTER_ISOLATED_NOT_FOUND` mantidos.
- **Il Borro:** vídeos históricos Drive `1H1TnajWrbsulWYxcPJEXEnf8UrbIcGFK` e `1uKEziBzy_wG4PMKRQKQbIq5Kanxszw3u` reconfirmados. Ambos continuam `permissions=null`, `current_user_can_share=false` e `source_visibility_status=access_not_verified`; não comprovam licença nem co-marketing. `REAL_MEDIA_VERIFIED=false`.
- **Miami Beach:** a busca por licença/permissão/vídeo oficial trouxe somente material editorial sem autorização verificável para os 12 hotéis. `HOLD_MEDIA_RIGHTS_12_HOTELS` mantido.
- **Social:** nenhum registro localizado reúne simultaneamente `media_id`, `source`, `license_or_permission`, `brand_master_id`, `theme_key` e `visual_hash`.

## Meta/Facebook

- Inventário Windsor reconfirmou Page `353450855530042` (ANG TRAVEL, única página permitida após gates) e Page `1214700205067389` (ANG Travel Solutions, proibida para publicação).
- Readback dos posts `1214700205067389_122123660331441523` e `353450855530042_1651151673688735` foi tentado com campos oficiais descobertos no conector.
- O serviço recusou ambos porque o plano Free inclui uma conta e existem nove contas conectadas. Nenhuma conta foi desconectada; nenhuma exclusão/ocultação foi executada ou afirmada.
- Estado: `SOCIAL_POST_DELETION_UNVERIFIED`.

## Google Business

- Duas locations ativas permanecem no inventário: `locations/9303824683971440569` e `locations/13216142187597837770`.
- Sete locations continuam `sign_in_again`: `11334770615404334688`, `12933029343681428026`, `16691926049244236013`, `17674728025304125806`, `4436992962218850026`, `7076686661112676445`, `8821479059093418319`.
- Readback de `account_verification_state`, `location_open_info_status`, Maps URI e Place ID das duas ativas foi recusado pelo mesmo limite. Nenhuma ficha foi desativada, excluída, duplicada ou atualizada.
- Estado: `GBP_OPEN_VERIFICATION_UNREADABLE`.

## Conclusão e paliativa

- Não houve evidência nova que libere publicação, exclusão ou atualização externa.
- Preservar conexões existentes; não desconectar oito contas para contornar o limite.
- Paliativa segura: sessão autenticada dedicada Meta/GBP ou upgrade Windsor somente após autorização financeira explícita.
- Para mídia, exigir autorização formal rastreável com escopo, canais, território e prazo.

## Rollback

- Nenhum rollback externo necessário; a rodada foi exclusivamente de leitura.
- Para desfazer apenas esta documentação, reverter o commit GitHub correspondente.
