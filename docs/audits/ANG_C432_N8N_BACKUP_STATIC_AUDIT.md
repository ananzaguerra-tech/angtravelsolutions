# ANG C432 — Auditoria estática do backup n8n/Concierge

**checked_at:** 2026-12-01T11:05:00-03:00  
**escopo:** backup preservado; nenhuma reativação, cobrança, importação ou execução  
**fonte:** Library `libfile_b60a0890034c81918599291515b239fe` — `ANG_n8n_workflows_backup_2026-09-30.zip`  
**SHA-256 do ZIP:** `134672432159b2c6f899f0a06d3a16d9eb2d033edd973227dbf9f53c33c10492`

## Resultado executivo

- O ZIP contém **22 workflows JSON** e não contém valores de credenciais; há apenas referências de tipos/IDs/nomes de credenciais.
- A leitura direta dos campos `active` do backup encontrou **10 ativos e 12 inativos**. Isso corrige a contagem preliminar de 11 ativos registrada no C431. O campo representa o estado no backup de 30/09/2026 e não comprova o estado atual, pois a instância está pausada/offline.
- Nenhuma ocorrência de `CURADORIA_ANG_AGOSTO` ou `CURADORIA_ANG_AGOSTO_FEED` foi encontrada nos 22 JSONs.
- A separação conceitual entre Social e Concierge existe, mas há duplicatas e colisões de webhook que impedem restauração em massa segura.
- O executor social canônico é `FzQQYBrgzo2wU8bm`; `n5MIoBQbV5DpWp7H` está inativo, duplicado e deve permanecer em quarentena/proibido.

## Inventário

| ID do arquivo | Workflow | Estado no backup | Nós | Decisão de restauração |
|---|---|---:|---:|---|
| `8egdoC3socJYapNn` | ANG Travel — Gerador de Artigos de Blog | inativo | 4 | HOLD; revisar OpenAI e direitos antes de uso |
| `TRGTfFWWXVLeAxeu` | ANG 01 — Curadoria validada para WordPress | inativo | 11 | HOLD; duplicado |
| `KOoQtwYjqxZzDLvg` | Coletor Wikipedia/Commons | inativo | 8 | HOLD; mídia/licença e OpenAI |
| `9zmfJA23Apk20G8i` | ANG 01 — Curadoria validada para WordPress | inativo | 11 | HOLD; duplicado |
| `nnnezcRg9fKmJcTT` | Curadoria — OpenAI Assistant Chat | inativo | 3 | HOLD |
| `ntBo8VqZ68M4XW9V` | Concierge WhatsApp V2 | inativo | 34 | HOLD; grafo incompleto |
| `mczNvoCQqR2m6R7c` | Concierge Error Handler STAGING V2 | inativo | 2 | candidato a staging após validação |
| `K3KX70cM24UsD461` | Multichannel lead.created STAGING V2 | inativo | 4 | candidato a staging; validar segredo/assinatura |
| `CG2Rswart3jyS8HJ` | Concierge WhatsApp V5 phone-bound | ativo | 13 | candidato principal, mas corrigir handshake/rotas |
| `P1q3Vi6Xz7S7kXCb` | Meta Verify Token Validator | ativo | 1 | validar como componente isolado |
| `VzYezy2HiwzxjpDH` | Zeus Core | ativo | 9 | dependência central; restaurar antes dos chamadores |
| `dSREryqhM5a0PHn8` | Integration Hub MVP | ativo | 6 | HOLD até autenticação/escopo |
| `qfmgrG5U2RGA4TsR` | Status Report Diário | inativo | 8 | HOLD |
| `Oki7VCJbHz8xwmbD` | WhatsApp Gateway → Zeus | ativo | 8 | candidato alternativo; não ativar junto ao V5 sem decisão canônica |
| `y4kxOuDdKW6FmMEC` | External Command Gateway | ativo | 11 | staging; POST tem header auth, health GET público |
| `r5L8ZE8yrvJNNoGF` | Backup do Histórico no Drive | inativo | 3 | HOLD até pastas/permissões |
| `pTZQQlxPC2kkeIZc` | Autopiloto de Pendências | ativo | 4 | HOLD; autonomia só após Core homologado |
| `Jbkun72osBN5bgme` | Operações Contingência sem IA | inativo | 23 | HOLD; orquestrador desabilitado |
| `kMgVPckCThzkUE4d` | Curadoria Master V5 sem IA | ativo | 73 | HOLD; múltiplos gateways/colisões |
| `n5MIoBQbV5DpWp7H` | Social Executor V5 legado | inativo | 26 | **QUARENTENA / PROIBIDO** |
| `FzQQYBrgzo2wU8bm` | Social Executor V5 canônico | ativo | 14 | único candidato social, após gates |
| `kk16kDnzqwWzxhvD` | Curadoria Master V7 único import | ativo | 37 | HOLD; validar variáveis/GBP/WP |

