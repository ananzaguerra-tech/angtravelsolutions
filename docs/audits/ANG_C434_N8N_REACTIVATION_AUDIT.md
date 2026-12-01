# ANG C434 — Auditoria de reativação n8n

- `checked_at`: 2026-12-01 12:59 BRT
- Escopo: somente leitura; nenhuma alteração, ativação, importação ou execução de workflow.

## EXECUTADO

- Billing autenticado conferido no painel oficial n8n Cloud.
- Instância `ananza.app.n8n.cloud` conferida online na tela Workflows.
- Inventário visual conciliado contra o backup preservado C431/C432.

## EVIDÊNCIA

- Plano atual: Starter, US$ 24,00/mês excluindo impostos.
- Billing exibe `Cancel plan`, portanto assinatura ativa.
- Uso de dezembro: 0 de 2.500 execuções; renovação em 31/12/2026.
- Histórico de transações: 01/12/2026, `Completed`, BRL 150,00.
- Instância abriu `https://ananza.app.n8n.cloud/home/workflows` autenticada e funcional.
- Total live visível: 21 workflows; 10 marcados `Published` e 11 sem marcador de publicação.
- Backup de 30/09/2026 preserva 22 JSON: 10 ativos e 12 inativos.
- A diferença de um item está na duplicidade histórica `ANG 01 — Curadoria validada para WordPress`: o backup contém dois IDs (`9zmfJA23Apk20G8i` e `TRGTfFWWXVLeAxeu`), enquanto a lista live mostra um item com esse nome. O ID live não foi aberto, portanto não se declara qual duplicata está ausente.
- Workflows críticos visíveis: `ZEUS — CURADORIA MASTER V7`, executor social V5 canônico/duplicado, `ANG Concierge — WhatsApp Gateway → Zeus`, `ANG_Concierge_n8n_WhatsApp_V5_ANG_TRAVEL_PHONE_BOUND`, `ANG Meta Verify Token Validator — SECURE`, Error Handler e V2 production ready.

## NÃO FEITO

- Nenhum workflow foi aberto, alterado, publicado, despublicado, ativado, importado ou executado.
- Nenhum webhook, credencial, variável ou payload foi inspecionado ou transmitido.
- Nenhum inbound/outbound real foi enviado; Concierge permanece sem PASS E2E.

## BLOQUEIO

- `LIVE_BACKUP_INVENTORY_DELTA_1_DUPLICATE_UNRESOLVED`.
- `CONCIERGE_E2E_UNVERIFIED`.
- `META_WEBHOOK_AND_MESSAGES_SUBSCRIPTION_UNVERIFIED`.

## SOLUÇÃO TENTADA

- Reativação verificada por três sinais independentes no painel: plano ativo, transação concluída e instância acessível.
- Comparação de contagem/nome com o backup local, sem tocar produção.

## AÇÃO HUMANA MÍNIMA

- Disponibilizar número/inbox de teste controlado e janela de teste para inbound/outbound real.
- Autorizar a abertura individual dos workflows críticos para auditoria de configuração e remapeamento antes de qualquer execução.

## PRÓXIMA AÇÃO

1. Identificar o ID live do único workflow `ANG 01 — Curadoria validada para WordPress` e reconciliar a duplicata ausente.
2. Revisar, sem executar, V5, Gateway → Zeus, Meta Validator e Error Handler.
3. Só depois testar handshake Meta e E2E Concierge com evidência mascarada.

## ROLLBACK

- Não aplicável a produção: ciclo somente leitura.
