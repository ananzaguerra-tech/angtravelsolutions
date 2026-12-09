import fs from 'node:fs';
import crypto from 'node:crypto';

const php = fs.readFileSync(new URL('./ang-p0-access-guard.php', import.meta.url), 'utf8');
const expectedMap = new Map([
  [2109, 'ang_view_restricted_content'],
  [51696, 'create_ang_quotes'],
  [57676, 'edit_ang_quotes'],
  [73547, 'ang_view_academy'],
  [78000, 'ang_view_curadoria'],
  [81898, 'ang_view_restricted_content'],
  [48337, 'ang_view_academy'],
]);

const checks = [];
const add = (check, pass, actual = undefined) => checks.push({check, pass: Boolean(pass), ...(actual === undefined ? {} : {actual})});
for (const token of [
  'Version: 0.5.1',
  'rest_pre_dispatch',
  'rest_page_query',
  'rest_post_search_query',
  'rest_page_search_query',
  'pre_get_posts',
  'oembed_request_post_id',
  'template_redirect',
  'rest_pre_serve_request',
  'wp_sitemaps_posts_query_args',
  'wpseo_sitemap_entry',
  'private, no-store, max-age=0, must-revalidate',
  'Vary: Cookie, Authorization',
]) add(`contains:${token}`, php.includes(token));

const mapBody = php.match(/const ANG_P0_ACCESS_MAP = \[([\s\S]*?)\];/)?.[1] ?? '';
const actualMap = new Map([...mapBody.matchAll(/(\d+)\s*=>\s*'([^']+)'/g)].map(m => [Number(m[1]), m[2]]));
add('capability_map_exact', JSON.stringify([...actualMap]) === JSON.stringify([...expectedMap]), [...actualMap]);
add('home_100_public', !actualMap.has(100));
add('login_153423_public', !actualMap.has(153423));
add('no_activation_or_role_mutation', !/register_activation_hook|add_role\s*\(|remove_role\s*\(|add_cap\s*\(|remove_cap\s*\(/.test(php));
add('no_external_io', !/wp_remote_(?:get|post|request)|mail\s*\(|curl_|file_put_contents\s*\(/.test(php));
add('no_literal_newline_escape_before_hook', !php.includes('\\nadd_filter'));
add('unauthorized_direct_rest_404', /WP_Error\('ang_p0_restricted'[\s\S]*?'status'\s*=>\s*404/.test(php));
add('anonymous_front_redirects_login', /wp_safe_redirect\(wp_login_url\(get_permalink\(\$post_id\)\),\s*302\)/.test(php));
add('authenticated_without_cap_403', /wp_die\('Acesso restrito\.'[\s\S]*?'response'\s*=>\s*403/.test(php));

const stripped = php.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '').replace(/'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"/g, '');
for (const [open, close] of [['{','}'], ['(',')'], ['[',']']]) {
  let depth = 0, valid = true;
  for (const ch of stripped) {
    if (ch === open) depth++;
    if (ch === close && --depth < 0) { valid = false; break; }
  }
  add(`balanced:${open}${close}`, valid && depth === 0, depth);
}

const failures = checks.filter(c => !c.pass);
const result = {
  suite: 'ANG_C514_P0_GUARD_051_STATIC_CONTRACT',
  result: failures.length ? 'FAIL' : 'PASS',
  checked_at: new Date().toISOString(),
  sha256: crypto.createHash('sha256').update(php).digest('hex'),
  scope: 'Static source contract only; does not prove WordPress RBAC/cache/Quote E2E.',
  checks_total: checks.length,
  checks_passed: checks.length - failures.length,
  checks_failed: failures.length,
  checks,
  failures,
};
fs.writeFileSync(new URL('./static-contract-result.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result, null, 2));
process.exit(failures.length ? 1 : 0);
