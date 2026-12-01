# C434 — Auditoria read-only de canais externos, branding e mídia

- `checked_at`: 2026-12-01 (America/Sao_Paulo)
- Escopo: Google Business Profile, Facebook/Instagram, Miami Beach Reel/Short, deduplicação e gates.
- Mutação executada: **nenhuma**. Nenhum post, exclusão, alteração de ficha, download de mídia ou ativação foi realizado.

## Google Business Profile

**EXECUTADO:** inventário de conectores Windsor.ai.

**EVIDÊNCIA:** 2 localizações retornadas como contas conectadas: `locations/9303824683971440569` (ANG TRAVEL | AGÊNCIA DE VIAGENS, TURISMO, EVENTOS & OUTSOURCING) e `locations/13216142187597837770` (ANG TRAVEL SOLUTIONS | Campinas). Sete localizações adicionais retornaram `reason=sign_in_again`: Luxembourg, Miami, São Paulo, Johannesburg, outra ANG TRAVEL, Lisboa e New York.

**NÃO FEITO:** leitura de `location_open_info_status`, verificação, endereço, Maps URI e capacidade de post.

**MOTIVO/BLOQUEIO:** `get_data` recusou a consulta: leituras pausadas por 9 contas conectadas no plano Free, que inclui 1. A mensagem oferece desconectar 8 contas ou migrar para Standard.

**SOLUÇÃO TENTADA:** descoberta dos campos válidos e consulta somente das 2 localizações ativas; a mesma limitação bloqueou os dados.

**AÇÃO HUMANA MÍNIMA:** decidir migração do Windsor.ai para Standard. **Não desconectar contas**, pois isso destruiria cobertura multicanal e contraria a preservação operacional.

**PRÓXIMA AÇÃO:** após liberação do plano, ler status OPEN/VERIFIED, Maps URL/Location ID e endereço antes de qualquer atualização.

**ROLLBACK:** não aplicável; somente leitura.

## Facebook / Instagram

**EXECUTADO:** inventário confirmou ambas as páginas conectadas no conector `facebook_organic`:

- `353450855530042` — **ANG TRAVEL** (único destino autorizado pelo contrato).
- `1214700205067389` — **ANG Travel Solutions** (página proibida para novas publicações; destinada à exclusão pela administradora).

**NÃO FEITO:** confirmação visual/Graph da existência e remoção dos posts `1214700205067389_122123660331441523` e `353450855530042_1651151673688735`.

**MOTIVO/BLOQUEIO:** consulta filtrada dos dois IDs também foi recusada pelo limite do plano Windsor.ai. Logo, **não há prova de exclusão** e ambos permanecem `REMOVAL_UNVERIFIED`.

**SOLUÇÃO TENTADA:** descoberta dos campos oficiais `post_id`, `post_message`, `post_created_time`, `full_picture`, `media_type`, `is_published` e consulta com filtro exato pelos dois IDs.

**AÇÃO HUMANA MÍNIMA:** liberar leitura do Windsor.ai ou fornecer acesso Meta autenticado para conferência dos dois IDs; não alterar nem excluir a página antiga ANG TRAVEL.

**PRÓXIMA AÇÃO:** somente depois do readback, retirar os posts incorretos e registrar confirmação/URL/ID; continuar sem publicar texto puro.

**ROLLBACK:** não aplicável; nenhuma ação de escrita.

## Miami Beach Reel/Short — matriz de direitos

Critério: presença em página/canal oficial **não equivale** a licença de republicação, edição, recorte, trilha ou anúncio. Todos os blocos abaixo permanecem `HOLD_RIGHTS`; nenhum arquivo foi baixado, nenhum `media_id` foi criado e nenhuma qualidade/duração foi inferida.

