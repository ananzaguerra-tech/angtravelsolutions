# ANG C433 — WordPress / P0 — Auditoria read-only

- `checked_at`: `2026-12-01T15:05:21Z`
- `status`: `HOME_MAINTENANCE_503_CONFIRMED__PUBLIC_MAINTENANCE_SITEWIDE_FALSE__PAGE108_CMS_CLEAN__ROUTES_PROTECTED__MANAGE_OPTIONS_FALSE__NO_PRODUCTION_MUTATION`
- `scope`: continuação incremental do C432, sem reiniciar a frente.

## EXECUTADO

- Revalidada a Home pública: resposta HTTP `503 Service Unavailable`; HTML de manutenção contém `noindex,nofollow,noarchive`, título `ANG TRAVEL SOLUTIONS — Em atualização` e mensagem `Uma nova experiência está chegando.`
- Revalidado `/fale-conosco/`: segue público, HTTP renderizável fora da manutenção, com `robots=index, follow` e canonical próprio; portanto a manutenção não está aplicada site-wide.
- Auditada via WordPress REST a página `108` (`/fale-conosco/`), publicada: 14 localidades visíveis; zero ocorrências de `data-map-address` e dos rótulos proibidos; Secure Form, nonce, honeypot e link de privacidade presentes.
- Auditada via WordPress REST a página `153423` (`/acesso-ang/`): formulário de login com `redirect_to=/area-restrita/`.
- Auditada a página `2109` (`/area-restrita/`): dashboard existe, mas mantém módulos explicitamente em homologação/E2E pendente; não se declarou Console PASS.
- Revalidadas anonimamente as proteções de `/area-restrita/`, `/area-restrita-ang/`, `/area-do-agente/`, `/nova-cotacao/` e `/console-cotacao-ang/`: todas entregam tela de login; o redirect aponta para `/area-restrita/`.
- Revalidada a conexão WPVibe: usuário `ananzaguerra` aparece como administrador, porém `manage_options=false`; conexão `limited`, com escopo autenticado read-only e publicação/upload não testados.
- Tentada inspeção segura por WP-CLI (`maintenance-mode status`, `plugin list`, `theme list` e `help maintenance-mode`); o conector retornou `INVALID_ARGUMENT` em todas. Tentada leitura de `wp-content`; não suportada pelo plugin WPVibe `1.16.5` no estado atual.
- Procurado no repositório GitHub `ananzaguerra-tech/angtravelsolutions` um rollback/source auditável para `ang-home-maintenance`, a frase da manutenção e `template_redirect maintenance`; nenhuma ocorrência foi encontrada na branch padrão.

## EVIDÊNCIA

- Home pública: HTTP `503`; meta robots de manutenção e conteúdo de indisponibilidade confirmados.
- `/fale-conosco/`: meta robots `index, follow, max-image-preview:large...`; canonical `https://angtravelsolutions.com.br/fale-conosco/`.
- REST página `108`: `status=publish`, `slug=fale-conosco`, link canônico correto, 14 localidades, `ang-secure-form`, action `ang_secure_form`, nonce `ang_secure_form_nonce`, honeypot `ang_website`, política `/politica-de-privacidade/`.
- REST página `153423`: campo oculto `redirect_to=/area-restrita/`.
- REST página `2109`: painel de 35 módulos; Cotação E2E, Concierge E2E e RBAC ainda não homologados.
- WPVibe/site info: WordPress `7.1.5`, PHP `8.3.37`, plugin WPVibe `1.16.5`, tema ativo `ang-travel-solutions` `1.8.4`, `manage_options=false`, connection state `limited`.

## URL / ID / COMMIT

- Home: `https://angtravelsolutions.com.br/`
- Página 108: `https://angtravelsolutions.com.br/fale-conosco/` — WP ID `108`
- Acesso: `https://angtravelsolutions.com.br/acesso-ang/` — WP ID `153423`
- Área restrita: `https://angtravelsolutions.com.br/area-restrita/` — WP ID `2109`
- Redirect legado protegido: `https://angtravelsolutions.com.br/area-restrita-ang/`
- Repositório de auditoria: `ananzaguerra-tech/angtravelsolutions`
- Commit inicial da auditoria: `a2d64415b822ae96bd01d70915c684a9a907ea18`.

## NÃO FEITO

- Não foi ativado, desativado ou reconfigurado nenhum plugin/tema de manutenção.
- Não foi editada nenhuma página, opção, capability, redirect ou proteção em produção.
- Não foi submetido o Secure Form; o E2E entrada→persistência→notificação permanece não verificado.
- Não foi declarado `P0 PASS`, `Console PASS`, `GO-LIVE` ou manutenção site-wide.

## MOTIVO

- Corrigir manutenção site-wide exige acesso às opções ou ao código ativo. A sessão atual não possui `manage_options`, está em estado `limited` e não oferece leitura/backup confiável da configuração/fonte ativa.
- Ativação cega de `ang-manutencao-premium` ou `wp-maintenance-mode` pode interromper login/admin, REST, WPVibe, n8n, webhooks ou Meta sem rollback demonstrável.

## BLOQUEIO

- Gate técnico/humano mínimo: conta WordPress com `manage_options` e meio verificável de backup/diff/restore da configuração ou plugin responsável pela manutenção.
- Gate de validação: janela de teste anônimo e autenticado para confirmar allowlist de `/wp-login.php`, `/wp-admin/`, REST/API e webhooks necessários.

## SOLUÇÃO TENTADA

- Auditoria pública e REST read-only.
- Inspeção WPVibe de capabilities, plugins/temas declarados e tentativas de WP-CLI/listagem de arquivos.
- Busca de código/rollback no GitHub por slug, mensagem pública e hook de manutenção; sem resultados.
- Avaliada paliativa reversível: aplicar manutenção global no hook/camada já existente somente depois de backup/diff, com allowlist explícita para administração e integrações críticas e smoke tests imediatos.

## AÇÃO HUMANA MÍNIMA

1. Conceder temporariamente `manage_options` ao usuário técnico ou fornecer sessão administrativa equivalente.
2. Confirmar/gerar backup exportável do plugin/configuração de manutenção e indicar o mecanismo de restore.
3. Autorizar uma janela curta para aplicar o escopo site-wide e testar anonimamente Home, página 108, `/acesso-ang/`, rotas protegidas, REST e webhooks; revogar o acesso elevado ao terminar.

## PRÓXIMA AÇÃO

- Com os gates acima: capturar backup e diff; identificar o único mecanismo ativo de manutenção; configurar escopo global com allowlist mínima; validar `503` + `noindex` em Home e `/fale-conosco/`; validar login/redirect/proteções e integrações; registrar hashes/configuração e evidências. Até isso ocorrer, manter o estado atual como `P0 HOLD` sem mutação insegura.

## ROLLBACK

- Produção: não aplicável neste ciclo, pois nenhuma mutação foi feita.
- Plano para a correção futura: restaurar a configuração/plugin a partir do backup capturado antes da mudança; limpar cache/CDN; repetir smoke tests públicos e autenticados; se qualquer login/API/webhook falhar, reverter imediatamente e manter somente a Home em manutenção enquanto a causa é isolada.
