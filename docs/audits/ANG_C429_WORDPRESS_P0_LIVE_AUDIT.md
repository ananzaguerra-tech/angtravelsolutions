# ANG C429 — WordPress P0 live vs draft

**Checked_at:** 2026-11-27T23:08:00-03:00  
**Regime:** fail-closed; inspeção pública e conectores read-only; nenhuma publicação/ativação.

## Estado público confirmado em navegador anônimo

- `/fale-conosco/` live ainda usa `theme.css?ver=1.8.4`.
- Header live: `Área do Cliente` → `/area-restrita/`.
- Footer live: `Campinas · Brasil` + Avenida Doutor José Bonifácio Coutinho Nogueira, 150 + Jardim Madalena/CEP.
- Eyebrow `CONCIERGE ANG`: `rgb(224, 184, 95)`; links do rodapé: mesma cor, `text-decoration: none`.
- Lighthouse live/mobile: Performance 99, Accessibility 91, Best Practices 100, SEO 100; LCP 1,7 s, CLS 0,003, TBT 0 ms, FCP 1,7 s.
- Issues live: `color-contrast` e `link-in-text-block`.

## Draft revalidado

- Preview tokenizado existe e mantém `Área do Agente`, footer `Campinas · Brasil` sem endereço, contraste 7,160:1 e links sublinhados.
- Evidência C428 do preview: Accessibility 100/100, sem issues.
- Formulário preserva `admin-post.php`, action `ang_secure_form`, nonce, honeypot e consentimento; Política de Privacidade aponta para `/politica-de-privacidade/`.

## Login, redirects e proteção anônima

- `/acesso-ang/`: página pública de login; seu campo `redirect_to` permanece `/area-restrita/`.
- `/area-restrita/`: redireciona a `wp-login.php` com retorno para `/area-restrita/`.
- `/area-restrita-ang/`: normaliza ao mesmo login/retorno de `/area-restrita/`.
- `/area-do-agente/`, `/nova-cotacao/` e `/console-cotacao-ang/`: protegidos; cada rota retorna ao login com seu próprio `redirect_to`.
- Proteção anônima: PASS; RBAC autenticado e cotação E2E: não testados.

## Permissão e promoção

- WPVibe 1.16.5; conexão `limited`, read-only verificada.
- Usuária conectada tem role `administrator`, mas `manage_options=false`; `edit_theme_options=true`.
- Tema ativo: `ang-travel-solutions` v1.8.4; draft: `ang-travel-solutions-wpvibe-draft`.
- A ferramenta de promoção documenta backup automático do tema live, porém a autoridade administrativa necessária continua ausente. Sem comprovação de write/publish, a promoção não foi tentada.

## Evidência anterior preservada

- Backup `theme.css`: `77e821cad897d8ffac8c0f70d616a4c2d3c8c9ce`.
- Backup `functions.php`: `25a7866ca53d6722441a2cf242381e0d97f39dce`.
- Diff/auditoria/rollback C428: `f78a7785ec667bd7b149475c9a1be48d4819e706`.

## Bloqueio e ação humana mínima

- Bloqueio: `ACTIVE_THEME_PROMOTION_MANAGE_OPTIONS_REQUIRED`.
- Ação mínima: reconectar WPVibe com `manage_options=true` ou restaurar essa capability para a sessão conectada; então publicar o draft, capturar o backup retornado, limpar cache e repetir readback público + Lighthouse.

## Rollback

- Nenhuma mutação C429: rollback não necessário.
- Se a promoção futura ocorrer, usar o backup retornado por `publish_draft_theme`/`theme restore-backup <slug>` e revalidar produção anônima.
