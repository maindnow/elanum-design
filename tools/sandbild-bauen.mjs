#!/usr/bin/env node
/* Erzeugt components/sandbild/kern.js aus den Shadern und dem Zeichenprogramm in wallpaper/kern/.
   Ablauf und Sand sind auf Web, Android und Mac gleich. Material und Licht kommen im Web aus web.frag,
   die gemeinsamen Funktionen aus bild.frag (alles ausser den Teilen zwischen NUR KINO und ENDE NUR KINO). Nach jeder Änderung in wallpaper/kern/ aufrufen:
     node tools/sandbild-bauen.mjs
   Mit --pruefen schreibt es nichts und endet mit 1, wenn kern.js veraltet ist. */
import { readFileSync, writeFileSync } from 'node:fs';
const wurzel = new URL('../', import.meta.url);
const lies = (n) => readFileSync(new URL(n, wurzel), 'utf8');
/* Shader ohne Kommentare und Einzüge. Zeilen bleiben stehen, #define braucht sie. */
const kern = (n) => lies('wallpaper/kern/' + n);
const knapp = (s) => s.replace(/\/\/.*$/gm, '').split('\n').map((z) => z.trim()).filter(Boolean).join('\n');
const gemeinsam = kern('bild.frag').split('void main(){')[0].replace(/\/\/ NUR KINO[\s\S]*?\/\/ ENDE NUR KINO/g, '');
const text = `/* Erzeugt mit tools/sandbild-bauen.mjs aus wallpaper/kern/. Nie von Hand ändern. */
${lies('wallpaper/kern/sand.js').trim()}
window.ElanumSandShader = ${JSON.stringify({ relief: '#define WEB\n' + knapp(kern('relief.frag')), bild: knapp(gemeinsam + kern('web.frag')) })};
`;
const ziel = new URL('components/sandbild/kern.js', wurzel);
if (process.argv.includes('--pruefen')) {
  let alt = ''; try { alt = readFileSync(ziel, 'utf8'); } catch {}
  if (alt !== text) { console.error('components/sandbild/kern.js ist veraltet: node tools/sandbild-bauen.mjs'); process.exit(1); }
} else writeFileSync(ziel, text);
