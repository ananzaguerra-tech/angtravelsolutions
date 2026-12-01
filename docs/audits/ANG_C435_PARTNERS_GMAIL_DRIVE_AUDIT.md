# ANG C435 — Parcerias, Gmail e direitos de mídia (delta)

- `checked_at`: 2026-12-01 13:55 BRT
- Escopo: somente leitura; delta após o checkpoint C434.

## EXECUTADO

- Gmail pesquisado para novas mensagens relacionadas a Accor, Club Med, Guilherme Valle/TTW Group, Simone Pampaloni/Il Borro e caso Meta/WhatsApp `2832394223808758`.
- Google Drive pesquisado por materiais Il Borro, Miami Beach e documentos de licença/permissão modificados após `2026-12-01T16:08:55Z`.
- Pasta histórica `Il Borro - Short Videos` e metadados dos dois vídeos conhecidos relidos para detectar mudança de permissões.

## EVIDÊNCIA / DELTA

- Accor: zero nova mensagem localizada.
- Club Med: zero resposta nova. O único resultado amplo continua sendo a automação Orinter `1a22ee896bbee4cb`, recebida em 30/11/2026 e fora do escopo de parceria.
- Guilherme Valle/TTW Group: zero nova mensagem localizada.
- Simone Pampaloni/Il Borro: zero nova mensagem localizada.
- Meta/WhatsApp: zero nova mensagem localizada para o tíquete `2832394223808758`, WhatsApp Business, Meta Support ou Phone Number ID.
- Drive incremental: zero arquivo novo/modificado para `Il Borro`, `Miami Beach` ou `media rights/license/permission` após o corte do C434.
- Pasta Il Borro `1Jap3qhHA1EnzYLHnVaJ9vcdDk-VnNkur` continua com dois vídeos:
  - `1H1TnajWrbsulWYxcPJEXEnf8UrbIcGFK` — `Il Borro - Borgo Medievale.mp4`, 62.766.601 bytes;
  - `1uKEziBzy_wG4PMKRQKQbIq5Kanxszw3u` — `Dreaming of…Il Borro.mp4`, 58.406.933 bytes.
- Metadados dos dois permanecem `shared=true`, `current_user_can_share=false`, `permissions=null` e `source_visibility_status=access_not_verified`; não houve nova prova de licença para download, edição ou republicação.

## URL/ID

- Pasta Il Borro: https://drive.google.com/drive/folders/1Jap3qhHA1EnzYLHnVaJ9vcdDk-VnNkur
- Gmail falso positivo descartado: `1a22ee896bbee4cb`.
- Caso Meta/WhatsApp monitorado: `2832394223808758`.

## NÃO FEITO

- Nenhum e-mail foi enviado, respondido, arquivado, marcado ou alterado.
- Nenhum arquivo foi criado, copiado, baixado, compartilhado ou publicado.
- Nenhum artigo ou post de parceria/Il Borro/Miami foi preparado para publicação.

## MOTIVO / BLOQUEIO

- Não há delta de resposta humana nem autorização pública inequívoca de co-marketing, mídia ou logos.
- Acesso a arquivo compartilhado não equivale a licença de reprodução.
- `HOLD_IL_BORRO_PUBLIC_COMARKETING_RIGHTS` e `HOLD_MEDIA_RIGHTS_12_HOTELS` permanecem.

## SOLUÇÃO TENTADA

- Busca incremental com termos exatos e amplos, seguida de classificação do único falso positivo.
- Busca Drive por data de modificação e releitura direta dos metadados de permissão conhecidos.

## AÇÃO HUMANA MÍNIMA

- Aguardar resposta dos parceiros ou obter autorização escrita que cubra explicitamente download, edição, recorte, legendagem e republicação nos canais ANG.
- Para materiais de hotel, solicitar arquivo oficial e declaração de uso por canal, território e período.

## PRÓXIMA AÇÃO

- Repetir somente a busca incremental no próximo ciclo; não reabrir o histórico consolidado enquanto não houver mensagem ou arquivo novo.

## ROLLBACK

- Não aplicável: ciclo somente leitura e sem alterações externas.
