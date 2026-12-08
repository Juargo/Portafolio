// Genera la imagen para compartir en redes (P-15), una por idioma:
// public/og/es.png y public/og/en.png, de 1200×630.
// Usa los textos del hero de src/i18n/*.json: si cambian, vuelve a ejecutar
// `node scripts/og-images.mjs`. Requiere Google Chrome (o CHROME_PATH).
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { locales, site } from '../src/site.ts';

const root = resolve(import.meta.dirname, '..');
const chrome =
  process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const font = (weight) => pathToFileURL(join(root, `src/assets/fonts/poppins-${weight}.woff2`)).href;
const logo = pathToFileURL(join(root, 'src/assets/images/logo.png')).href;
const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const template = (t) => `<!doctype html>
<html><head><meta charset="utf-8"><style>
  @font-face { font-family: 'Poppins'; font-weight: 400; src: url('${font(400)}') format('woff2'); }
  @font-face { font-family: 'Poppins'; font-weight: 900; src: url('${font(900)}') format('woff2'); }
  * { margin: 0; box-sizing: border-box; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body {
    display: grid; grid-template-columns: 1fr 360px; grid-template-rows: 502px; align-items: center; gap: 56px;
    padding: 64px 80px;
    background-color: #16202e;
    font-family: 'Poppins', sans-serif; color: #ffffff;
  }
  .text { display: flex; flex-direction: column; justify-content: space-between; height: 100%; }
  .brand { font-size: 30px; font-weight: 900; letter-spacing: 0.04em; text-transform: uppercase; }
  .eyebrow { font-size: 24px; color: #b9c4d6; margin-bottom: 24px; }
  h1 { font-size: 64px; font-weight: 900; line-height: 1.05; text-transform: uppercase; }
  .author { font-size: 28px; color: #b9c4d6; }
  img { display: block; width: 360px; height: 345px; }
</style></head><body>
  <div class="text">
    <p class="brand">${escape(t.nav.brand)}</p>
    <div><p class="eyebrow">${escape(t.hero.eyebrow)}</p><h1>${escape(t.hero.title)}</h1></div>
    <p class="author">${escape(site.author)}</p>
  </div>
  <img src="${logo}" alt="">
</body></html>`;

const outDir = join(root, 'public/og');
mkdirSync(outDir, { recursive: true });
const work = mkdtempSync(join(tmpdir(), 'og-'));

// Chrome sin interfaz, controlado por el protocolo de DevTools: el modo
// `--screenshot` guarda la imagen pero el proceso no termina.
const browser = spawn(chrome, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--remote-debugging-port=0',
  `--user-data-dir=${join(work, 'profile')}`,
  'about:blank',
], { stdio: 'ignore' });

try {
  const send = await connect(join(work, 'profile/DevToolsActivePort'));
  await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });

  for (const lang of locales) {
    const t = JSON.parse(readFileSync(join(root, `src/i18n/${lang}.json`), 'utf8'));
    const page = join(work, `${lang}.html`);
    writeFileSync(page, template(t));
    const url = pathToFileURL(page).href;
    await send('Page.navigate', { url });
    // Espera a que cargue la página nueva, su fuente y el logo, y a que se
    // pinte: sin Poppins la imagen sale con la fuente de respaldo, y si el
    // logo no terminó de decodificarse la captura sale dañada.
    const { result } = await send('Runtime.evaluate', {
      expression: `new Promise((resolve) => {
        const ready = () => location.href === ${JSON.stringify(url)} && document.readyState === 'complete';
        const wait = () => (ready() ? document.fonts.ready.then(() => Promise.all([...document.images].map((img) => img.decode()))).then(() => new Promise((painted) => requestAnimationFrame(() => requestAnimationFrame(painted)))).then(() => resolve(document.fonts.check('900 64px Poppins'))) : setTimeout(wait, 50));
        wait();
      })`,
      awaitPromise: true,
      returnByValue: true,
    });
    if (!result.value) throw new Error(`Poppins no cargó en ${lang}.html`);
    const shot = await send('Page.captureScreenshot', {
      format: 'png',
      clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 },
    });
    writeFileSync(join(outDir, `${lang}.png`), Buffer.from(shot.data, 'base64'));
    console.log(`public/og/${lang}.png`);
  }
} finally {
  browser.kill();
  rmSync(work, { recursive: true, force: true });
}

/** Se conecta a la pestaña de Chrome y devuelve una función para enviar comandos. */
async function connect(portFile) {
  for (let i = 0; i < 100 && !existsSync(portFile); i++) await new Promise((r) => setTimeout(r, 100));
  const port = readFileSync(portFile, 'utf8').split('\n')[0];
  const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const ws = new WebSocket(targets.find((target) => target.type === 'page').webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));

  let id = 0;
  const pending = new Map();
  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    pending.get(message.id)?.(message);
  };
  return (method, params = {}) =>
    new Promise((resolve, reject) => {
      pending.set(++id, (message) => (message.error ? reject(new Error(message.error.message)) : resolve(message.result)));
      ws.send(JSON.stringify({ id, method, params }));
    });
}
