# ANG C434 — WordPress P0 / Console (auditoria somente leitura)

**checked_at:** 2026-12-01 13:02 BRT  
**escopo:** `/`, `/fale-conosco/`, `/acesso-ang/`, `/area-restrita/`, `/area-restrita-ang/` e REST público dos IDs 108, 153423 e 2109.  
**regra:** fail-closed; nenhuma alteração em produção e nenhum `P0 PASS`/`Console PASS` declarado.

## EXECUTADO

- Requisições anônimas sem cookies às cinco rotas solicitadas, preservando headers e corpo para inspeção local.
- Leitura pública da REST API para páginas 108 (`fale-conosco`), 153423 (`acesso-ang`) e 2109 (`area-restrita`).
- Verificação de status HTTP, cadeia de redirects, meta robots/canonical, destino do login e nomenclatura residual do header.
- Verificação textual dos módulos expostos no conteúdo salvo da página 2109.

## EVIDÊNCIA

| Rota | Resultado observado | Indexabilidade / destino |
|---|---|---|
| `/` | HTTP 503 | `X-Robots-Tag: noindex, nofollow, noarchive`; meta robots equivalente; `Retry-After: 3600` |
| `/fale-conosco/` | HTTP 200, WP ID 108 `publish`, modificado 2026-11-27 11:09:25 | `index, follow`; canonical próprio. Portanto a manutenção continua **não site-wide** |
| `/acesso-ang/` | HTTP 200, WP ID 153423 `publish` | `noindex, nofollow`; formulário POST `/wp-login.php`; `redirect_to=/area-restrita/` |
| `/area-restrita/` | HTTP 302 para login | `wp-login.php?redirect_to=.../area-restrita/&reauth=1` |
| `/area-restrita-ang/` | HTTP 301 por `ANG Portal Bridge` | normaliza para `/area-restrita/`; cadeia completa: 2 redirects e login HTTP 200 |

- Tema live identificado em `wp-content/themes/ang-travel-solutions`; CSS `theme.css?ver=1.8.4`.
- **Nomenclatura residual confirmada na camada geradora do header live:** menu usa `Área Restrita`, mas o botão adjacente ainda renderiza `Área do Cliente`, ambos apontando para `/area-restrita/`. A ocorrência está presente tanto em `/fale-conosco/` quanto em `/acesso-ang/`; não pertence ao conteúdo REST dessas páginas.
- Página 108 mantém Secure Form com `action=ang_secure_form`, nonce `ang_secure_form_nonce`, honeypot `ang_website`, consentimento e aviso de não enviar segredos.
- Página 2109: `publish`, modificada 2026-10-30 23:05:04; conteúdo salvo menciona Biblioteca, Hotelaria, Curadoria, Relatórios, Financeiro, Perfil, Condições, Intranet, Promoções, Academy e Wooba, mas também explicita `Homologação` e `E2E pendente`. Não se localizou prova pública nova de Zendesk nem de cotação ponta a ponta.

## URL / ID / COMMIT

- Home: `https://angtravelsolutions.com.br/`
- Contato: `https://angtravelsolutions.com.br/fale-conosco/` — WP ID 108
- Login: `https://angtravelsolutions.com.br/acesso-ang/` — WP ID 153423
- Área Restrita: `https://angtravelsolutions.com.br/area-restrita/` — WP ID 2109
- Legado normalizado: `https://angtravelsolutions.com.br/area-restrita-ang/`
- Commit: pendente de consolidação pelo agente raiz.

## NÃO FEITO

- Não removida a manutenção; não promovido tema/draft; não alterado header.
- Não executados login real, RBAC, Secure Forms submit, Zendesk, Wooba, Academy nem Console autenticado.
- Não executada cotação E2E entrada → cálculo/cotação → revisão → link protegido → PDF → persistência.

## MOTIVO

- Este subciclo é somente leitura. Os testes autenticados exigem sessão/perfil de teste e evidências de integração; a alteração do header exige backup/diff/rollback do tema ativo.

## BLOQUEIO

- `WORDPRESS_P0_HOLD`: manutenção limitada à Home; `/fale-conosco/` permanece indexável.
- `CONSOLE_HOLD`: ausência de prova E2E completa e de validação autenticada de RBAC/módulos.
- `NAMING_HOLD`: rótulo residual `Área do Cliente` confirmado no header live, embora o destino já seja canônico.

## SOLUÇÃO TENTADA

- Revalidação direta de todas as rotas, REST público e cadeia completa do legado; o paliativo `/area-restrita-ang/` continua normalizando corretamente sem expor o dashboard.

## AÇÃO HUMANA MÍNIMA

- Disponibilizar janela autenticada controlada com backup/diff do tema ativo e perfil de teste representativo para corrigir o rótulo gerado pelo header e executar o E2E completo; manter allowlist de login/REST/webhooks durante manutenção global.

## PRÓXIMA AÇÃO

1. Capturar backup integral e diff de `ang-travel-solutions` v1.8.4.
2. Corrigir somente o gerador do botão `Área do Cliente` para `Área Restrita`, preservar URL `/area-restrita/` e validar anonimamente.
3. Configurar manutenção site-wide com exceções mínimas e confirmar 503 + noindex em Home e contato.
4. Com usuário de teste, validar login, RBAC, todos os módulos e cotação E2E até PDF e persistência.

## ROLLBACK

- Nenhuma mutação neste ciclo. Em ciclo de correção, restaurar snapshot/diff do tema e configuração anterior de manutenção se qualquer rota de login, REST ou webhook essencial falhar.
