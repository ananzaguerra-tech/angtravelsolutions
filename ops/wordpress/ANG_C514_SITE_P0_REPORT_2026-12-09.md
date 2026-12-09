# ANG C514 — Site / P0 (staging only)

**Estado:** `NOT_READY`  
**Home WordPress 100:** não tocada  
**Produção:** não tocada  
**Manutenção:** preservada  
**Escopo da checagem:** prévia Home V13 privada, mapa privado, PDF de 09/12, três inventários CSV, relatório mestre/STATUS e branch `staging`.

## EXECUTADO

- Reconciliadas 134 URLs canônicas publicadas com 137 linhas do inventário técnico: as três linhas excedentes são aliases históricos (`/blog/`, `/business-travel-mice/`, `/travel-celebration/`).
- Confirmado que o mapa privado contém todas as 134 URLs canônicas, mais os três aliases, sem URL canônica ausente.
- Auditados os 42 links internos da Home V13 privada (22 destinos únicos).
- Criado validador offline fail-closed e correção count-locked, ambos inertes e próprios para staging.
- Gerada uma derivação privada da V13 com seis correções de link e validada com zero destino interno desconhecido. A derivação não foi enviada à produção e não é considerada publicável.
- Conferida a nomenclatura estática da prévia: zero ocorrência de “Área do Cliente”, zero `/area-restrita-ang/` e duas referências ao acesso canônico `/acesso-ang/`.
- Conferidos viewport e breakpoints estáticos em 1100, 720 e 420 px. Isso não substitui teste nativo mobile/tablet.

## EVIDÊNCIA

| Verificação | Resultado |
|---|---|
| Inventário WordPress publicado | 134 URLs canônicas |
| Inventário técnico | 137 linhas = 134 canônicas + 3 aliases |
| Mapa privado | 137/137 destinos esperados; zero canônica ausente |
| Home V13 privada | 42 links internos; 22 destinos únicos |
| Links não canônicos detectados | 6 ocorrências: 5 promoções + 1 yachts |
| Correção staging | `/promocoes-de-fornecedores/` → `/promocoes-fornecedores/`; `/yachts/` → `/yachts-cruzeiros/` |
| Read-back da derivação | zero link interno desconhecido |
| HTTP `000` | 8 linhas; continuam “não verificadas”, nunca tratadas como 404 |
| Cotação na prévia | 0 `form`, 0 `input`, 0 `button`; campos são apenas visuais e CTA vai a `/fale-conosco/` |
| Mídia embutida | 9 referências `data:image`; duas capas são somente gradiente |
| Mobile | viewport/breakpoints presentes; runtime nativo não homologado |

## CORREÇÕES SEGURAS E REVERSÍVEIS EM STAGING

1. `audit_site_p0.py`: auditor offline, sem rede e sem escrita em WordPress.
2. `fix_home_v13_links.py`: gera uma cópia separada; recusa sobrescrita e recusa aplicar caso as contagens auditadas mudem.
3. `ANG_C514_SITE_P0_AUDIT.json`: recibo máquina-legível, decisão `NOT_READY`.

Rollback: remover apenas os arquivos/commit C514 da branch `staging`. Nenhuma restauração de produção é necessária porque nenhuma mutação foi feita no WordPress.

## NÃO FEITO

- Não alterada a Home 100, tema ativo, cabeçalho, rodapé, formulário, plugin, cache ou banco de produção.
- Não removida a manutenção.
- Não promovida a Home V13 privada.
- Não instalada a correção P0/RBAC no WordPress: o clone atual qualificado, snapshot, namespace de cache e contas sintéticas continuam ausentes.
- Não homologados login, RBAC, cotação E2E, PDF, persistência, envio controlado ou mobile/tablet.
- Não convertidos os oito `HTTP 000` em “quebrado” ou 404 sem nova leitura objetiva.

## MOTIVO / BLOQUEIO

- A prévia contém nove imagens embutidas sem registro adjacente de `media_id/source/license_or_permission/visual_hash`; duas capas são gradientes sem mídia real. Não satisfaz os gates de mídia e master oficial para publicação.
- O bloco visual de cotação não é formulário funcional. Embora diga “cotação assistida” e direcione a `/fale-conosco/`, não prova recepção, validação de servidor ou E2E.
- A prévia privada usa SVGs embutidos para identidade; o artefato sozinho não comprova que sejam os masters oficiais aprovados. Portanto, permanecem HOLD para promoção.
- O PDF registra contraste insuficiente em cartão do portal e ausência do seletor `Cidade · País` no Fale Conosco, mas faltam clone/runtime e contas sintéticas para corrigir e provar sem risco.
- A branch `staging` não contém runtime WordPress atual; a qualificação C513 permanece `NOT_QUALIFIED`.

## SOLUÇÃO TENTADA

- Aplicado contorno inteiramente offline: reconciliação canônica, derivação privada com seis links corrigidos e read-back automatizado.
- Mantido fail-closed para mídia, formulário, contraste e mobile: nenhuma alteração visual presumida foi promovida sem o template/runtime efetivo.

## AÇÃO HUMANA MÍNIMA

Fornecer/qualificar um clone WordPress derivado do estado atual, com snapshot identificável, banco/schema e cache isolados, além de contas sintéticas visitante/agente/admin. Sem esses elementos, correções de header/footer, formulário, contraste e mobile devem permanecer em staging.

## PRÓXIMA AÇÃO

No clone qualificado: aplicar primeiro os dois links canônicos, substituir mídias/masters somente por ativos oficiais rastreáveis, validar `Cidade · País`, contraste, header/footer e navegação em desktop/mobile; depois executar visitante → login → RBAC → cotação → revisão → link protegido → PDF → persistência com sink local e zero envio externo.

## ROLLBACK

Excluir/reverter o commit C514 em `staging`. A Home 100 e a produção não foram tocadas.
