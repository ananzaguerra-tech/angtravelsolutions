# ANG C437 — auditoria do teste isolado Zeus/n8n

**checked_at:** 2026-12-03 16:02 BRT  
**workflow de teste:** `uYB9X2ruAPkmYR7S`  
**workflow publicado preservado:** `VzYezy2HiwzxjpDH`  
**estado:** `FAIL_PRE_EXECUTION / NO_PROMOTION / NO_EXTERNAL_SEND`

## EXECUTADO

- A cópia isolada `ZEUS — Agente Autônomo ANG (Core) — C435 SAFE COPY` foi aberta em sessão autenticada.
- Confirmados visualmente os substitutos suportados `web_research_v2` e `checar_pagina_v2`, ambos conectados ao `ZEUS Orchestrator`.
- Confirmados os nós legados `web_research` e `checar_pagina` como **Deactivated**.
- Foi enviado ao chat da cópia o caso controlado: usar somente `web_research_v2` para `GET https://example.com`, sem Gmail, sem rascunhos e sem qualquer outra ferramenta.

## EVIDÊNCIA

- A interface registrou `Error: Failed to receive response`.
- O aviso do n8n foi: `Unrecognized node type: @n8n/n8n-nodes-langchain.toolHttpRequest`.
- A aba **Executions** continuou com valor `0`; portanto o erro ocorreu na validação do workflow antes de uma execução registrável e não existe `execution_id` para este caso.
- Os nós Gmail (`ler_gmail`) e rascunho (`criar_rascunho_email`) permaneceram sem execução observável.

## DIAGNÓSTICO

Desativar o nó legado não é suficiente: o n8n valida o tipo desconhecido ainda presente no grafo antes de executar. O paliativo seguro é testar uma cópia materializada sem os dois nós legados, mantendo apenas os substitutos suportados.

## SOLUÇÃO PREPARADA

- JSON limpo local: `ANG_C436_ZEUS_CORE_CLEAN_TEST.json`.
- SHA-256: `c66eb0513e1b982f9c4aa8d0c566d91906558b2d9b76b85d96d36b006f44a951`.
- Nome interno: `ZEUS — Agente Autônomo ANG (Core) — C436 CLEAN TEST`.
- Estado do JSON: `active=false`; nós legados e suas conexões removidos; `web_research_v2` e `checar_pagina_v2` preservados.

## NÃO FEITO / MOTIVO

- Não houve promoção, publicação ou modificação do workflow publicado.
- A importação da cópia limpa não foi concluída nesta rodada; sem importação não é seguro declarar o substituto homologado.
- O Concierge não recebeu teste real: ainda falta janela/número de teste autorizado e evidência de recebimento e entrega.

## AÇÃO HUMANA MÍNIMA

Nenhuma para preservar o estado atual. Para homologação ponta a ponta do WhatsApp, usar somente número/janela de teste autorizado e guardar IDs de mensagem, execução e entrega.

## PRÓXIMA AÇÃO

1. Importar o JSON limpo como novo workflow inativo e isolado.
2. Repetir o GET controlado para `example.com` e registrar `execution_id`.
3. Testar resposta 404 e tratamento de erro.
4. Somente após PASS dos dois casos, planejar troca reversível; não promover automaticamente.

## ROLLBACK

Excluir/arquivar apenas a nova cópia de teste se ela for criada. O fluxo publicado e a cópia segura atual permanecem intactos.
