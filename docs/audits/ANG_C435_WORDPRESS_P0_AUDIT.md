# ANG Curadoria — C435 WordPress / Site P0 / Console

**checked_at:** 2026-12-01T17:00:26Z (2026-12-01T14:00:26-03:00)  
**modo:** rechecagem somente leitura; nenhuma mutação, publicação, importação, promoção de tema, envio de formulário ou alteração de configuração foi executada.  
**critério:** fail-closed. Nenhum item foi marcado como PASS, PUBLISHED, GO-LIVE ou 100% sem evidência objetiva.

## Resumo executivo

O canal WPVibe voltou a responder para o site **ANG TRAVEL SOLUTIONS** e confirmou acesso autenticado de leitura, porém limitado: o usuário conectado é administrador, mas `manage_options=false`, e a própria verificação da conexão informa que publicação e uploads não foram testados. A manutenção pública continua restrita à Home: `/` responde 503 com `noindex,nofollow,noarchive`, enquanto `/fale-conosco/` e `/acesso-ang/` respondem 200. As rotas restritas canônica e legada direcionam ao login e preservam `/area-restrita/` como destino.

O P0 não pode ser encerrado. O cabeçalho **ao vivo** ainda exibe o rótulo residual **“Área do Cliente”**, embora a cópia de tema em rascunho já contenha **“Área do Agente”**. A fonte ativa desse rótulo não pôde ser lida diretamente pelo conector atual, e não existe evidência de backup/diff/restore suficiente para promover o rascunho com segurança. A página 108 está publicada e renderiza as 14 cidades/países e o formulário seguro, mas o E2E do formulário não foi realizado. O Console continua sem prova de RBAC autenticado nem do fluxo completo de cotação entrada → cálculo/cotação → revisão → link protegido → PDF → persistência.

## EXECUTADO

### 1. WPVibe / site_info

- Site conectado: **ANG TRAVEL SOLUTIONS** — `https://angtravelsolutions.com.br`.
- Usuário conectado: `ananzaguerra`; papel informado: `administrator`.
- Capacidades observadas:
  - `manage_options=false`;
  - `edit_theme_options=true`;
  - `edit_posts=true`;
  - `publish_posts=true`;
  - `upload_files=true`;
  - `activate_plugins=true`.
- Ambiente reportado: WordPress `7.1.5`, PHP `8.3.37`, WPVibe `1.16.5`.
- Tema ativo: **ANG Travel Solutions**, stylesheet `ang-travel-solutions`, versão `1.8.4`.
- A conexão está marcada como limitada: **“Authenticated read only; publishing and uploads not tested”**.
- `site_info` respondeu com sucesso neste ciclo, confirmando que o canal de leitura voltou a funcionar; isso não comprova capacidade segura de mutação.

### 2. Estado público das rotas P0

| Rota | Resultado observado | Interpretação |
|---|---|---|
| `/` | HTTP 503; zero redirecionamentos; `noindex,nofollow,noarchive` | Home permanece em manutenção pública. |
| `/fale-conosco/` | HTTP 200; `index,follow` | Página pública acessível. |
| `/acesso-ang/` | HTTP 200; `noindex,nofollow` | Tela de acesso disponível e fora do índice. |
| `/area-restrita/` | 1 redirecionamento para `wp-login.php`, final HTTP 200, com `redirect_to=/area-restrita/` | Proteção de acesso anônimo ativa na rota canônica. |
| `/area-restrita-ang/` | 2 redirecionamentos; destino final de login preserva `/area-restrita/` | Legado normalizado para a rota canônica. |

Não foi observada manutenção site-wide: o plugin ativo `ang-home-maintenance` explica a indisponibilidade seletiva da Home, enquanto as demais rotas verificadas continuam acessíveis.

### 3. Cabeçalho e nomenclatura

- O HTML renderizado ao vivo em `/fale-conosco/` contém:
  - item de menu **“Área Restrita”** apontando para `/area-restrita/`;
  - botão `.restricted-button` com o rótulo residual **“Área do Cliente”**, também apontando para `/area-restrita/`.
- A busca de arquivos no tema encontrou, na cópia de tema em rascunho, `header.php` com o rótulo **“Área do Agente”**.
- O tema em rascunho identificado é `ang-travel-solutions-wpvibe-draft`; quando existe rascunho, a busca do WPVibe inspeciona essa cópia, não necessariamente os arquivos ativos.
- Conclusão objetiva: **rascunho corrigido ≠ produção corrigida**. O rótulo ao vivo ainda não foi normalizado, e sua fonte ativa não foi diretamente acessível neste ciclo.

### 4. Página 108 — Fale Conosco

