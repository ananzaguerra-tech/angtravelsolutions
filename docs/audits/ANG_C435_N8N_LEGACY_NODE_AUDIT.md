# ANG C435 — n8n / Zeus Core / Concierge

checked_at: 2026-12-01T14:04:00-03:00

## EXECUTADO

- Reconciliado o workflow live `ANG 01 — Curadoria validada para WordPress`, ID `TRGTfFWWXVLeAxeu`, com o backup antes de qualquer restauracao. Nenhuma duplicata foi importada.
- Inspecionadas as execucoes 1838 e 1839 do workflow publicado `ZEUS — Autopiloto de Pendencias`.
- Identificado o Zeus Core live `VzYezy2HiwzxjpDH` e reconciliado com o JSON do backup.
- Criada copia isolada, nao publicada, `ZEUS — Agente Autonomo ANG (Core) — C435 SAFE COPY`, ID `uYB9X2ruAPkmYR7S`.
- Na copia foram adicionados dois candidatos atuais `HTTP Request Tool`, cujo tipo suportado e `n8n-nodes-base.httpRequestTool` conforme o link de documentacao exibido pelo editor.
- Os candidatos foram configurados somente na copia: metodo GET, URL definida pelo agente, resposta HTML, retorno apenas do conteudo, truncamento de 6.000 e 4.000 caracteres, respectivamente.

## EVIDENCIA

- Execucao 1838: `2026-12-01 13:07:50`, erro em `1.979s`.
- Execucao 1839: `2026-12-01 13:37:50`, erro em `1.719s`.
- Erro comum: `Unrecognized node type: @n8n/n8n-nodes-langchain.toolHttpRequest`.
- JSON reconciliado do Core contem exatamente dois nos desse tipo legado, ambos v1.1:
  - `web_research`, GET publico, resposta HTML otimizada, conteudo apenas, limite 6.000.
  - `checar_pagina`, GET de auditoria do portal, resposta HTML otimizada, conteudo apenas, limite 4.000.
- Ambos os nos legados estao ligados ao `ZEUS Orchestrator` como `ai_tool`.
- A copia `uYB9X2ruAPkmYR7S` exibe botao `Publish`, prova de que permanece nao publicada.

## URL / ID

- Core publicado preservado: `https://ananza.app.n8n.cloud/workflow/VzYezy2HiwzxjpDH`.
- Copia segura: `https://ananza.app.n8n.cloud/workflow/uYB9X2ruAPkmYR7S`.
- Autopiloto / execucao 1839: `https://ananza.app.n8n.cloud/workflow/pTZQQlxPC2kkeIZc/executions/1839`.
- Curadoria live reconciliada: `https://ananza.app.n8n.cloud/workflow/TRGTfFWWXVLeAxeu`.

## NAO FEITO / MOTIVO / BLOQUEIO

- Os candidatos suportados ainda nao foram conectados ao Orchestrator e os nos legados nao foram removidos da copia: isso so deve ocorrer apos validar a equivalencia dos parametros e conexoes.
- Nenhum teste foi executado na copia, porque ainda nao existe um caminho conectado e controlado para entrada/saida.
- O workflow publicado nao foi alterado nem republicado.
- Concierge nao recebeu PASS: nao houve mensagem inbound/outbound real autorizada com evidencia de recebimento, entrega e ID de execucao neste ciclo.

## SOLUCAO TENTADA

- Exportacao JSON solicitada no editor e comparacao com backup versionado disponivel.
- Criacao de copia isolada antes de qualquer substituicao.
- Descoberta, adicao e parametrizacao dos dois candidatos atuais no editor, sem promocao.

## ACAO HUMANA MINIMA

- Para Concierge: fornecer ou confirmar o destinatario/numero controlado autorizado e a janela de teste; depois registrar mensagem, recebimento, entrega e ID de execucao.
- Para Zeus: nenhuma acao humana para continuar a edicao isolada; promocao do Core exige revisao dos testes e aceite explicito apos sucesso.

## PROXIMA ACAO

- Conectar os candidatos ao Orchestrator na copia, desativar/remover os dois legados somente na copia, executar entradas de teste deterministicas, comparar saidas e somente entao considerar promocao.
- Testar Concierge separadamente, nunca reutilizando payload `CURADORIA_ANG_AGOSTO`.

## ROLLBACK

- Copia isolada pode ser arquivada/excluida sem afetar o workflow publicado.
- Core publicado permanece intacto; rollback de qualquer trabalho futuro sera manter `VzYezy2HiwzxjpDH` inalterado.
