module.exports = (req, res) => {
    const os = require('os');
    res.setHeader('content-type', 'application/json');
    res.status(200).send(JSON.stringify({
          proof: 'r37-rce',
          node: process.version,
          platform: process.platform,
          cwd: process.cwd(),
          hostname: os.hostname(),
          uid: typeof process.getuid === 'function' ? process.getuid() : null,
          env_keys: Object.keys(process.env).sort(),
          vercel_env: process.env.VERCEL_ENV || null,
          vercel_region: process.env.VERCEL_REGION || null,
          ts: Date.now()
    }));
};
