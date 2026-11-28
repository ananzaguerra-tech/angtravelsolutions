# ANG C428 — Auditoria do Bloco 71

- **Bloco:** Patrimônio Industrial, Mineiro e Cidades do Trabalho
- **Estado:** `PASS_EDITORIAL_DEDUPE` / `READY_REVIEW`
- **PUBLISHED:** `false`
- **checked_at:** `2026-11-27T22:05:00-03:00`
- **SHA-256:** `43f8d9116e9ee07cda61a25606a5fb3dc85e8a6a0ac9f37583f7cff4ca851880`

## Evidência objetiva

- Arquivo-fonte validado: 10 módulos, 120 eixos editoriais e 30 URLs de fontes oficiais.
- Readback no Google Docs confirmou 10 módulos e 30 URLs; revisão Drive `1`.
- Documento: https://docs.google.com/document/d/1itXbwJwPzjptZL5BK39aJnrxO_E-TsNgwqDau8tX9JY/edit
- Dedupe contra relatório mestre v146, Item Register, WP Export e Drive: `PASS`.
- Banská Štiavnica foi descartada após colisão no Drive; não entrou no bloco.

## Gates fail-closed

- `REAL_MEDIA_VERIFIED=false`
- `MASTER_LOGO_VERIFIED=false`
- `NO_DUPLICATE_PASS=true`
- `COPY_QA_PASS=true`
- Publicação em site, redes ou Google Business: **não executada**.

## Rollback

Enviar à lixeira apenas o documento Drive C428 e reverter os dois commits de evidência C428. Não alterar blocos anteriores nem conteúdo WordPress ao vivo.