- REST: página `108`, status `publish`, slug `fale-conosco`.
- O HTML renderizado apresenta 14 localidades:
  1. Campinas · Brasil
  2. Americana · Brasil
  3. São Paulo · Brasil
  4. Rio de Janeiro · Brasil
  5. Florianópolis · Brasil
  6. Fortaleza · Brasil
  7. New York · United States
  8. Miami · United States
  9. Lisboa · Portugal
  10. Luxembourg · Luxembourg
  11. Dubai · United Arab Emirates
  12. Johannesburg · South Africa
  13. Shanghai · China
  14. Brisbane · Australia
- Não foram encontrados no conteúdo armazenado os rótulos legados `Local de referência`, `Endereço institucional`, `Cidade de atendimento` nem `data-map-address`.
- O formulário renderizado contém ação `admin-post.php`, `action=ang_secure_form`, `type=contact`, nonce, honeypot `ang_website`, consentimento LGPD e alerta para não enviar senhas, cartões ou documentos.
- O conteúdo REST da página 108 não contém `ang-secure-form` nem `ang_form_type`; o formulário é injetado em tempo de renderização pelo componente ativo **ANG Secure Forms**, e não está persistido diretamente no corpo da página.

### 5. Plugins e manutenção

Leitura REST confirmou como ativos, entre outros: `ang-home-maintenance` `1.0.0`, `ang-launch-quality` `1.0.0`, `ang-multichannel-portal` `1.0.3`, `ang-portal-bridge` `1.1.1`, `ang-quote-engine` `1.0.0`, `ang-secure-forms` `1.0.0`, `ang-seo-sedes` `1.0.0`, `ang-enterprise-suite` `2.14.1`, LiteSpeed Cache `7.9.4`, Vibe AI `1.16.5` e Yoast `28.9`.

`ang-manutencao-premium` e `wp-maintenance-mode` estão inativos. Não foi detectado plugin de manutenção geral ativo entre os componentes inventariados.

### 6. Console / Área Restrita

- Página REST `2109`, slug `area-restrita`, publicada e protegida para acesso anônimo.
- O próprio conteúdo administrativo da página classifica a maioria dos módulos como **Homologação** ou **E2E pendente**, inclusive:
  - Concierge, Consular, Quote Engine, Reservas & Emissão e Clientes & Agências: E2E pendente;
  - Academy e Intranet: homologação, com indicação de shortcode sem implementação ativa;
  - Hotelaria, Fornecedores, Biblioteca Premium, Serviços terrestres, Salas VIP, White Label, Certificações, Novidades, Proposal Studio, Relatórios, Financeiro, Condições, Promoções, Benefits, Meu Perfil, RBAC e Suporte: homologação;
  - Wooba, Infotravel/Orinter e Sabre: homologação.
- Links públicos explicitamente observados no conteúdo: `/curadoria-global/`, `/revista-ang/`, `/area-do-agente/` e `/privacidade/`.
- A proteção anônima e a normalização da URL legada funcionam, mas não substituem evidência de login autenticado, RBAC por papel, acesso efetivo a cada módulo ou persistência transacional.

## EVIDÊNCIA

- WPVibe `list_sites` e `site_info`: conexão de leitura, tema, versões, capacidades e `manage_options=false`.
- HTTP/cabeçalhos públicos das cinco rotas P0, incluindo cadeia de redirecionamentos das rotas restritas.
- HTML renderizado de `/fale-conosco/` e `/acesso-ang/`.
- REST WordPress para páginas 108 e 2109 e para inventário de plugins.
- Busca de arquivos do tema em rascunho para o rótulo “Área do Agente”.
- Busca no conteúdo da página 108 para remoção dos rótulos legados e presença das localidades.

## URL / ID / COMMIT

- Site: `https://angtravelsolutions.com.br`
- Página 108: `https://angtravelsolutions.com.br/fale-conosco/`
- Acesso: `https://angtravelsolutions.com.br/acesso-ang/`
- Área Restrita canônica: `https://angtravelsolutions.com.br/area-restrita/`
- Área Restrita legada: `https://angtravelsolutions.com.br/area-restrita-ang/`
- Página REST do Console: ID `2109`, slug `area-restrita`
- Tema ativo: `ang-travel-solutions` `1.8.4`
- Tema em rascunho: `ang-travel-solutions-wpvibe-draft`
- Commit: não criado por esta frente; auditoria somente leitura e arquivo destinado à consolidação do ciclo C435.

## NÃO FEITO

