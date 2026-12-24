import { createHmac } from 'node:crypto';
const b = (x) => Buffer.from(JSON.stringify(x)).toString('base64url');
export const ID = { ana: '00000000-0000-4000-8000-000000000001', bia: '00000000-0000-4000-8000-000000000002' };
export const jwt = (sub, role = 'authenticated') => { const c = `${b({ alg: 'HS256', typ: 'JWT' })}.${b({ sub, role, aud: role, exp: Math.floor(Date.now() / 1000) + 36000 })}`; return `${c}.${createHmac('sha256', 'segredo-local-de-teste-com-32-caracteres').update(c).digest('base64url')}`; };
export const fala = (t) => async (m, rota, corpo) => { const r = await fetch(`http://localhost:54343/${rota}`, { method: m, headers: { 'content-type': 'application/json', prefer: 'return=representation', 'x-forwarded-for': '10.0.0.9', ...(t ? { authorization: `Bearer ${t}` } : {}) }, body: corpo && JSON.stringify(corpo) }); const x = await r.text(); return { s: r.status, d: x ? JSON.parse(x) : null }; };
