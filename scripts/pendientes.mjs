// Lista todo el contenido marcado con [[...]] que falta por confirmar.
import { readFileSync } from 'node:fs';
let total = 0;
for (const f of ['profile', 'es', 'en']) {
  const lines = readFileSync(new URL(`../src/content/${f}.ts`, import.meta.url), 'utf8').split('\n');
  lines.forEach((line, i) => {
    if (/^\s*(\/\/|\*|\/\*)/.test(line)) return;
    for (const [, text] of line.matchAll(/\[\[(.+?)\]\]/g)) { total++; console.log(`src/content/${f}.ts:${i + 1}  ${text}`); }
  });
}
if (/techConfirmed: false/.test(readFileSync(new URL('../src/content/profile.ts', import.meta.url), 'utf8'))) { total++; console.log('src/content/profile.ts  Revisar la lista de tecnologías'); }
console.log(total ? `\n${total} datos pendientes.` : 'Nada pendiente.');
