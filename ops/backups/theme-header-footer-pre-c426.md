# ANG C426 — Backup pré-mutação de header/footer do tema

- site: https://angtravelsolutions.com.br
- checked_at: 2026-11-27T11:08:00-03:00
- origem: WPVibe read_file (draft existente `ang-travel-solutions-wpvibe-draft`; não confirmado como tema ativo)
- rollback: restaurar os conteúdos abaixo ou restaurar o draft pelos conteúdos abaixo; nenhuma publicação live autorizada por este backup.

## header.php

```php
<?php defined( 'ABSPATH' ) || exit; ?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="skip-link" href="#main"><?php esc_html_e( 'Ir para o conteúdo', 'ang-travel-solutions' ); ?></a>
<header class="site-header" id="site-header">
	<div class="header-inner">
		<a class="brand" href="<?php echo esc_url( home_url( '/' ) ); ?>" aria-label="ANG Travel Solutions — Home">
			<span class="brand-approved-art" aria-hidden="true"></span>
			<span class="screen-reader-text">ANG Travel Solutions</span>
		</a>
		<button class="menu-toggle" aria-controls="primary-menu" aria-expanded="false"><span></span><span></span><span></span><span class="screen-reader-text"><?php esc_html_e( 'Menu', 'ang-travel-solutions' ); ?></span></button>
		<nav class="primary-nav" aria-label="<?php esc_attr_e( 'Navegação principal', 'ang-travel-solutions' ); ?>">
			<?php
			wp_nav_menu(
				array(
					'theme_location' => 'primary',
					'menu_id'        => 'primary-menu',
					'container'      => false,
					'fallback_cb'    => 'ang_default_menu',
				)
			);
			?>
		</nav>
		<a class="restricted-button" href="<?php echo esc_url( ang_page_url( 'area-restrita' ) ); ?>"><?php esc_html_e( 'Área Restrita', 'ang-travel-solutions' ); ?></a>
	</div>
</header>
<?php
function ang_default_menu(): void {
	$items = array(
		'Home'                    => '',
		'Quem Somos'              => 'quem-somos',
		'Serviços & Outsourcing'  => 'servicos-outsourcing',
		'Luxury Brazil'           => 'luxury-brazil',
		'Conteúdo Global'         => 'conteudo-global',
		'Sustentabilidade'        => 'sustentabilidade',
		'Seja Cliente'            => 'seja-cliente',
		'Blog & Tendências'       => 'blog-tendencias',
		'Fale Conosco'            => 'fale-conosco',
	);
	echo '<ul id="primary-menu">';
	foreach ( $items as $label => $slug ) {
		printf( '<li><a href="%s">%s</a></li>', esc_url( $slug ? ang_page_url( $slug ) : home_url( '/' ) ), esc_html( $label ) );
	}
	echo '<li><button class="language-switcher" aria-label="Selecionar idioma">PT ▾</button></li></ul>';
}
?>
```

## footer.php

```php
<?php defined( 'ABSPATH' ) || exit; ?>
<footer class="site-footer">
	<div class="footer-contact">
		<div class="footer-contact-heading"><p class="eyebrow">ONDE ESTAMOS</p><strong>Presença global. Atendimento humano.</strong><p>Coordenação digital e encontros presenciais mediante agendamento.</p></div>
		<address><strong>Campinas · Brasil</strong><br>Avenida Doutor José Bonifácio Coutinho Nogueira, 150 — Plaza, Térreo<br>Jardim Madalena · Campinas/SP · CEP 13091-611</address>
		<div class="footer-contact-actions">
			<a href="<?php echo esc_url( ang_page_url( 'fale-conosco' ) ); ?>">Abrir atendimento Concierge</a>
			<a href="<?php echo esc_url( ang_page_url( 'onde-estamos' ) ); ?>">Localidades e mapa</a>
		</div>
	</div>
	<div class="footer-bottom">© <?php echo esc_html( gmdate( 'Y' ) ); ?> ANG Group. Todos os direitos reservados. <a href="<?php echo esc_url( ang_page_url( 'privacidade' ) ); ?>">Privacidade</a> · <a href="<?php echo esc_url( ang_page_url( 'onde-estamos' ) ); ?>">Onde estamos</a> · <a href="<?php echo esc_url( ang_page_url( 'fale-conosco' ) ); ?>">Contato</a></div>
</footer>
<?php wp_footer(); ?>
</body>
</html>
```
