// Setzt Shader, murmel.png, form.png und sand.js zu einer einzigen Datei zusammen: dist/wallpaper.html
import { readFileSync as lies, writeFileSync, mkdirSync } from 'node:fs';
const hier = new URL('.', import.meta.url), t = (n) => lies(new URL(n, hier), 'utf8');
const png = (n) => 'data:image/png;base64,' + lies(new URL(n, hier)).toString('base64');
const quelle = JSON.stringify({ relief: t('relief.frag'), bild: t('bild.frag'), logo: png('murmel.png'), form: png('form.png') }).replace(/</g, '\\u003c');
mkdirSync(new URL('dist/', hier), { recursive: true });
writeFileSync(new URL('dist/wallpaper.html', hier), `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>ELANUM Hintergrund</title>
<style>html,body{margin:0;height:100%;overflow:hidden;background:#F5E7CD}@media(prefers-color-scheme:dark){html,body{background:#16363B}}canvas{display:block;width:100vw;height:100vh}</style></head><body><canvas id="sand"></canvas>
<script>${t('sand.js')}</script><script>window.ElanumSand=ElanumSandBauen(document.getElementById('sand'),Object.assign(${quelle},{halten:location.hash==='#bild'}));</script></body></html>`);
