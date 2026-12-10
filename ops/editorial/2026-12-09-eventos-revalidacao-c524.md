# ANG Curadoria — revalidação incremental de eventos C524

`checked_at`: 2026-12-09T23:12:00-03:00  
Escopo: apenas fatos dinâmicos com vencimento próximo em Lisboa, Luxemburgo, Campinas e Nova York. A Home permaneceu em manutenção.

| Destino | Post WordPress | Fato reconfirmado em fonte oficial | Resultado no CMS |
|---|---:|---|---|
| Lisboa | 50675 | CCB: exposição Neïl Beloufa com página/listagem atual indicando término em 23/05/2027; versão oficial anterior ainda registra 09/05/2027. Concerto de Natal, Missa em Si menor de Bach, 20/12/2026 às 17h, Grande Auditório. | Texto substantivo preservado; `checked_at` do bloco cultural atualizado para 09/12/2026, mantendo a divergência explícita. |
| Luxemburgo | 153666 | Ville de Luxembourg: mercado de Natal até 03/01/2027, luzes até 10/01/2027 e concerto de 12/12/2026 das 15h às 17h. | Sem mudança substantiva; `checked_at` atualizado para 09/12/2026. |
| Campinas | 153682 | Prefeitura: Sinfônica em 12/12/2026 às 19h, gratuita; programação da Ceasa em 12 e 19/12, 09h–13h. | Sem mudança substantiva; `checked_at` dos eventos atualizado para 09/12/2026. |
| Nova York | 50311 | Bryant Park: Holiday Shops até 03/01/2027; 11h–20h em dias úteis e 10h–20h aos fins de semana, com exceções de feriados. | Sem mudança substantiva; `checked_at` específico do evento atualizado para 09/12/2026. |

## Fontes oficiais

- CCB — Neïl Beloufa: https://www.ccb.pt/evento/exposicao-neil-beloufa/2027-01-27/
- CCB — calendário: https://www.ccb.pt/eventos/list/
- CCB — Concerto de Natal: https://www.ccb.pt/evento/concerto-de-natal-missa-em-si-menor/2026-12-20/
- Ville de Luxembourg — Lëtzebuerger Chrëschtmaart: https://www.vdl.lu/en/whats-on/letzebuerger-chreschtmaart
- Ville de Luxembourg — Christmas lights: https://www.vdl.lu/en/whats-on/christmas-lights
- Prefeitura de Campinas — Sinfônica: https://campinas.sp.gov.br/noticia/155768
- Prefeitura de Campinas — Ceasa: https://campinas.sp.gov.br/noticias/chegada-do-papai-noel-abre-programacao-de-natal-no-mercado-de-flores-da-ceasa-campinas-155750
- Bryant Park — Holiday Shops: https://bryantpark.org/activities/holiday-shops

## Controles

- Nenhum evento vencido foi promovido como futuro.
- Nenhuma mídia, preço, oferta, Home, ficha Google ou permissão foi alterada.
- Rollback: substituir apenas a frase de `checked_at` de cada post pelo texto anterior; o conteúdo substantivo não foi reescrito neste ciclo.
