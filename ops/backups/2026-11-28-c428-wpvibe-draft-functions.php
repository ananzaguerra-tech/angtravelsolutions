<?php
/**
 * ANG Travel Solutions theme.
 *
 * @package ANG_Travel_Solutions
 */

defined( 'ABSPATH' ) || exit;

define( 'ANG_THEME_VERSION', '1.8.4' );

add_action(
	'wp_head',
	static function (): void {
		?>
		<style id="ang-critical-visual-fixes">
			html body .site-header#site-header{background:rgba(5,10,14,.2)!important;backdrop-filter:blur(16px) saturate(125%);-webkit-backdrop-filter:blur(16px) saturate(125%);border-bottom:1px solid rgba(224,184,95,.26);color:#fff!important}
			html body .site-header#site-header.scrolled{background:rgba(5,8,12,.84)!important}
			html body .site-header#site-header .header-inner{background:transparent!important}
			html body .site-header#site-header .menu-toggle{background:transparent!important;border:0!important;box-shadow:none!important;color:#fff!important;padding:.5rem!important}
			html body .site-header#site-header .menu-toggle span:not(.screen-reader-text){background:#fff!important}
			html body.home main#main section.hero .hero-content h1{color:#fff!important}
			html body.home main#main section.hero .hero-content>p{color:#ddd!important}
		</style>
		<?php
	},
	PHP_INT_MAX
);

add_filter(
	'wp_nav_menu_objects',
	static function ( array $items, object $args ): array {
		if ( 'primary' !== ( $args->theme_location ?? '' ) ) {
			return $items;
		}
		$seen = array();
		return array_values(
			array_filter(
				$items,
				static function ( object $item ) use ( &$seen ): bool {
					$key = untrailingslashit( strtolower( (string) $item->url ) );
					if ( isset( $seen[ $key ] ) ) {
						return false;
					}
					$seen[ $key ] = true;
					return true;
				}
			)
		);
	},
	20,
	2
);

add_action(
	'after_setup_theme',
	static function (): void {
		load_theme_textdomain( 'ang-travel-solutions', get_template_directory() . '/languages' );
		add_theme_support( 'title-tag' );
		add_theme_support( 'post-thumbnails' );
		add_theme_support( 'custom-logo', array( 'height' => 90, 'width' => 360, 'flex-height' => true, 'flex-width' => true ) );
		add_theme_support( 'html5', array( 'search-form', 'gallery', 'caption', 'style', 'script' ) );
		add_theme_support( 'responsive-embeds' );
		add_theme_support( 'align-wide' );
		register_nav_menus(
			array(
				'primary' => __( 'Menu V13', 'ang-travel-solutions' ),
				'footer'  => __( 'Rodapé', 'ang-travel-solutions' ),
			)
		);
	}
);

add_action(
	'wp_enqueue_scripts',
	static function (): void {
		wp_enqueue_style(
			'ang-fonts',
			'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap',
			array(),
			null
		);
		wp_enqueue_style( 'ang-theme', get_template_directory_uri() . '/assets/css/theme.css', array( 'ang-fonts' ), ANG_THEME_VERSION );
		wp_enqueue_script( 'ang-theme', get_template_directory_uri() . '/assets/js/theme.js', array(), ANG_THEME_VERSION, true );
	}
);

function ang_page_url( string $slug ): string {
	$page = get_page_by_path( $slug );
	return $page ? get_permalink( $page ) : home_url( '/' . $slug . '/' );
}

function ang_asset_image( string $name ): string {
	return esc_url( get_template_directory_uri() . '/assets/images/' . $name );
}

