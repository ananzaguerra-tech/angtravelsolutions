# ANG C432 — WordPress/P0 (somente leitura)

**checked_at:** 2026-12-01T11:08:00-03:00  
**site:** https://angtravelsolutions.com.br  
**mutação:** nenhuma

## Estado de conexão e tema

- WPVibe site: `ANG TRAVEL SOLUTIONS`, URL canônica `https://angtravelsolutions.com.br`.
- Conexão: `limited`, leitura autenticada; usuário `ananzaguerra`, role `administrator`.
- Capabilities: `manage_options=false`, `edit_theme_options=true`, `publish_posts=true`, `upload_files=true`, `activate_plugins=true`.
- WordPress 7.1.5; PHP 8.3.37; WPVibe 1.16.5.
- Tema ativo: `ang-travel-solutions`, ANG Travel Solutions 1.8.4.
- Tema de rascunho `ang-travel-solutions-wpvibe-draft` continua instalado.
- Promoção do draft não foi tentada: não há `manage_options` nem backup/diff novo do tema ativo nesta rodada.

## Manutenção pública / HTTP 503

- A abertura pública anônima da Home retornou HTTP 503 Service Unavailable.
- A renderização explícita da Home contém `robots=noindex,nofollow,noarchive`, título `ANG TRAVEL SOLUTIONS — Em atualização` e a mensagem “Uma nova experiência está chegando”.
- Plugin `ang-home-maintenance/ang-home-maintenance` está `active`, versão 1.0.0.
- `ang-manutencao-premium` e `wp-maintenance-mode` estão `inactive`.
- A manutenção é **somente da Home**, não site-wide: `/fale-conosco/` renderizou a página pública normal com `index, follow` e conteúdo integral. Portanto `PUBLIC_MAINTENANCE_SITEWIDE=false`.
- Paliativa segura identificada: manter o plugin atual sem mudança e somente ampliar o escopo após backup do plugin/configuração, aprovação do diff e confirmação de exceções necessárias para login/REST/webhooks. Nenhuma ativação/desativação foi executada.

## Página 108 — conteúdo autenticado

- Página 108 `fale-conosco`, status `publish`, modificada em 2026-11-27 11:09:25.
- Conteúdo possui 14 entradas `Cidade · País` e zero atributos `data-map-address`.
- Rótulos vetados “Local de referência”, “Endereço institucional”, “Cidade de atendimento” e “Cidade de atendimento Business & MICE”: zero no conteúdo salvo.
- Secure Form preserva `admin-post.php`, action `ang_secure_form`, nonce, timestamp, honeypot e consentimento.
- Nota de privacidade aponta para `/politica-de-privacidade/`.
- O formulário não foi submetido; entrega, sucesso/erro, CRM/protocolo e antispam E2E continuam não comprovados.

## Login, normalização e rotas protegidas

- Página 153423 `/acesso-ang/`, status `publish`, apresenta Portal do Agente e `redirect_to=/area-restrita/` no conteúdo salvo.
- `/area-restrita/` entrega a tela de login WordPress para visitante sem sessão.
- `/area-restrita-ang/` também entrega login e referencia o alvo canônico `/area-restrita/`.
- `/area-do-agente/`, `/nova-cotacao/` e `/console-cotacao-ang/` entregam a tela de login para visitante sem sessão.
- A página CMS 2109 descreve 35 módulos; Quote Engine, Concierge, Reservas/Emissão e Clientes/Agências permanecem explicitamente `E2E pendente` ou em homologação.

## Bloqueios

- `PUBLIC_MAINTENANCE_SITEWIDE=false` — Home 503, páginas internas públicas continuam acessíveis.
- `ACTIVE_THEME_PROMOTION_MANAGE_OPTIONS_REQUIRED`.
- `FORM_E2E_UNVERIFIED`.
- `CONSOLE_QUOTE_E2E_UNVERIFIED`.

## Ação humana mínima

- Conceder `manage_options` ou reconectar WPVibe com escopo administrativo completo.
- Antes de ampliar manutenção ou promover o draft: capturar backup integral e diff do plugin/tema ativo; definir exceções para `/acesso-ang/`, `/wp-login.php`, REST e webhooks essenciais.
- Disponibilizar inbox/CRM de teste e usuário agente controlado para formulário e cotação E2E.

## Rollback

- Nenhum rollback C432 necessário: nenhuma configuração, tema, plugin, página ou cache foi alterado.
