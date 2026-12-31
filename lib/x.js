// Real follow check. Needs X_CLIENT_ID and X_CLIENT_SECRET in the Vercel project settings.
const crypto = require('crypto');
const FOLLOW = process.env.FOLLOW || 'noisyb0y1';
const ID = () => process.env.X_CLIENT_ID, SECRET = () => process.env.X_CLIENT_SECRET;
const ready = () => !!(ID() && SECRET());
const site = req => process.env.SITE_URL || 'https://' + (req.headers['x-forwarded-host'] || req.headers.host);
const back = req => site(req).replace(/\/$/, '') + '/api/callback';
const cookies = req => Object.fromEntries((req.headers.cookie || '').split(/; */).filter(Boolean).map(c => [c.split('=')[0], decodeURIComponent(c.slice(c.indexOf('=') + 1))]));
const cookie = (n, v, age) => `${n}=${encodeURIComponent(v)}; Path=/api; Max-Age=${age}; HttpOnly; Secure; SameSite=Lax`;
const key = () => crypto.createHash('sha256').update('ready.2027' + SECRET()).digest();
function seal(o) { const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', key(), iv), b = Buffer.concat([c.update(JSON.stringify(o)), c.final()]); return Buffer.concat([iv, c.getAuthTag(), b]).toString('base64url') }
function open(s) { try { const b = Buffer.from(s || '', 'base64url'), d = crypto.createDecipheriv('aes-256-gcm', key(), b.subarray(0, 12)); d.setAuthTag(b.subarray(12, 28)); return JSON.parse(Buffer.concat([d.update(b.subarray(28)), d.final()])) } catch (e) { return null } }
// true or false from X, or an error when X does not answer
async function follows(token) {
  const r = await fetch(`https://api.x.com/2/users/by/username/${FOLLOW}?user.fields=connection_status`, { headers: { authorization: 'Bearer ' + token } });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.data) throw new Error('X answered ' + r.status + ' ' + JSON.stringify(j).slice(0, 300));
  const s = j.data.connection_status || [];
  return s.includes('following') || s.includes('follow_request_sent');
}
const json = (res, o) => { res.setHeader('content-type', 'application/json'); res.setHeader('cache-control', 'no-store'); res.end(JSON.stringify(o)) };
const go = (res, url, set) => { if (set) res.setHeader('set-cookie', set); res.setHeader('cache-control', 'no-store'); res.statusCode = 302; res.setHeader('location', url); res.end() };
module.exports = { crypto, FOLLOW, ID, SECRET, ready, back, cookies, cookie, seal, open, follows, json, go };
