# Qualificação de fornecedores para o buscador ANG · 10/12/2026

O portal precisa exibir voos e serviços com disponibilidade e preço confirmados. A ANG mantém o atendimento e o histórico da venda e do pós-venda. A emissão pode ser feita pelo fornecedor homologado.

| Fornecedor | Evidência pública | Pendência da ANG |
|---|---|---|
| RexturAdvance / Reserva Fácil e Trend | Integração aérea e terrestre anunciada. Reembolso online e plantão anunciados. | Direito de revenda via API, custo e conciliação aérea. A cobertura da API financeira varia por canal de venda. |
| Esferatur | Busca, emissão, reemissão, integração de back office e plantão anunciados. | Documentação, sandbox e direito de integrar o inventário à Home. |
| WOOBA, Orinter e OTT/TravelLink | Candidatos da operação ANG. | Cobertura e condições específicas do contrato, incluindo uso no portal público. |
| Expedia TAAP / Rapid | Prioridade terrestre em razão do relacionamento existente. | Verificar elegibilidade e contrato específico da API. Uma conta TAAP não comprova acesso à Rapid. |
| Duffel | Managed Content e gestão de pedidos anunciados. Tabela pública cobra US$ 3 por pedido e 1% no Managed Content, além de possíveis adicionais. | Homologar em teste se permitido. Produção fora do critério de custo zero. |
| Mystifly | API de ofertas, emissão e pós-venda, incluindo void, reemissão e reembolso. | Confirmar preço, operação no Brasil, cobertura por companhia e condições de plantão. |

## Perguntas para o executivo de contas

1. Nosso contrato permite exibir tarifas e vender no site da ANG? Há implantação, mensalidade, mínimo, depósito, custo de busca, pedido ou pós-venda?
2. Quais produtos, companhias, rotas brasileiras e internacionais e formas de pagamento estão habilitados? A plataforma devolve preço total, bagagem, regras e validade da oferta?
3. Há sandbox e documentação para busca, reprecificação, pedido, emissão e consulta de bilhete? Quem emite e concilia cada transação?
4. Como chegam avisos de alteração e cancelamento da companhia? O que a ANG consegue executar por API ou portal? Qual o canal, SLA e plantão quando depender do emissor?
5. Como acompanhar reacomodação, cancelamento, reembolso total ou parcial e devolução ao meio de pagamento original? O fornecedor devolve referência de auditoria?

## Homologação

Usar um itinerário doméstico e um internacional em ambiente de teste. Demonstrar oferta, reprecificação, regras, reserva de teste, recuperação de localizador e atendimento de uma alteração involuntária ou cancelamento no sandbox. Validar terrestre separadamente. Confirmar os custos antes de ativar produção. Registrar operador, histórico, prazos e conciliação na ANG. Se a API não estiver autorizada, manter a cotação assistida disponível apenas após homologação própria. A manutenção da Home segue o critério geral de liberação.

## Fontes

- https://www.rexturadvance.com.br/plataformas-parceiras/
- https://www.rexturadvance.com.br/
- https://www.esferatur.com.br/
- https://duffel.com/pricing
- https://duffel.com/flights/order-management
- https://mystifly.com/

## Evidências da ANG · 06/12/2026

- OTT/TravelLink: o protocolo 93979 foi marcado como resolvido pelo suporte. Essa marca não comprova habilitação de XML/API. A resposta disponível encaminha a solicitação da agência ao suporte.
- OTT/TravelLink: o protocolo 95070 já tem um rascunho de acompanhamento na caixa da ANG, referente à rejeição de acesso no EasyTKT. Nenhum novo e-mail foi enviado nesta verificação.
- Na busca direcionada por mensagens sobre acesso à API e sandbox, não foi encontrada autorização de produção da ANG, confirmação de custo ou acesso de teste para os demais candidatos.
- WordPress C462: a Home identifica cotação assistida e continua em manutenção para visitantes. O console /nova-cotacao/ continua protegido. A interface não anuncia integração com a WOOBA nem pesquisas ao vivo.
