# Qualificação de fornecedores para o buscador ANG · 10/12/2026

**Última verificação pública:** 09/12/2026, 21:04 BRT. As verificações públicas abaixo não substituem contrato, sandbox ou autorização específica do CNPJ ANG.

O portal precisa exibir voos e serviços com disponibilidade e preço confirmados. A ANG mantém o atendimento e o histórico da venda e do pós-venda. A emissão pode ser feita pelo fornecedor homologado.

| Fornecedor | Evidência pública | Pendência da ANG |
|---|---|---|
| RexturAdvance / Reserva Fácil e Trend | Integração aérea e terrestre anunciada. Reembolso online e plantão anunciados. | Direito de revenda via API, custo e conciliação aérea. A API financeira não cobre automaticamente aéreo vendido via Reserva Fácil, Esfera Fácil ou outros canais integrados. |
| Esferatur | Busca, emissão, reemissão, integração de back office e plantão anunciados. | Documentação, sandbox e direito de integrar o inventário à Home. |
| WOOBA, Orinter e OTT/TravelLink | Candidatos da operação ANG. O protocolo 95070 orienta concluir a certificação diretamente com a Wooba; somente quando a ANG constar como desenvolvedora a OTT poderá gerar a credencial de integração. O portal oficial Wooba de 09/12/2026 descreve Travellink API para aéreo, hotel, carro, rodoviário e seguro, com cotação, reserva, emissão e cancelamento, além de sandbox após formalização. | Confirmar vínculo do CNPJ, condições formalizadas, credencial sandbox, uso em portal próprio sem white label, custo total zero, cobertura Brasil, reprecificação e pós-venda. Acesso EasyTKT ou documentação pública não equivale a credencial/API. |
| Expedia TAAP / Rapid | Prioridade terrestre em razão do relacionamento existente. | Verificar elegibilidade e contrato específico da API. Uma conta TAAP não comprova acesso à Rapid. |
| Duffel | Managed Content e gestão de pedidos anunciados. Tabela pública cobra US$ 3 por pedido, 1% do valor total no Managed Content, US$ 2 por ancillary pago, US$ 0,005 por busca excedente após razão 1.500:1 e 2% quando há câmbio. A API pública expõe preço total com impostos, condições, alterações iniciadas pela companhia, cancelamento e change offers; nem toda ação disponível é necessariamente executável via API. | Homologar somente em test mode se permitido. Produção segue fora do critério de custo zero. Confirmar acesso live por produto; a documentação de refunds de payment intents informa indisponibilidade para novos clientes e exige confirmação de acesso live. |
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

## Verificação pública incremental · 09/12/2026

- **Duffel:** a página oficial continua confirmando cobrança não zero e limite de 1.500 buscas por pedido; portanto não atende ao requisito de produção com custo adicional zero. A documentação oficial de Orders confirma `total_amount` incluindo impostos, `available_actions`, alterações iniciadas pela companhia e janela de void quando aplicável. Cancellation/Change oferecem prévia de valor antes da confirmação, mas o reembolso ao passageiro continua responsabilidade do seller quando o valor retorna ao saldo/meio da organização. A API de refunds de payment intents declara que não aceita novos clientes para esse produto e que test mode não comprova live mode.
- **Mystifly:** a página oficial SSP continua descrevendo conteúdo GDS/NDC/LCC/direct-connect, oferta/pedido e workflows de void, change, exchange, reissue e refund. Preço, acesso Brasil, sandbox, companhias e suporte da ANG permanecem não publicados/contratados; estado não mudou.
- **Decisão:** nenhuma capacidade pública foi promovida a direito contratual, sandbox ou produção. `HOME_BUSCA_AO_VIVO` permanece `HOLD` e a cotação assistida continua separada de busca live.

## Verificação pública incremental · 09/12/2026, 21:04 BRT

