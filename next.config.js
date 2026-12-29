const sb = (() => { try { return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).origin; } catch { return ''; } })();
const csp = ["default-src 'self'", "script-src 'self' https://sistemas.estevamsouza.com.br 'unsafe-inline'", "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob:", "font-src 'self' data:", `connect-src 'self' https://sistemas.estevamsouza.com.br ${sb}`, "frame-ancestors 'none'", "base-uri 'self'", "form-action 'self'", "object-src 'none'"].join('; ');
/** @type {import('next').NextConfig} */
module.exports = {
  poweredByHeader: false,
  async headers() { return [{ source: '/(.*)', headers: [
    { key: 'Content-Security-Policy', value: csp }, { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' }, { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'X-Frame-Options', value: 'DENY' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }, { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }] }]; },
  async redirects() { 
    // endereço antigo (linkedin.sysresearch.com.br): as páginas vão para o novo; /api continua respondendo nos dois
    return [{ source: '/:p((?!api/).*)', has: [{ type: 'host', value: 'linkedin.sysresearch.com.br' }], destination: 'https://perfil.sysresearch.com.br/:p', permanent: true }, ...require('./redirecionamentos.json').map((r) => ({ source: r[0], destination: r[1], permanent: false }))]; },
};