- Não houve envio do formulário Fale Conosco.
- Não houve login real nem teste com papéis distintos.
- Não houve abertura autenticada de todos os módulos.
- Não houve cotação ponta a ponta, geração de link protegido, PDF ou verificação de persistência.
- Não houve leitura direta do `header.php` do tema ativo.
- Não houve promoção do tema em rascunho, limpeza de cache, alteração de plugin, página ou configuração.
- Não houve teste de publicação/upload, pois a conexão está explicitamente classificada como somente leitura/limitada.

## MOTIVO

O escopo do ciclo foi de rechecagem somente leitura. Os gates ausentes exigem sessão autenticada adequada, execução transacional ou capacidade de leitura/mutação que o conector atual não comprovou. Repetir auditorias já fechadas sem novo sinal não produziria evidência adicional.

## BLOQUEIO

1. `manage_options=false`, apesar do papel reportado como administrador.
2. O conector informa acesso autenticado somente leitura; publicação e uploads não foram testados.
3. A versão atual do canal WPVibe não permitiu leitura direta dos arquivos ativos solicitados; as tentativas retornaram `INVALID_ARGUMENT`.
4. A busca de tema aponta para o rascunho quando ele existe; por isso, não prova o conteúdo do tema ativo.
5. Não há, neste ciclo, evidência verificável de backup do tema ativo, diff completo, procedimento de restauração ou promoção segura.
6. Não há sessão autenticada de teste com os papéis necessários para RBAC e módulos.
7. Não há cliente/cotação de teste autorizados e evidência de E2E transacional.

## SOLUÇÃO TENTADA

- Foi usado o canal REST público/autenticado de leitura como fallback para páginas e plugins.
- A verificação de rotas foi feita por HTTP, sem acionar formulários ou criar dados.
- A diferença entre rascunho e produção foi reconciliada comparando o HTML ao vivo com a busca do tema em rascunho.
- A proteção das rotas foi validada até a tela de login, sem tentar contornar autenticação.
- O WP-CLI foi tentado em modo de leitura, mas as chamadas retornaram `INVALID_ARGUMENT`; o inventário necessário foi obtido pelo REST disponível.

## AÇÃO HUMANA MÍNIMA

1. Fornecer/autorizar uma sessão de teste autenticada com papéis representativos (agente, operacional e administrador) para RBAC e módulos.
2. Restaurar ao conector a capacidade estritamente necessária de inspecionar o tema ativo e, somente depois de backup/diff/rollback aprovados, promover a correção já presente no rascunho para trocar “Área do Cliente” por “Área do Agente”.
3. Autorizar uma cotação de teste não comercial, com dados sintéticos, para validar entrada → cálculo/cotação → revisão → link protegido → PDF → persistência.
4. Autorizar um envio de formulário sintético para comprovar sucesso, erro, antispam e entrega, sem usar dados reais sensíveis.

## PRÓXIMA AÇÃO

- Revalidar o HTML ao vivo após eventual promoção segura do tema e registrar ID/commit/revisão objetiva.
- Executar a matriz RBAC e o E2E completo do Console quando houver sessão autorizada.
- Executar o E2E do formulário seguro com payload sintético autorizado e registrar a evidência de recebimento/entrega.
- Manter a Home em manutenção até os P0 terem prova objetiva; não marcar Console PASS antes da cotação completa e persistida.

## ROLLBACK

Nenhuma mutação foi realizada, portanto não há rollback deste ciclo. Para uma futura promoção do tema, o rollback mínimo deve ser: backup verificável do tema ativo e configuração relevante, diff revisado, identificação da revisão anterior, teste em cópia isolada, promoção controlada e restauração imediata da revisão anterior se o rótulo, menu, cache ou rotas divergirem.

## Lacunas de acesso conciliadas

| Fonte/área | Estado neste ciclo | Lacuna remanescente |
|---|---|---|
| WPVibe `site_info` | Acessível | Somente leitura; publicação/upload não comprovados. |
| REST páginas/plugins | Acessível | Não comprova comportamento autenticado ou transacional. |
| HTML público | Acessível nas rotas verificadas | Home em 503 por manutenção; conteúdo autenticado não acessível. |
| Tema em rascunho | Pesquisável | Não equivale ao tema ativo e não deve ser promovido sem backup/diff/rollback. |
| Tema ativo — fonte | Não acessível diretamente | Rótulo ativo só pôde ser provado pelo HTML renderizado. |
| WP-CLI | Listado, porém chamadas falharam | `INVALID_ARGUMENT` no conector atual; fallback REST utilizado. |
| Console autenticado/RBAC | Não acessível | Sessões/papéis de teste necessários. |
| E2E de cotação | Não executado | Dados sintéticos e autorização de transação de teste necessários. |
| Secure Forms E2E | Não executado | Envio sintético autorizado e evidência de entrega necessários. |