## Dependências e conflitos objetivos

1. `Oki7VCJbHz8xwmbD`, `pTZQQlxPC2kkeIZc` e `y4kxOuDdKW6FmMEC` chamam diretamente o Zeus Core `VzYezy2HiwzxjpDH`.
2. O V5 `CG2Rswart3jyS8HJ` depende da variável `ANG_CONCIERGE_WORKFLOW_ID`; o V2 depende também de `ANG_ERROR_WORKFLOW_ID` e `ANG_ZEUS_WORKFLOW_ID`.
3. Os IDs não aparecem no corpo exportado (`id=null`); numa importação que gere novos IDs, chamadas por ID/variável precisam ser remapeadas antes de ativar qualquer chamador.
4. Há nomes duplicados: dois Social Executor V5 e dois fluxos “Curadoria validada para WordPress”.
5. Colisões de webhook:
   - `zeus-social-v5-ghauth`: executor canônico e legado duplicado;
   - `zeus-contingencia`: contingência inativa e Curadoria Master V5 ativa;
   - `ang-whatsapp-concierge`: V5 ativo e V2 inativo;
   - o próprio V5 usa o mesmo path para GET de verificação e POST inbound, o que é aceitável apenas se métodos/rotas forem validados separadamente.
6. O V5 tem `Respond Meta Verification` desabilitado. O grafo GET passa por um nó HTTP e chega também a outro `Respond to Webhook`; o handshake precisa de teste isolado antes de uso.
7. No V2, o segundo conjunto `Webhook Meta Inbound`/HMAC/idempotência/outbound aparece sem conexões no objeto `connections`; não é importável como fluxo funcional sem correção explícita.
8. O wrapper de vários webhooks ativos não declara autenticação nativa. Alguns fazem validação em nós de código, mas essa proteção precisa ser testada; não assumir segurança apenas pelo nome.

## Social x Concierge

- **Social:** somente `FzQQYBrgzo2wU8bm` pode ser candidato. A auditoria confirmou que `Meta — Selecionar Página` lê `Extrair envelope GitHub`, e `Instagram — Preparar formato` lê o envelope original e a página selecionada. Isso atende a correção de origem solicitada, mas não comprova publicação nem direitos.
- **Concierge:** `CG2Rswart3jyS8HJ` e `Oki7VCJbHz8xwmbD` são alternativas concorrentes. Escolher um caminho canônico antes de ativar; nunca roteá-los pelo executor social.
- Nenhum workflow contém o payload proibido `CURADORIA_ANG_AGOSTO`; mesmo assim, o legado `n5MIoBQbV5DpWp7H` deve permanecer inativo e não reutilizado.

## Plano seguro de restauração

1. **Gate financeiro humano:** não reativar o Starter nem gerar cobrança sem autorização explícita.
2. Após autorização, confirmar instância online e exportar o estado corrente antes de importar qualquer JSON.
3. Importar todos os candidatos inicialmente **inativos**, um por vez, em ambiente/staging controlado.
4. Recriar/revincular credenciais e variáveis pelo painel sem expor valores; validar mínimos privilégios.
5. Remapear chamadas por workflow ID. Ordem: Error Handler → Zeus Core → um Gateway Concierge canônico → Meta Validator/V5 → Social canônico por último.
6. Manter `n5MIoBQbV5DpWp7H`, duplicatas WordPress, V2 incompleto, Curadoria Master V5/V7 e Autopiloto inativos até revisão individual.
7. Reservar paths exclusivos e eliminar colisões antes de ativação.
8. Testar: health → handshake GET Meta → assinatura/HMAC inválida → idempotência duplicada → inbound sintético → erro sanitizado → outbound para número de teste autorizado.
9. Somente depois executar um inbound/outbound real controlado e registrar `execution_id`, timestamps, status HTTP, `message_id` mascarado e rollback.
10. Autonomia inicial limitada a informação, triagem e preferências; preço, disponibilidade, reserva, pagamento e compromisso comercial exigem aprovação humana.

## Rollback

- Desativar imediatamente os workflows restaurados, sem apagar o backup original.
- Restaurar o export pré-importação da instância e os paths anteriores.
- Reverter remapeamentos de IDs/variáveis documentados.
- Se houver qualquer indício de exposição, revogar/rotacionar a credencial afetada no provedor; nunca registrar o valor no relatório.
- Manter Meta/WhatsApp sem mudança de webhook até o handshake e a rota de erro passarem em staging.

## Estado fail-closed

- `N8N_PLAN_PAUSED_PAYMENT_FAILED`
- `N8N_INSTANCE_OFFLINE`
- `N8N_RESTORE_NOT_EXECUTED`
- `CONCIERGE_E2E_UNVERIFIED`
- `META_WEBHOOK_UNVERIFIED`
- `SOCIAL_NO_NEW_PUBLISH`

Nenhuma mutação, cobrança, importação, execução ou mensagem foi realizada nesta auditoria.
