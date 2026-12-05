# Portal ANG em 5 de dezembro de 2026

## Alterações verificadas no WordPress

| Página | Alteração publicada | Conferência |
| --- | --- | --- |
| Acesso ANG, 153423 | Adicionado link de recuperação de senha do WordPress. | Revisão anterior 153719 confere com o conteúdo prévio. Releitura confirmou o link, o formulário e o acesso à ajuda. O destino apresenta o formulário nativo de recuperação. |
| Área Restrita, 2109 | O cartão 17 abre o Console de Cotação e identifica o atendimento pela equipe ANG. | Releitura confirmou o estado publicado e o link para /console-cotacao-ang/. |
| Console de Cotação, 57676 | Orientações para o pedido e botão para /fale-conosco/#ang-form. | Releitura confirmou o estado publicado, o link e a indicação de que o orçamento automático e o PDF estão em homologação. |

## Teste de atendimento

O formulário público recusou a submissão com os campos obrigatórios vazios. O servidor retornou HTTP 303 para a mensagem de erro e a página seguinte retornou HTTP 200 com o alerta e a âncora corretos.

Uma única submissão válida com os dados de teste da própria empresa e consentimento marcado retornou HTTP 303 para a confirmação de sucesso. A página seguinte retornou HTTP 200 e exibiu a confirmação junto ao formulário. O recebimento foi verificado na caixa de entrada da ANG pelo identificador de correlação enviado no corpo. Não foram utilizadas informações de clientes. Referência interna do teste: ANG-QA-20261205-PORTAL-1219.

## Cobertura restante

A autenticação com perfil de agência, a segregação entre agências, a geração de orçamento com valor real, o link seguro, a exportação em PDF e o encaminhamento ao CRM exigem demonstração específica. O recebimento de e-mail cobre a solicitação de cotação assistida. A Home permanece em manutenção.