function ang_brand_mark( string $brand, string $label ): string {
	$approved = array( 'group', 'travel', 'solutions', 'luxury', 'business', 'mice' );
	$key      = in_array( $brand, $approved, true ) ? $brand : 'group';
	$symbols  = array(
		'group'     => '<circle cx="36" cy="36" r="25"/><circle cx="36" cy="36" r="16"/><path d="M19 49c12-4 23-14 34-30M18 37c13-1 25-7 35-18"/>',
		'travel'    => '<circle cx="36" cy="36" r="25"/><path d="M14 40c13-1 25-7 38-22-4 15-14 27-31 35M22 33c7 1 14 0 22-4"/>',
		'solutions' => '<circle cx="36" cy="36" r="25"/><path d="M22 25h28v22H22zM22 32h28M30 25v22M42 25v22"/>',
		'luxury'    => '<circle cx="36" cy="36" r="25"/><path d="M20 34l16-14 16 14-16 20zM20 34h32M36 20v34M27 34l9 20 9-20"/>',
		'business'  => '<circle cx="36" cy="36" r="25"/><path d="M19 29h34v23H19zM29 29v-7h14v7M19 38h34M32 38v5h8v-5"/>',
		'mice'      => '<circle cx="36" cy="36" r="25"/><path d="M19 48l9-25 8 18 8-18 9 25M23 42h26"/>',
	);
	return sprintf(
		'<span class="ang-brand-lockup ang-brand-lockup--%1$s" role="img" aria-label="ANG %2$s"><svg class="ang-brand-insignia" viewBox="0 0 72 72" aria-hidden="true"><defs><linearGradient id="ang-gold-%1$s" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff0a5"/><stop offset=".32" stop-color="#e0b85f"/><stop offset=".72" stop-color="#b88936"/><stop offset="1" stop-color="#7a5014"/></linearGradient></defs><g stroke="url(#ang-gold-%1$s)">%3$s</g></svg><span class="ang-brand-name"><b>ANG</b><small>%2$s</small></span></span>',
		esc_attr( $key ),
		esc_html( $label ),
		$symbols[ $key ] // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
	);
}

function ang_page_hero_image( string $slug ): string {
	$images = array(
		'servicos-outsourcing' => 'jets.webp',
		'luxury-brazil'        => 'villas.webp',
		'livelo-pontos'        => 'jets.webp',
		'livelo-beneficios'    => 'hero-premium.webp',
		'conteudo-global'      => 'cruises.webp',
		'sustentabilidade'     => 'groups.webp',
		'seja-cliente'         => 'groups.webp',
		'blog-tendencias'      => 'magazine.svg',
		'fale-conosco'         => 'page-hero.svg',
		'onde-estamos'         => 'hero-premium.webp',
		'ang-travel'           => 'yachts.webp',
		'ang-travel-solutions' => 'hero-premium.webp',
		'ang-business-travel'  => 'jets.webp',
		'ang-mice'             => 'groups.webp',
		'ang-celebrations'     => 'villas.webp',
		'hotelaria'            => 'villas.webp',
		'fornecedores'         => 'jets.webp',
		'salas-vip'            => 'jets.webp',
		'private-collections'  => 'yachts.webp',
	);
	return ang_asset_image( $images[ $slug ] ?? 'page-hero.svg' );
}

/**
 * P0 pre-validation for ANG Secure Forms.
 * Runs before the existing form handler and fails closed on invalid submissions.
 */
function ang_secure_form_p0_prevalidate(): void {
	if ( 'POST' !== strtoupper( $_SERVER['REQUEST_METHOD'] ?? '' ) ) {
		return;
	}

	$email       = sanitize_email( wp_unslash( $_POST['ang_email'] ?? '' ) );
	$consent     = wp_unslash( $_POST['ang_consent'] ?? '' );
	$honeypot    = trim( (string) wp_unslash( $_POST['ang_website'] ?? '' ) );
	$started_raw = absint( $_POST['ang_started_at'] ?? 0 );
	$elapsed     = $started_raw > 0 ? time() - $started_raw : 0;

	$invalid = (
		! is_email( $email ) ||
		empty( $consent ) ||
		'' !== $honeypot ||
		$elapsed < 3 ||
		$elapsed > 7200
	);

	if ( ! $invalid ) {
		return;
	}

	$referer = wp_get_referer();
	$target  = $referer ? $referer : home_url( '/fale-conosco/' );
	$target  = remove_query_arg( 'ang_form_status', $target );
	$target  = add_query_arg( 'ang_form_status', 'error', $target );
	wp_safe_redirect( $target . '#ang-form' );
	exit;
}
add_action( 'admin_post_nopriv_ang_secure_form', 'ang_secure_form_p0_prevalidate', 1 );
add_action( 'admin_post_ang_secure_form', 'ang_secure_form_p0_prevalidate', 1 );

