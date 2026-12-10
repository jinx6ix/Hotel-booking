// Prepares @opennextjs/cloudflare output for Cloudflare Pages static hosting.
// - worker.js -> _worker.js (Pages worker entry point)
// - assets/*  -> .open-next root (so /_next/... asset paths resolve)
// - _routes.json excludes static assets from worker handling
const { copyFile, cp, readdir, writeFile } = require('fs/promises');

const ROOT = '.open-next';
const ASSETS = `${ROOT}/assets`;

const ROUTES = {
  version: 1,
  include: ['/*'],
  exclude: [
    '/_next/static/*',
    '/favicon.ico',
    '/robots.txt',
    '/sitemap.xml',
    '/image-sitemap.xml',
    '/video-sitemap.xml',
  ],
};

async function main() {
  const entries = await readdir(ASSETS, { withFileTypes: true });

  // Pages entry point for the Next.js server worker.
  await copyFile(`${ROOT}/worker.js`, `${ROOT}/_worker.js`);

  // Expand build assets into the Pages web root.
  for (const entry of entries) {
    const src = `${ASSETS}/${entry.name}`;
    const dest = `${ROOT}/${entry.name}`;
    if (entry.isDirectory()) {
      await cp(src, dest, { recursive: true });
    } else {
      await copyFile(src, dest);
    }
  }

  // Route static requests straight to Pages' static delivery; everything else
  // is handled by the Next.js worker.
  await writeFile(`${ROOT}/_routes.json`, JSON.stringify(ROUTES, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