- **Wooba/Travellink:** o endereço canônico vigente é `https://wooba.travel/desenvolvedores/`. A página oficial informa que a Travellink API cobre aéreo, hotel, carro, rodoviário e seguro, com cotação, reserva, emissão e cancelamento. O fluxo oficial é: formulário/projeto → reunião de integração → condições formalizadas → credencial sandbox → certificação/homologação → produção. A página avisa que exemplos de endpoint/campos são ilustrativos; portanto não constituem credencial ou contrato. Guias, Postman, status e changelog ainda aparecem como “Em breve”. Estado ANG continua `HOLD_CERTIFICACAO_CREDENCIAL`.
- **RexturAdvance:** a página oficial continua dizendo que a API Financeira cobre Natrend/Visual Natrend; vendas por Reserva Fácil, Esfera Fácil ou outros canais integrados retornam apenas Hotel, Casas e Carros. Integração de vendas e acesso devem ser tratados com o executivo. Isso mantém a conciliação aérea multicanal em HOLD.
- **Expedia Rapid:** a documentação oficial exige candidatura/aprovação como parceiro, credencial em modo de desenvolvimento restrito e revisão do site antes de produção. O endpoint de teste não cria reserva real nem cobrança, mas conta TAAP por si só não prova acesso Rapid. Estado ANG continua `HOLD_PARTNER_API_APPROVAL`.
- **Orinter:** a fonte pública confirma operação exclusiva B2B para agências credenciadas, mas não publica direito de API, sandbox, custo de integração ou escopo de pós-venda para o CNPJ ANG. Acesso comercial/portal não é homologação de API.
- **Robot/ANG Connect (20:59 BRT):** Docker Engine `29.10.1`; contêiner `ang-connect-local` Up 13h, `unless-stopped`, bind exclusivo `127.0.0.1:8088`; raiz e `/api/status` HTTP 200, versão `1.0.1`. Namespace Robot HTTP 200 e `/status` anônimo HTTP 401. Verificação sanitizada de `config.json` e backup confirmou marcador de URL e ausência de valor de token; nenhum segredo foi exibido. Home HTTP 503 e rotas `/nova-cotacao/`, `/console-cotacao-ang/` e `/area-restrita/` redirecionam anônimos ao login. `HOLD_TOKEN_NOT_CONFIGURED` preservado.
- **Cotação assistida:** permanece contingência editorial/operacional, explicitamente distinta de busca ao vivo. Não habilitar disponibilidade live, emissão ou venda automatizada até direito contratual, sandbox, reprecificação, pós-venda e custo total zero serem comprovados.

## Fontes

- https://www.rexturadvance.com.br/plataformas-parceiras/
- https://www.rexturadvance.com.br/
- https://www.esferatur.com.br/
- https://wooba.travel/desenvolvedores/
- https://wooba-sandbox.travellink.com.br/
- https://developers.expediagroup.com/rapid/setup?locale=pt_BR
- https://marketing.orinter.com.br/quem-somos
- https://duffel.com/pricing
- https://duffel.com/docs/api/orders
- https://duffel.com/docs/api/order-cancellations
- https://duffel.com/docs/api/order-changes
- https://duffel.com/docs/api/refunds
- https://duffel.com/flights/order-management
- https://mystifly.com/
- https://mystifly.com/ssp-paas/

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

## Robot Bridge local · verificação C487 em 07/12/2026

- O contêiner `ang-connect-local` permaneceu `Up 45 hours`, restrito a `127.0.0.1:8088`; `/api/status` respondeu HTTP `200` e informou ANG Connect Local `1.0.1`.
- O código recuperado usa a rota WordPress `/wp-json/ang-connect-robot/v1/status` e o cabeçalho `X-ANG-ROBOT-TOKEN`. A chamada anônima ao WordPress respondeu HTTP `401`, o comportamento fail-closed esperado.
- A configuração sanitizada foi inspecionada somente por presença: URL WordPress e endpoint existem, mas `robot_token` está ausente (`token_present=false`, comprimento `0`). Nenhum valor de URL, endpoint privado ou segredo foi impresso.
- A rota de interface local correta é `/config`; `/api/config` não existe e respondeu `404`. Não foi aberto o corpo de `/config`, para evitar exposição acidental de campos sensíveis.
- Estado: `HOLD_TOKEN_NOT_CONFIGURED`. A integração ANG Connect → Robot Bridge não é PASS até provisionar a credencial já autorizada por canal seguro e concluir o teste autenticado, registrando apenas resposta sanitizada.
- Evidência local: matriz `ops/wordpress/homologacao-fornecedores-buscador-matriz-2026-12-10.json`, SHA-256 `9a84ff7c556a1b9d9dc7b1beb5ff7b364a2321abad7aaacfe0ad62619426b8a1`, `checked_at=2026-12-07T12:01:29-03:00`.

