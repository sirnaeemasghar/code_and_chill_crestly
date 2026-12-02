import { createServer } from 'node:http';
import { cp, mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = fileURLToPath(new URL('../public', import.meta.url));
const output = fileURLToPath(new URL('../dist', import.meta.url));
const appPath = '/crestly/';
const basePath = process.env.CRESTLY_BASE_PATH ?? '';
if (!/^(?:\/[\w-]+)*$/.test(basePath)) {
  throw new Error('CRESTLY_BASE_PATH must be empty or a URL path prefix such as /code_and_chill_crestly.');
}

const sections = {
  today: [],
  focus: ['timer', 'sessions', 'sounds'],
  goals: ['daily', 'weekly', 'milestones'],
  habits: ['tracker', 'streaks', 'year'],
  planner: ['day', 'week', 'month'],
  wellness: ['water', 'sleep', 'mood'],
  journal: ['entries', 'gratitude'],
  insights: [],
  settings: ['profile', 'appearance', 'reminders', 'data'],
  help: ['guides', 'contact'],
};
const contentTypes = new Map([
  ['.css', 'text/css; charset=utf-8'],
  ['.html', 'text/html; charset=utf-8'],
  ['.ico', 'image/x-icon'],
  ['.jpg', 'image/jpeg'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.png', 'image/png'],
  ['.svg', 'image/svg+xml'],
  ['.woff2', 'font/woff2'],
]);

const command = process.argv[2];
if (command === 'build') {
  await buildSite();
} else if (command === 'dev' || command === 'preview') {
  if (command === 'dev' && basePath) throw new Error('Use build and preview to test a URL prefix.');
  await startServer(command === 'dev' ? source : output);
} else {
  throw new Error('Expected dev, build, or preview.');
}

async function buildSite() {
  await cp(source, output, { recursive: true });
  const appDirectory = resolve(output, `.${appPath}`);
  const assetsDirectory = resolve(appDirectory, 'assets');
  const indexPath = resolve(appDirectory, 'index.html');

  if (basePath) {
    const assetFiles = (await readdir(assetsDirectory)).filter(file => /\.(css|js)$/.test(file));
    const files = [indexPath, ...assetFiles.map(file => resolve(assetsDirectory, file))];
    const absolutePaths = /\/crestly\/|\/(?:favicon\.ico|favicon\.svg|apple-touch-icon\.png|fonts\/oswald\/)/g;
    await Promise.all(files.map(async file => {
      const contents = await readFile(file, 'utf8');
      await writeFile(file, contents.replace(absolutePaths, path => `${basePath}${path}`));
    }));
  }

  // Pages serves these routes directly. Its fallback also loads the app when
  // someone refreshes a detail URL created after the static build.
  const index = await readFile(indexPath);
  const routes = Object.entries(sections).flatMap(([page, tabs]) => [page, ...tabs.map(tab => `${page}/${tab}`)]);
  await Promise.all([
    writeFile(resolve(output, '404.html'), index),
    ...routes.map(async route => {
      const directory = resolve(appDirectory, route);
      await mkdir(directory, { recursive: true });
      await writeFile(resolve(directory, 'index.html'), index);
    }),
  ]);
  console.log(`Built ${output} for ${basePath}${appPath}`);
}

async function startServer(directory) {
  const app = resolve(directory, `.${appPath}index.html`);
  await stat(app);
  const port = Number(process.env.PORT ?? 5173);

  const server = createServer(async (request, response) => {
    const headOnly = request.method === 'HEAD';
    if (!headOnly && request.method !== 'GET') {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }

    let url;
    let path;
    try {
      url = new URL(request.url, 'http://127.0.0.1');
      path = decodeURIComponent(url.pathname);
    } catch {
      response.writeHead(400).end();
      return;
    }

    if (basePath && path !== basePath && !path.startsWith(`${basePath}/`)) {
      response.writeHead(404).end();
      return;
    }
    path = path.slice(basePath.length) || '/';

    if (path === '/' || path === '/crestly') {
      response.writeHead(302, { Location: `${basePath}${appPath}${url.search}` }).end();
      return;
    }

    let file = resolve(directory, `.${path}`);
    if (!file.startsWith(`${directory}${sep}`)) {
      response.writeHead(404).end();
      return;
    }

    if (path.startsWith(appPath) && !extname(path)) file = app;

    try {
      const data = await readFile(file);
      response.writeHead(200, {
        'Cache-Control': 'no-cache',
        'Content-Length': data.length,
        'Content-Type': contentTypes.get(extname(file)) ?? 'application/octet-stream',
        'X-Content-Type-Options': 'nosniff',
      }).end(headOnly ? undefined : data);
    } catch (error) {
      const missing = ['ENOENT', 'EISDIR', 'ENOTDIR'].includes(error.code);
      response.writeHead(missing ? 404 : 500).end();
    }
  });

  server.listen(port, '127.0.0.1', () => {
    console.log(`Crestly running at http://127.0.0.1:${server.address().port}${basePath}${appPath}`);
  });
}
