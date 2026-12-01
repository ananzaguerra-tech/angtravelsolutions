# ANG C433 — Auditoria do Bloco 74

- **Tema:** Cidades da cerâmica, museus de olaria e rotas do barro
- **Estado:** `PASS_EDITORIAL_DEDUPE` / `READY_REVIEW`
- **PUBLISHED:** `false`
- **checked_at:** `2026-12-01T12:05:00-03:00`
- **SHA-256:** `7af1ddd6e14608324cbf131ab958767701dc6c3988c73f6a827c2f0ccae70c89`

## Evidência

- 10 destinos/países, 120 eixos editoriais e 30 fontes oficiais/institucionais.
- Dedupe mestre v151, Drive, Item Register 881 e WP Export: zero colisões.
- CMS live não homologado por HTTP 503.
- Drive `1H_lSyQYKKNqoNe7kOeyy7C3oL7frImwgmWrQDyDagmQ`, revisão 1; readback 10 módulos/30 URLs.

## Gates

- `REAL_MEDIA_VERIFIED=false`
- `MASTER_LOGO_VERIFIED=false`
- `NO_DUPLICATE_PASS=true`
- `COPY_QA_PASS=true`
- Nenhuma publicação WordPress, social ou Google Business.

## Rollback

Enviar à lixeira apenas o documento Drive C433, reverter os dois commits de evidência e restaurar o mestre à v151.
