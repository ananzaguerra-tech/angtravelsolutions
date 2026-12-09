# ANG — Mapa canônico Concierge / Celebration (C512)

**checked_at:** 2026-12-09T11:08:00-03:00  
**branch:** `staging`  
**estado:** controle editorial; nenhuma mutação no WordPress

## Identidades canônicas verificadas

| Artefato | Identidade correta | Estado e ação |
|---|---|---|
| WordPress post `50026` | **Concierge ANG: o que muda para agências, viajantes e empresas** | `publish`; 500 palavras; CTA interno `/fale-conosco/`; este é o artigo canônico de Concierge. Preservar o mesmo ID/permalink. |
| Library `libfile_6cb712d2f888819189da28118af0bf5d`, nome `Blog-Concierge-ANG.html` | **Bodas, 15 anos e renovação de votos: como escolher o lugar da sua festa** | Arquivo historicamente mal nomeado. Não usar como fonte de Concierge. Não publicar como está: contém dois links de fornecedores. |
| WordPress post `47661` | **Bodas, 15 anos e renovação de votos: como escolher o lugar da sua festa** | Registro canônico Celebration já saneado em ciclo anterior: links de fornecedores removidos e CTA ANG. Não criar novo post. |
| Fonte QA local `ANG_C501_BLOG_CELEBRACOES_COPY_QA_2026-12-09.html` | **Celebrations / bodas** | `COPY_QA_PASS / HOLD_MEDIA_MASTER_DEDUPE`; usar somente para comparação editorial e não como recibo de publicação. |

## Regra operacional

1. Para Concierge, ler/editar somente o post WordPress `50026`; o arquivo Library mal nomeado não é fonte canônica.
2. Para bodas/15 anos/renovação de votos, preservar `47661`; não recriar e não reutilizar links públicos de fornecedores.
3. Antes de qualquer publicação social ou republicação editorial: mídia real e específica, licença/permissão, master oficial da marca, dedupe e copy QA.
4. Não alterar a Home `100`, a manutenção, papéis, cache ou rotas públicas por este mapa.

## Evidência

- WPWriter read-back de `50026`: `status=publish`, tipo `post`, 500 palavras, título de Concierge e CTA `/fale-conosco/`.
- Library read-back de `libfile_6cb712d2f888819189da28118af0bf5d`: título e corpo integral de bodas; links externos Royal Palm e Espaço Dona Floripes.
- Fonte QA local: zero link de fornecedor, único link público `https://angtravelsolutions.com.br/`, com HOLD explícito de mídia/master/dedupe.
- A partir da leitura seguinte, o WPWriter atingiu a cota diária; nenhuma nova leitura/escrita foi tentada e nenhum plano foi contratado.

## Rollback

Excluir somente este arquivo de controle da branch `staging`. Não há rollback WordPress porque não houve mutação no CMS.