| Hotel | Fonte real/oficial localizada | Owner/channel | Duração/qualidade | Diferencial editorial | Licença/permissão | Gate |
|---|---|---|---|---|---|---|
| The Miami Beach EDITION | https://www.marriott.com/en-us/hotels/miaeb-the-miami-beach-edition/photos/ | Marriott / EDITION | Não aferida; página oficial de galeria | design Mid-Beach, praia e vida noturna | Nenhuma autorização de reutilização localizada | HOLD_RIGHTS |
| Eden Roc | https://www.edenrochotelmiami.com/miami-beach-cam | Eden Roc / Ozolio live cam | Live stream; resolução/duração não aferidas | legado Morris Lapidus, praia e piscinas | Site declara conteúdo proprietário/terceiros; sem licença para recorte | HOLD_RIGHTS |
| Nobu Hotel Miami Beach | https://www.youtube.com/channel/UCCJxU_GzQGl5btgqOQAyCkA | Canal Nobu Hotel Miami Beach | Vários vídeos; duração/resolução não aferidas | beach house japonês, gastronomia e wellness | Canal oficial localizado, mas sem autorização de download/edição/repost | HOLD_RIGHTS |
| The Ritz-Carlton South Beach | https://www.ritzcarlton.com/en/hotels/miasb-the-ritz-carlton-south-beach/photos/ | The Ritz-Carlton / Marriott | Player oficial; duração/resolução não aferidas | Art Déco e serviço de luxo em South Beach | Sem licença de republicação localizada | HOLD_RIGHTS |
| Loews Miami Beach | https://www.loewshotels.com/miami-beach/photos-videos | Loews Hotels | Seção “Video”; duração/resolução não aferidas | St. Moritz, praia, famílias e eventos | Sem licença de reutilização localizada | HOLD_RIGHTS |
| Faena Hotel Miami Beach | https://www.faena.com/ | Faena | Player “Play Video”; duração/resolução não aferidas | arte, teatro, gastronomia e identidade Faena | Sem licença de reutilização localizada | HOLD_RIGHTS |
| W South Beach | https://www.marriott.com/hotels/travel/miaws-w-south-beach/ | W Hotels / Marriott | Página oficial; vídeo editorial específico não validado | suítes oceanfront e cena contemporânea | Sem mídia licenciada específica localizada | HOLD_RIGHTS |
| The Setai | https://www.youtube.com/watch?v=oftIeHTGGTU | Setai Marketing | Publicado em 2018; duração/resolução não aferidas | fusão Art Déco/Ásia e serenidade | Vídeo de canal da marca, mas sem permissão de recorte/repost | HOLD_RIGHTS |
| 1 Hotel South Beach | https://www.1hotels.com/south-beach/gallery | 1 Hotels | Galeria oficial; vídeo específico não validado | sustentabilidade, natureza e praia | FAQ restringe fotografia/videografia profissional em áreas públicas; sem autorização de reutilização | HOLD_RIGHTS |
| Villa Casa Casuarina | https://vmmiamibeach.com/ | The Villa Casa Casuarina / Victor Hotels | Site oficial; vídeo específico não validado | arquitetura, mosaicos, suítes e história | Sem vídeo oficial/licenciado verificável para o bloco | HOLD_RIGHTS |
| The Savoy Hotel & Beach Club | https://www.savoy-miami.com/ | The Savoy Hotel & Beach Club | Site oficial; vídeo específico não validado | Art Déco de 1935, jardins e beach club | Sem vídeo oficial/licenciado verificável para o bloco | HOLD_RIGHTS |
| Fontainebleau Miami Beach | https://www.fontainebleau.com/miamibeach/press-room/ | Fontainebleau Miami Beach | Press room; mídia específica não validada | legado Morris Lapidus, entretenimento e praia | Termos proíbem equipamento profissional sem aprovação prévia; sem licença de reutilização | HOLD_RIGHTS |

### Dedupe e gates sociais

- `media_id`: não emitido para nenhum hotel.
- `source`: URLs acima registradas apenas para triagem.
- `license_or_permission`: ausente/ambígua para 12/12.
- `brand_master_id`: não associado; masters das unidades aplicáveis não foram validados neste ciclo.
- `theme_key`: não emitida, para evitar reservar tema sem mídia licenciada.
- `visual_hash`: não calculado, pois nenhum arquivo foi autorizado ou ingerido.
- `REAL_MEDIA_VERIFIED`: **FAIL** (mídia real existe em vários canais, mas direitos de uso não foram verificados).
- `MASTER_LOGO_VERIFIED`: **FAIL/NOT_EVALUATED** para as marcas alvo do Reel.
- `NO_DUPLICATE_PASS`: **NOT_RUN** sem arquivo fonte e inventário completo.
- `COPY_QA_PASS`: **NOT_RUN**; cortes PT-BR/EN não foram produzidos.
- Estado máximo permitido: **HOLD_RIGHTS**, não `READY_REVIEW`.

**AÇÃO HUMANA MÍNIMA:** solicitar a cada hotel/PR uma autorização escrita que cubra download do master, recorte vertical 9:16, legendas PT-BR/EN, inclusão de logo ANG aprovado, publicação orgânica e, se desejado, mídia paga; pedir arquivo master, owner, janela de uso, territórios, créditos e restrições de música/talentos.

**PRÓXIMA AÇÃO:** ao receber cada autorização, registrar o documento/ID, inspecionar duração e resolução do master, calcular `visual_hash`, cruzar tema/cenário contra o inventário e somente então montar o bloco correspondente. Hotéis sem autorização continuam individualmente HOLD, sem mídia genérica substituta.

**ROLLBACK:** excluir apenas arquivos de trabalho ainda não publicados se uma autorização for revogada; não existe publicação a retirar neste ciclo.