## Rollback

Versão imediatamente anterior ao C522 preservada no blob `79ef58dbcb98de7b288c09377fb8243fe7747e1e`. Em caso de regressão documental, restaurar esse blob em `staging`. Nenhum e-mail foi enviado, nenhuma credencial foi criada e nenhum teste de reserva foi executado.


## Verificação incremental C523 · 09/12/2026, 22h BRT

- **ANG Connect:** Docker Engine `29.10.1`; `ang-connect-local` em execução, `RestartCount=0`, política `unless-stopped` e bind exclusivo `127.0.0.1:8088`. Raiz e `/api/status` responderam HTTP 200.
- **Robot Bridge:** namespace respondeu HTTP 200 e `/status` anônimo HTTP 401, preservando fail-closed. A inspeção sanitizada confirmou `wordpress_url` e `robot_endpoint` presentes e `robot_token` ausente; nenhum valor foi exibido.
- **Home e superfícies restritas:** Home respondeu HTTP 503. `/nova-cotacao/`, `/console-cotacao-ang/` e `/area-restrita/` responderam HTTP 302 para login anônimo.
- **Contingência staging:** `ops/wordpress/home-cotacao-assistida.html` foi reforçado sem implantação em produção. O formulário agora declara explicitamente que não é busca ao vivo nem confirmação de reserva, inclui consentimento com Política de Privacidade, moeda BRL/USD, preferências sem dados de cartão/documentos, validação de datas e prévia no WhatsApp antes do envio.
- **Evidência Git:** commit `91c779750ca50b7808b1d41556b6265b7acaa722`; blob `0fe04b59e3a782eed22b0b67b7c1e2c3fddcfd97`. Read-back confirmou os marcadores de cotação assistida, consentimento, ausência de busca ao vivo e BRL/USD.
- **Estado:** `HOME_BUSCA_AO_VIVO=HOLD`, `ROBOT=HOLD_TOKEN_NOT_CONFIGURED`. A contingência permanece staging-only até teste controlado de recepção, proteção do fluxo e homologação WordPress; nenhuma reserva, emissão, e-mail ou contrato foi criado.


## Verificação incremental C524 · 09/12/2026, 23:07 BRT

- **ANG Connect:** o probe sanitizado confirmou Docker Engine `29.10.1`, contêiner `ang-connect-local` com `running=true`, `RestartCount=0`, política `unless-stopped` e bind local preservado. Raiz e `/api/status` responderam HTTP 200.
- **Robot Bridge:** namespace WordPress respondeu HTTP 200 e `/status` anônimo HTTP 401. Nenhum token ou valor de configuração foi lido. Não houve teste autenticado; `ROBOT=HOLD_TOKEN_NOT_CONFIGURED` permanece.
- **Home e superfícies restritas:** Home respondeu HTTP 503; `/nova-cotacao/`, `/console-cotacao-ang/` e `/area-restrita/` responderam HTTP 302 para anônimo. A manutenção e a proteção das superfícies foram preservadas.
- **Probe reproduzível:** adicionado `ops/integrations/ang-connect-health-check.ps1` na branch `staging`. O script gera somente JSON sanitizado com códigos HTTP, versão Docker e estado do contêiner; fixa `token_read=false` e `authenticated_robot_test_run=false`. SHA-256 local `c5f5401c6ca13bb3ca65bf913962e0a41bcde0e1f01987ba9744c719bc8690ae`; commit `9e4d13b0c9bf999449972e0e5cef3af5434dfdf1`.
- **Decisão fail-closed:** `HOME_BUSCA_AO_VIVO=HOLD`; cotação assistida permanece distinta de busca live. Nenhum contrato, custo, reserva, emissão, credencial ou mutação de produção foi criado.
