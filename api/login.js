const x = require('../lib/x');
module.exports = (req, res) => {
  if (!x.ready()) return x.go(res, '/?x=err');
  const v = x.crypto.randomBytes(32).toString('base64url'), s = x.crypto.randomBytes(16).toString('base64url');
  const q = new URLSearchParams({ response_type: 'code', client_id: x.ID(), redirect_uri: x.back(req), scope: 'tweet.read users.read follows.read', state: s, code_challenge: x.crypto.createHash('sha256').update(v).digest('base64url'), code_challenge_method: 'S256' });
  x.go(res, 'https://x.com/i/oauth2/authorize?' + q, x.cookie('fp_login', x.seal({ v, s }), 600));
};
