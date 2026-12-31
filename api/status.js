const x = require('../lib/x');
module.exports = (req, res) => x.json(res, { ready: x.ready(), follow: x.FOLLOW });
