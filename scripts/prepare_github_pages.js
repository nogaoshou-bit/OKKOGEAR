import fs from 'node:fs/promises';
import path from 'node:path';

const buildDir = path.resolve(process.argv[2] ?? 'build');
const basePath = process.argv[3] ?? '/OKKOGEAR';
const siteUrl = process.env.GITHUB_PAGES_URL ?? `https://nogaoshou-bit.github.io${basePath}/`;

if (!basePath.startsWith('/') || basePath.endsWith('/')) {
  throw new Error('The base path must start with "/" and must not end with "/".');
}

async function prefixRootUrls(directory) {
  for (const entry of await fs.readdir(directory, {withFileTypes: true})) {
    const filePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await prefixRootUrls(filePath);
      continue;
    }

    if (!/\.(html|css|js)$/i.test(entry.name)) continue;

    const contents = await fs.readFile(filePath, 'utf8');
    const updated = contents
      .replace(/(["'`])\/(?!\/)/g, `$1${basePath}/`)
      .replaceAll('https://okkogear.com/', siteUrl);
    await fs.writeFile(filePath, updated, 'utf8');
  }
}

await prefixRootUrls(buildDir);
await fs.rm(path.join(buildDir, 'CNAME'), {force: true});
await fs.writeFile(path.join(buildDir, '.nojekyll'), '');
