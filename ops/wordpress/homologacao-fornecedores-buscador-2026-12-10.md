# Qualificação de fornecedores para o buscador ANG · 10/12/2026

O portal precisa exibir voos e serviços com disponibilidade e preço confirmados. A ANG mantém o atendimento e o histórico da venda e do pós-venda. A emissão pode ser feita pelo fornecedor homologado.

| Fornecedor | Evidência pública | Pendência da ANG |
|---|---|---|
| RexturAdvance / Reserva Fácil e Trend | Integração aérea e terrestre anunciada. Reembolso online e plantão anunciados. | Direito de revenda via API, custo e conciliação aérea. A API financeira não cobre automaticamente aéreo vendido via Reserva Fácil, Esfera Fácil ou outros canais integrados. |
| Esferatur | Busca, emissão, reemissão, integração de back office e plantão anunciados. | Documentação, sandbox e direito de integrar o inventário à Home. |
| WOOBA, Orinter e OTT/TravelLink | Candidatos da operação ANG. O protocolo 95070 orienta concluir a certificação diretamente com a Wooba; somente quando a ANG constar como desenvolvedora a OTT poderá gerar a credencial de integração. | Confirmar vínculo do CNPJ, sandbox, uso em portal próprio sem white label, custo total zero e pós-venda. Acesso EasyTKT não equivale a credencial/API. |
| Expedia TAAP / Rapid | Prioridade terrestre em razão do relacionamento existente. | Verificar elegibilidade e contrato específico da API. Uma conta TAAP não comprova acesso à Rapid. |
| Duffel | Managed Content e gestão de pedidos anunciados. Tabela pública cobra US$ 3 por pedido e 1% no Managed Content, além de possíveis adicionais. | Homologar em teste se permitido. Produção fora do critério de custo zero. |
| Mystifly | API de ofertas, emissão e pós-venda, incluindo void, reemissão e reembolso. | Confirmar preço, operação no Brasil, cobertura por companhia e condições de plantão. |

## Rota interna prioritária · WOOBA → OTT/TravelLink

1. **Cadastro Wooba:** a ANG enviou o cadastro no Programa de Desenvolvedores em 20/08/2026. Isso prova solicitação, não aprovação, certificação ou credencial.
2. **Contato Developer:** Ingrid Sá convidou a ANG para uma apresentação das funcionalidades da API Developer. O convite prova relacionamento e apresentação, não direito de produção.
3. **Certificação:** no protocolo 95070, a orientação recebida foi concluir o desenvolvimento/certificação diretamente com a Wooba pelo canal oficial da API TravelLink e pela documentação Developer.
4. **Vínculo com a OTT:** somente depois de a ANG aparecer para a OTT como desenvolvedora a consolidadora poderá gerar a credencial de integração. A marcação “resolvido” do ticket não comprova que essa etapa ocorreu.
5. **EasyTKT:** acesso ou bloqueio no portal EasyTKT é evidência de portal operacional, não de sandbox, certificação, credencial XML/API nem autorização de exibição pública.
6. **Gate antes de teste:** obter por escrito escopo Brasil, companhias/rotas, sandbox sem emissão real, preço total R$ 0, limite de buscas, reprecificação, emissão, notificações, remarcação, cancelamento, estorno/reembolso, plantão e escalonamento.
7. **Gate de arquitetura:** confirmar que a API pode ser usada no portal próprio `angtravelsolutions.com.br`, sem obrigação de white label e sem exposição de credenciais no WordPress ou no navegador.
8. **Gate de produção:** só promover após teste de ponta a ponta em ambiente autorizado e registro interno de cotação, regras, aceite, operador, localizador, bilhete, prazos, alterações e reembolso.

### Correspondência preparada, ainda não enviada

- Existe rascunho para Ingrid Sá/Wooba, com cópia ao canal oficial da API TravelLink, retomando o cadastro Developer.
- Existe rascunho separado para a OTT sobre o protocolo 95070 e o EasyTKT.
- **Não enviar, editar destinatários ou reabrir o protocolo sem aprovação expressa da titular sobre texto e destinatários.**
- O envio dos dois rascunhos em paralelo poderia duplicar a solicitação; antes de qualquer envio, escolher uma única rota principal e registrar o protocolo resultante.

## Conciliação obrigatória · RexturAdvance

