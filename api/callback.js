const x = require('../lib/x');
module.exports = async (req, res) => {
  const q = new URL(req.url, 'https://a').searchParams, c = x.ready() && x.open(x.cookies(req).fp_login);
  if (q.get('error')) return x.go(res, '/?x=deny');
  if (!c || !q.get('code') || q.get('state') !== c.s) return x.go(res, '/?x=err');
  try {
    const r = await fetch('https://api.x.com/2/oauth2/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded', authorization: 'Basic ' + Buffer.from(x.ID() + ':' + x.SECRET()).toString('base64') }, body: new URLSearchParams({ grant_type: 'authorization_code', code: q.get('code'), redirect_uri: x.back(req), code_verifier: c.v }) });
    const j = await r.json().catch(() => ({}));
    if (!j.access_token) throw new Error('X login ' + r.status + ' ' + (j.error_description || j.error || ''));
    const ok = await x.follows(j.access_token);
    x.go(res, ok ? '/?x=ok' : '/?x=no', [x.cookie('fp_login', '', 0), x.cookie('fp_key', ok ? '' : x.seal({ t: j.access_token }), ok ? 0 : 3600)]);
  } catch (e) { console.error(e.message); x.go(res, '/?x=err') }
};
