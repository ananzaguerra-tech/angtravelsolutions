<?php
/**
 * Plugin Name: ANG P0 Access Guard (staging candidate)
 * Description: Fail-closed RBAC and cache guard for ANG restricted WordPress pages. Do not install in production before clone acceptance.
 * Version: 0.5.1
 * Requires PHP: 8.0
 */

defined('ABSPATH') || exit;

/**
 * The Home (100) and the public login page (153423) are intentionally absent.
 * Capabilities are deliberately not granted by this plugin.
 */
const ANG_P0_ACCESS_MAP = [
    2109  => 'ang_view_restricted_content', // /area-restrita/
    51696 => 'create_ang_quotes',           // /nova-cotacao/
    57676 => 'edit_ang_quotes',             // /console-cotacao-ang/
    73547 => 'ang_view_academy',            // /academy/
    78000 => 'ang_view_curadoria',           // /curadoria-restrita/
    81898 => 'ang_view_restricted_content', // /area-do-agente/
    48337 => 'ang_view_academy',            // Academy 100 lessons (draft)
];

function ang_p0_access_capability(int $post_id): ?string
{
    $capability = ANG_P0_ACCESS_MAP[$post_id] ?? null;
    return apply_filters('ang_p0_access_capability', $capability, $post_id);
}

function ang_p0_access_is_protected(int $post_id): bool
{
    return null !== ang_p0_access_capability($post_id);
}

function ang_p0_access_allowed(int $post_id): bool
{
    $capability = ang_p0_access_capability($post_id);
    $allowed = null !== $capability && current_user_can($capability);
    return (bool) apply_filters('ang_p0_access_allowed', $allowed, $post_id, $capability);
}

function ang_p0_access_blocked_ids(): array
{
    return array_values(array_filter(
        array_map('intval', array_keys(ANG_P0_ACCESS_MAP)),
        static fn (int $post_id): bool => !ang_p0_access_allowed($post_id)
    ));
}

function ang_p0_access_query_args(array $args): array
{
    $blocked = ang_p0_access_blocked_ids();
    if (!$blocked) {
        return $args;
    }

    if (array_key_exists('post__in', $args)) {
        $included = array_values(array_diff(array_map('intval', (array) $args['post__in']), $blocked));
        $args['post__in'] = $included ?: [0];
        return $args;
    }

    $excluded = array_map('intval', (array) ($args['post__not_in'] ?? []));
    $args['post__not_in'] = array_values(array_unique(array_merge($excluded, $blocked)));
    return $args;
}

function ang_p0_access_private_headers(): void
{
    nocache_headers();
    header('Cache-Control: private, no-store, max-age=0, must-revalidate', true);
    header('Vary: Cookie, Authorization', false);
}

/** Direct REST page, revisions and autosaves: return indistinguishable 404 when unauthorized. */
function ang_p0_access_rest_direct($result, $server, $request)
{
    $route = (string) $request->get_route();
    if (!preg_match('#^/wp/v2/pages/(\d+)(?:/|$)#', $route, $matches)) {
        return $result;
    }

    $post_id = (int) $matches[1];
    if (!ang_p0_access_is_protected($post_id) || ang_p0_access_allowed($post_id)) {
        return $result;
    }

    ang_p0_access_private_headers();
    return new WP_Error('ang_p0_restricted', 'Conteúdo restrito.', ['status' => 404]);
}
add_filter('rest_pre_dispatch', 'ang_p0_access_rest_direct', 10, 3);

function ang_p0_access_rest_pages(array $args, $request): array
{
    return ang_p0_access_query_args($args);
}
add_filter('rest_page_query', 'ang_p0_access_rest_pages', 10, 2);

function ang_p0_access_rest_search(array $args, $request): array
{
    return ang_p0_access_query_args($args);
}
add_filter('rest_post_search_query', 'ang_p0_access_rest_search', 10, 2);\nadd_filter('rest_page_search_query', 'ang_p0_access_rest_search', 10, 2);

/** Front search and feeds must not disclose restricted titles, excerpts or links. */
function ang_p0_access_front_query($query): void
{
    if (is_admin() || !$query->is_main_query() || (!$query->is_search() && !$query->is_feed())) {
        return;
    }

    $excluded = array_map('intval', (array) $query->get('post__not_in'));
    $query->set('post__not_in', array_values(array_unique(array_merge($excluded, ang_p0_access_blocked_ids()))));
}
add_action('pre_get_posts', 'ang_p0_access_front_query', 10, 1);

function ang_p0_access_oembed(int $post_id, string $url): int
{
    return ang_p0_access_is_protected($post_id) && !ang_p0_access_allowed($post_id) ? 0 : $post_id;
}
add_filter('oembed_request_post_id', 'ang_p0_access_oembed', 10, 2);

/** Normal, feed and /embed/ page routes share one capability decision. */
function ang_p0_access_template(): void
{
    if (is_admin() || wp_doing_ajax()) {
        return;
    }

    $post_id = (int) get_queried_object_id();
    if (!ang_p0_access_is_protected($post_id) || ang_p0_access_allowed($post_id)) {
        return;
    }

    ang_p0_access_private_headers();
    if (!is_user_logged_in()) {
        wp_safe_redirect(wp_login_url(get_permalink($post_id)), 302);
        exit;
    }

    wp_die('Acesso restrito.', 'Acesso restrito', ['response' => 403]);
}
add_action('template_redirect', 'ang_p0_access_template', -100);

/** Every role-dependent REST page/search response is private and non-storable. */
function ang_p0_access_rest_headers($served, $result, $request, $server)
{
    $route = (string) $request->get_route();
    if (str_starts_with($route, '/wp/v2/pages') || str_starts_with($route, '/wp/v2/search')) {
        ang_p0_access_private_headers();
    }
    return $served;
}
add_filter('rest_pre_serve_request', 'ang_p0_access_rest_headers', 10, 4);

/** Sitemaps are public artifacts, so restricted pages are always absent, even for an editor request. */
function ang_p0_access_core_sitemap(array $args, string $post_type): array
{
    if ('page' !== $post_type) {
        return $args;
    }

    $excluded = array_map('intval', (array) ($args['post__not_in'] ?? []));
    $args['post__not_in'] = array_values(array_unique(array_merge($excluded, array_map('intval', array_keys(ANG_P0_ACCESS_MAP)))));
    return $args;
}
add_filter('wp_sitemaps_posts_query_args', 'ang_p0_access_core_sitemap', 10, 2);

function ang_p0_access_yoast_sitemap($url, string $type, $post)
{
    if ('post' === $type && isset($post->ID) && ang_p0_access_is_protected((int) $post->ID)) {
        return false;
    }
    return $url;
}
add_filter('wpseo_sitemap_entry', 'ang_p0_access_yoast_sitemap', 10, 3);

