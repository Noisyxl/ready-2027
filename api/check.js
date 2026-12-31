const x = require('../lib/x');
module.exports = async (req, res) => {
  const k = x.ready() && x.open(x.cookies(req).fp_key);
  if (!k) return x.json(res, { login: true });
  try { const ok = await x.follows(k.t); if (ok) res.setHeader('set-cookie', x.cookie('fp_key', '', 0)); x.json(res, { following: ok }) }
  catch (e) { console.error(e.message); x.json(res, { error: true }) }
};