- Portal Reserva Fácil, Esfera Fácil e outros canais integrados não são equivalentes à API financeira da RexturAdvance.
- A API financeira não deve ser tratada como feed de vendas aéreas de todos os canais.
- Antes de homologar Rextur/Trend para o buscador, exigir feed ou exportação que relacione ao menos localizador, bilhete, passageiro, companhia, valor total, forma de pagamento, regras, alteração involuntária, reemissão, cancelamento e reembolso.
- A conciliação precisa demonstrar que o registro interno ANG corresponde à emissão real e aos eventos de pós-venda; ausência dessa trilha mantém o fornecedor em HOLD, mesmo com acesso ao portal.

## Perguntas para o executivo de contas

1. Nosso contrato permite exibir tarifas e vender no site da ANG? Há implantação, mensalidade, mínimo, depósito, custo de busca, pedido ou pós-venda?
2. A integração pode operar no portal próprio da ANG, sem white label? Qual CNPJ, ambiente, domínio e política de segurança devem ser cadastrados?
3. Quais produtos, companhias, rotas brasileiras e internacionais e formas de pagamento estão habilitados? A plataforma devolve preço total, bagagem, regras e validade da oferta?
4. Há sandbox e documentação para busca, reprecificação, pedido, emissão e consulta de bilhete? Quem emite e concilia cada transação?
5. Como chegam avisos de alteração e cancelamento da companhia? O que a ANG consegue executar por API ou portal? Qual o canal, SLA e plantão quando depender do emissor?
6. Como acompanhar reacomodação, cancelamento, reembolso total ou parcial e devolução ao meio de pagamento original? O fornecedor devolve referência de auditoria?
7. No caso Wooba/TravelLink, qual é o estado atual do cadastro Developer da ANG, quais etapas faltam para certificação e quando a OTT poderá gerar a credencial?
8. No caso Rextur, qual feed ou exportação cobre emissões aéreas originadas fora da API financeira e como ele reconcilia localizador, bilhete, irregularidade, reemissão e reembolso?

## Homologação

Usar um itinerário doméstico e um internacional em ambiente de teste. Demonstrar oferta, reprecificação, regras, reserva de teste, recuperação de localizador e atendimento de uma alteração involuntária ou cancelamento no sandbox. Validar terrestre separadamente. Confirmar os custos antes de ativar produção. Registrar operador, histórico, prazos e conciliação na ANG. Se a API não estiver autorizada, manter a cotação assistida disponível apenas após homologação própria. A manutenção da Home segue o critério geral de liberação.

## Fontes

- https://www.rexturadvance.com.br/plataformas-parceiras/
- https://www.rexturadvance.com.br/
- https://www.esferatur.com.br/
- https://www.wooba.tur.br/developer#developer-travellink
- https://www.wooba.com.br/developer
- https://duffel.com/pricing
- https://duffel.com/flights/order-management
- https://mystifly.com/

## Evidências internas da ANG · 07/12/2026

- Gmail `1a02435ec39a6bc7`: protocolo 95070; resposta da operação Orinter/OTT direciona a certificação à Wooba e condiciona a credencial ao reconhecimento da ANG como desenvolvedora.
- Gmail `1a0392d904f0db56`: convite de Ingrid Sá/Wooba para apresentação da API Developer.
- Rascunho Gmail `r-5214716190726708740`: retomada Developer/Wooba; não enviado.
- Rascunho Gmail `r4133073711657863332`: OTT/EasyTKT/protocolo 95070; não enviado.
- GitHub base de atualização: branch `staging`, blob `69cedd3c9666a977fa7704bcc6511d511fa11ebc`.
- WordPress: a Home identifica cotação assistida e continua em manutenção para visitantes. O console `/nova-cotacao/` continua protegido. A interface não anuncia integração WOOBA nem pesquisas ao vivo.

## Estado fail-closed

- `WOOBA_DEVELOPER`: `HOLD_CERTIFICACAO_CREDENCIAL`.
- `OTT_TRAVELLINK`: `HOLD_VINCULO_E_CUSTO`.
- `EASYTKT`: `PORTAL_NAO_EQUIVALE_API`.
- `REXTUR_FINANCEIRA`: `NAO_COBRE_CONCILIACAO_AEREA_MULTICANAL`.
- `HOME_BUSCA_AO_VIVO`: `HOLD`; cotação assistida permanece claramente identificada.

## Rollback

Versão anterior preservada no blob `69cedd3c9666a977fa7704bcc6511d511fa11ebc`. Em caso de regressão documental, restaurar esse blob em `staging`. Nenhum e-mail foi enviado, nenhuma credencial foi criada e nenhum teste de reserva foi executado.
